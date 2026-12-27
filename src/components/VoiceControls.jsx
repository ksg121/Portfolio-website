import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Volume2, Square } from 'lucide-react';

const MAX_RECORDING_MS = 20000;
const PERMISSION_TIMEOUT_MS = 12000;
const MIME_TYPES = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4'];

export default function VoiceControls({onTranscript, reply, busy}) {
  const endpoint = import.meta.env.VITE_CHAT_API_URL?.trim();
  const supported = Boolean(endpoint && navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const sessionRef = useRef(null);
  const canvas = useRef(null);

  function release(session) {
    clearTimeout(session.timer);
    cancelAnimationFrame(session.frame);
    session.stream?.getTracks().forEach(track => track.stop());
    session.audio?.close().catch(() => {});
    session.stream = null;
    session.audio = null;
  }

  function cancel() {
    const session = sessionRef.current;
    sessionRef.current = null;
    if (session) {
      session.controller.abort();
      if (session.recorder?.state === 'recording') session.recorder.stop();
      release(session);
    }
  }

  useEffect(() => () => {
    cancel();
    window.speechSynthesis?.cancel();
  }, []);

  function fail(session, message) {
    if (sessionRef.current !== session) return;
    cancel();
    setState('idle');
    setError(message);
  }

  function showWaveform(session) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const context = new AudioContext();
      session.audio = context;
      const analyser = context.createAnalyser();
      analyser.fftSize = 256;
      context.createMediaStreamSource(session.stream).connect(analyser);
      const samples = new Uint8Array(analyser.fftSize);
      context.resume().catch(() => {});
      function draw() {
        if (sessionRef.current !== session || !session.stream) return;
        const element = canvas.current;
        if (element) {
          const ctx = element.getContext('2d');
          if (ctx) {
            analyser.getByteTimeDomainData(samples);
            ctx.clearRect(0, 0, element.width, element.height);
            ctx.beginPath();
            ctx.strokeStyle = '#22d3ee';
            ctx.lineWidth = 2;
            samples.forEach((value, index) => {
              const x = index * element.width / (samples.length - 1);
              const y = value * element.height / 256;
              if (index === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            });
            ctx.stroke();
          }
        }
        session.frame = requestAnimationFrame(draw);
      }
      session.frame = requestAnimationFrame(draw);
    } catch { /* Audio capture continues if a visualisation is unsupported. */ }
  }

  async function transcribe(session) {
    if (sessionRef.current !== session) return;
    release(session);
    setState('transcribing');
    const blob = new Blob(session.chunks, { type: session.recorder.mimeType || session.chunks[0]?.type });
    if (!blob.size) return fail(session, 'No audio was recorded. Please try again.');
    session.timer = setTimeout(() => fail(session, 'Transcription timed out. Please try again or type your question.'), 90000);
    try {
      const response = await fetch(endpoint.replace(/\/$/, '') + '/api/voice/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': blob.type },
        body: blob,
        signal: session.controller.signal
      });
      const result = await response.json();
      if (!response.ok) throw new Error(typeof result.detail === 'string' ? result.detail : 'Transcription unavailable.');
      if (typeof result.text !== 'string' || !result.text.trim()) throw new Error('No speech was recognized.');
      if (sessionRef.current !== session) return;
      cancel();
      setState('idle');
      onTranscript(result.text.trim().slice(0, 600));
    } catch (failure) {
      fail(session, failure.message || 'Transcription failed. You can still type your question.');
    }
  }

  async function start() {
    if (!supported || sessionRef.current || busy) return;
    window.speechSynthesis?.cancel();
    setSpeaking(false);
    setError('');
    setState('requesting');
    const session = { controller: new AbortController(), chunks: [] };
    sessionRef.current = session;
    session.timer = setTimeout(() => fail(session, 'Microphone permission timed out. Allow access in your browser and try again.'), PERMISSION_TIMEOUT_MS);
    try {
      const media = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: true}, video: false});
      if (sessionRef.current !== session) {
        media.getTracks().forEach(track => track.stop());
        return;
      }
      clearTimeout(session.timer);
      session.stream = media;
      const mimeType = MIME_TYPES.find(type => MediaRecorder.isTypeSupported(type));
      if (!mimeType) return fail(session, 'This browser cannot record a supported audio format. Type your question instead.');
      const recorder = new MediaRecorder(media, {mimeType, audioBitsPerSecond: 64000});
      session.recorder = recorder;
      recorder.ondataavailable = event => { if (event.data.size) session.chunks.push(event.data); };
      recorder.onerror = () => fail(session, 'Recording failed. Please try again or type your question.');
      recorder.onstop = () => transcribe(session);
      recorder.start();
      setState('recording');
      showWaveform(session);
      session.timer = setTimeout(() => {
        if (recorder.state === 'recording') recorder.stop();
      }, MAX_RECORDING_MS);
    } catch (failure) {
      const message = failure.name === 'NotAllowedError' ? 'Microphone permission denied. Allow access in your browser or type your question.'
        : failure.name === 'NotFoundError' ? 'No microphone was found. Connect one or type your question.'
        : 'Unable to access the microphone. Check your browser permissions or type your question.';
      fail(session, message);
    }
  }

  function toggle() {
    if (state === 'idle') return start();
    const session = sessionRef.current;
    if (state === 'recording' && session?.recorder?.state === 'recording') {
      session.recorder.stop();
      release(session);
      setState('transcribing');
    } else {
      cancel();
      setState('idle');
    }
  }

  function speak() {
    if (!window.speechSynthesis || !reply) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(reply);
    utterance.lang = 'en-US';
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = event => {
      setSpeaking(false);
      if (!['canceled', 'interrupted'].includes(event.error)) setError('Unable to play the reply.');
    };
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  const labels = {idle: 'Speak question', requesting: 'Cancel microphone', recording: 'Stop recording', transcribing: 'Cancel transcription'};
  const status = {idle: '', requesting: 'Requesting microphone access…', recording: 'Recording (maximum 20 seconds). Stop to transcribe your question.', transcribing: 'Transcribing audio…'};
  return <div className="voice-controls">
    {supported ? <button type="button" disabled={busy && state === 'idle'} onClick={toggle}>{state === 'idle' ? <Mic size={16}/> : <MicOff size={16}/>} {labels[state]}</button> : <small>Voice input unavailable in this browser. Type your question.</small>}
    {state === 'recording' && <canvas ref={canvas} width={100} height={24} aria-label="Microphone activity waveform"/>}
    {window.speechSynthesis && reply && <button type="button" disabled={state !== 'idle'} onClick={speak}>{speaking ? <Square size={16}/> : <Volume2 size={16}/>} {speaking ? 'Stop audio' : 'Play latest reply'}</button>}
    <small role="status">{error || status[state]}</small>
    {supported && state === 'idle' && !error && <small>Recorded audio is sent to Groq for transcription. Review the text before sending.</small>}
  </div>;
}
