"""Anonymous assessment sessions with PostgreSQL storage and deterministic grading."""
import json
import os
import random
import re
import time
from pathlib import Path
from threading import Lock
from typing import Literal
from uuid import UUID, uuid4

from fastapi import HTTPException
from pydantic import BaseModel, Field
from question_bank import BANK

class GenerateRequest(BaseModel):
    technology: Literal["Python", "JavaScript", "React", "SQL", "FastAPI", "AI/ML"]
    difficulty: Literal["beginner", "intermediate", "advanced"]
    count: int = Field(ge=1, le=3)
    questionType: Literal["multiple-choice", "short-answer"]

class Answer(BaseModel):
    questionId: UUID
    answer: str = Field(max_length=300)

class SubmitRequest(BaseModel):
    sessionId: UUID
    answers: list[Answer] = Field(min_length=1, max_length=3)

MEMORY = {}
LOCK = Lock()
SCHEMA = Path(__file__).parent / "migrations" / "001_assessments.sql"

def connection():
    import psycopg
    return psycopg.connect(os.environ["DATABASE_URL"], connect_timeout=15)

def prepare(conn):
    conn.execute("SELECT pg_advisory_xact_lock(84028114)")
    conn.execute(SCHEMA.read_text(encoding="utf-8-sig"))
    conn.execute("DELETE FROM assessment_sessions WHERE created_at < now() - interval '24 hours'")

async def select_questions(payload):
    candidates = BANK[payload.technology][payload.difficulty]
    default = random.sample(range(len(candidates)), payload.count)
    key = os.getenv("GROQ_API_KEY")
    if key:
        try:
            from openai import AsyncOpenAI
            async with AsyncOpenAI(api_key=key, base_url="https://api.groq.com/openai/v1", timeout=12, max_retries=0) as client:
                response = await client.chat.completions.create(
                    model=os.getenv("GROQ_MODEL", "openai/gpt-oss-120b"),
                    messages=[{"role": "system", "content": "Select a balanced set of reviewed technical practice questions. Return only a JSON array of distinct zero-based candidate indices."},
                              {"role": "user", "content": json.dumps({"technology": payload.technology, "difficulty": payload.difficulty,
                                 "count": payload.count, "candidates": [q[1] for q in candidates]})}],
                    max_completion_tokens=500, reasoning_effort="low")
            indices = json.loads(response.choices[0].message.content)
            if isinstance(indices, list) and len(indices) == payload.count and all(type(i) is int and 0 <= i < len(candidates) for i in indices) and len(set(indices)) == payload.count:
                return indices, "ai"
        except Exception:
            pass
    return default, "reviewed-bank"

def questions_for(payload, indices):
    questions = []
    for topic, prompt, key, *rest in (BANK[payload.technology][payload.difficulty][i] for i in indices):
        explanation = rest.pop()
        options = [key, *rest]
        random.shuffle(options)
        questions.append({"id": str(uuid4()), "topic": topic, "prompt": prompt,
                          "options": options if payload.questionType == "multiple-choice" else [],
                          "answerKey": key, "explanation": explanation, "type": payload.questionType})
    return questions

def generate(payload, indices, mode):
    session = str(uuid4())
    questions = questions_for(payload, indices)
    if os.getenv("DATABASE_URL"):
        from psycopg.types.json import Jsonb
        with connection() as conn:
            prepare(conn)
            conn.execute("INSERT INTO assessment_sessions (id) VALUES (%s)", (session,))
            for position, q in enumerate(questions):
                conn.execute("INSERT INTO assessment_questions (session_id,id,position,question) VALUES (%s,%s,%s,%s)",
                             (session, q["id"], position, Jsonb(q)))
        storage = "postgresql"
    else:
        with LOCK:
            now = time.time()
            for expired in [k for k,v in MEMORY.items() if now-v["created"] > 86400]:
                del MEMORY[expired]
            if len(MEMORY) >= 1000:
                raise HTTPException(503, "Practice service is at capacity. Try again later.")
            MEMORY[session] = {"created": now, "questions": questions, "result": None}
        storage = "temporary"
    return {"sessionId": session, "storage": storage, "mode": mode, "questions": [
        {k: q[k] for k in ("id", "topic", "prompt", "options", "type")} for q in questions],
        "rubric": "One point for each correct answer. Short answers must match the expected technical term, ignoring case and surrounding punctuation."}

def normalize(text):
    return re.sub(r"\s+", " ", text.strip().lower().strip(" .!?()"))

def grade(questions, answers):
    submitted = {str(a.questionId): a.answer for a in answers}
    if len(submitted) != len(answers) or set(submitted) != {q["id"] for q in questions}:
        raise HTTPException(422, "Submit one answer for every question in this session.")
    results = []
    topics = {}
    for q in questions:
        answer = submitted[q["id"]]
        correct = normalize(answer) == normalize(q["answerKey"])
        if q["type"] == "multiple-choice" and answer not in q["options"]:
            raise HTTPException(422, "Choose an option from the question.")
        results.append({"id": q["id"], "topic": q["topic"], "prompt": q["prompt"], "answer": answer,
                        "correct": correct, "correctAnswer": q["answerKey"], "explanation": q["explanation"]})
        topic = topics.setdefault(q["topic"], {"correct": 0, "total": 0})
        topic["correct"] += int(correct)
        topic["total"] += 1
    points = sum(r["correct"] for r in results)
    suggestions = [f"Review {topic}: {next(r['explanation'] for r in results if r['topic'] == topic and not r['correct'])}" for topic, scores in topics.items() if scores["correct"] < scores["total"]]
    return {"correct": points, "total": len(results), "score": round(100*points/len(results)), "results": results,
            "topics": topics, "suggestions": suggestions or ["Try a higher difficulty or another technology."]}

def submit(payload):
    session = str(payload.sessionId)
    if os.getenv("DATABASE_URL"):
        from psycopg.types.json import Jsonb
        with connection() as conn:
            prepare(conn)
            row = conn.execute("SELECT result FROM assessment_sessions WHERE id=%s FOR UPDATE", (session,)).fetchone()
            if row is None:
                raise HTTPException(404, "Assessment expired or not found. Generate a new one.")
            if row[0] is not None:
                return row[0]
            questions = [r[0] for r in conn.execute("SELECT question FROM assessment_questions WHERE session_id=%s ORDER BY position", (session,))]
            result = grade(questions, payload.answers)
            for item in result["results"]:
                conn.execute("INSERT INTO assessment_answers (session_id,question_id,answer,correct) VALUES (%s,%s,%s,%s)",
                             (session, item["id"], item["answer"], item["correct"]))
            conn.execute("UPDATE assessment_sessions SET result=%s WHERE id=%s", (Jsonb(result), session))
            return result
    with LOCK:
        record = MEMORY.get(session)
        if not record or time.time()-record["created"] > 86400:
            raise HTTPException(404, "Assessment expired or not found. Generate a new one.")
        if record["result"] is None:
            record["result"] = grade(record["questions"], payload.answers)
        return record["result"]


def database_health():
    if not os.getenv("DATABASE_URL"):
        return {"status": "unconfigured", "storage": "temporary"}
    with connection() as conn:
        ready = conn.execute(
            "SELECT to_regclass('assessment_sessions') IS NOT NULL, "
            "to_regclass('assessment_questions') IS NOT NULL, "
            "to_regclass('assessment_answers') IS NOT NULL"
        ).fetchone()
        provider = "neon" if conn.info.host.lower().endswith(".neon.tech") else "postgresql"
        return {"status": "ok", "storage": "postgresql", "provider": provider, "schema_ready": all(ready)}
