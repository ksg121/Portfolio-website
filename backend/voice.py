"""Bounded audio transcription for the portfolio voice assistant."""
import os
import logging
from fastapi import HTTPException, Request
from openai import AsyncOpenAI

MAX_AUDIO_BYTES = 2_000_000
FORMATS = {
    "audio/webm": ("webm", lambda data: data.startswith(b"\x1a\x45\xdf\xa3")),
    "audio/ogg": ("ogg", lambda data: data.startswith(b"OggS")),
    "audio/mp4": ("mp4", lambda data: data[4:8] == b"ftyp"),
    "audio/wav": ("wav", lambda data: data.startswith(b"RIFF") and data[8:12] == b"WAVE"),
}

async def transcribe_audio(request: Request):
    content_type = request.headers.get("content-type", "").split(";")[0].strip().lower()
    if content_type not in FORMATS:
        raise HTTPException(415, "Unsupported audio format.")
    length = request.headers.get("content-length")
    if length and (not length.isdigit() or int(length) > MAX_AUDIO_BYTES):
        raise HTTPException(413, "Audio recording is too large.")
    data = bytearray()
    async for chunk in request.stream():
        if len(data) + len(chunk) > MAX_AUDIO_BYTES:
            raise HTTPException(413, "Audio recording is too large.")
        data.extend(chunk)
    extension, valid_format = FORMATS[content_type]
    if len(data) < 44 or not valid_format(data):
        raise HTTPException(422, "The audio recording is empty or invalid.")
    key = os.getenv("GROQ_API_KEY")
    if not key:
        raise HTTPException(503, "Voice transcription is temporarily unavailable. Please type your question.")
    try:
        async with AsyncOpenAI(api_key=key, base_url="https://api.groq.com/openai/v1", timeout=35.0, max_retries=0) as client:
            result = await client.audio.transcriptions.create(
                model=os.getenv("GROQ_TRANSCRIPTION_MODEL", "whisper-large-v3-turbo"),
                file=(f"question.{extension}", bytes(data), content_type),
                temperature=0,
                response_format="json",
            )
        text = result.text.strip()
        if not text:
            raise HTTPException(422, "No speech was recognized. Please try again.")
        return {"text": text[:600]}
    except HTTPException:
        raise
    except Exception as exc:
        logging.getLogger("uvicorn.error").warning("Voice transcription unavailable: %s", type(exc).__name__)
        raise HTTPException(503, "Voice transcription is temporarily unavailable. Please type your question.")
