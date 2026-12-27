import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Volume2, Square } from 'lucide-react';

export default function VoiceControls({onTranscript, reply, busy}) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const [state,setState]=useState('idle'), [error,setError]=useState(''), [speaking,setSpeaking]=useState(false);
  const recognition=useRef(null), active=useRef(false), stream=useRef(null), audio=useRef(null), frame=useRef(null), canvas=useRef(null);
  function release() {
    active.current=false;
    cancelAnimationFrame(frame.current);
    stream.current?.getTracks().forEach(track=>track.stop());
    stream.current=null;
    audio.current?.close().catch(()=>{});
    audio.current=null;
  }
  useEffect(()=>()=>{recognition.current?.abort();release();window.speechSynthesis?.cancel();},[]);
  async function start() {
    if (!Recognition || active.current) return;
    setError('');setState('requesting');active.current=true;
    try {
      const instance=new Recognition();
      recognition.current=instance;
      instance.lang='en-US';instance.interimResults=false;instance.continuous=false;
      instance.onstart=()=>setState('recording');
      instance.onresult=event=>onTranscript(event.results[0][0].transcript.slice(0,600));
      instance.onerror=event=>{setError(event.error==='not-allowed'?'Microphone permission denied. You can still type a question.':'Speech recognition failed. Please type or try again.');};
      instance.onend=()=>{release();setState('idle');};
      instance.start();
      if (navigator.mediaDevices?.getUserMedia && window.AudioContext) {
        try {
          const media=await navigator.mediaDevices.getUserMedia({audio:true});
          if (!active.current) {media.getTracks().forEach(t=>t.stop());return;}
          stream.current=media;
          const context=new AudioContext();audio.current=context;
          const analyser=context.createAnalyser();analyser.fftSize=256;
          context.createMediaStreamSource(media).connect(analyser);
          const samples=new Uint8Array(analyser.fftSize);
          function draw() {
            const element=canvas.current;
            if (!element||!active.current)return;
            const ctx=element.getContext('2d');
            analyser.getByteTimeDomainData(samples);ctx.clearRect(0,0,element.width,element.height);
            ctx.beginPath();ctx.strokeStyle='#22d3ee';ctx.lineWidth=2;
            samples.forEach((value,i)=>{const x=i*element.width/(samples.length-1),y=value*element.height/256;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});ctx.stroke();
            frame.current=requestAnimationFrame(draw);
          }
          draw();
        } catch { /* Recognition may still work without the waveform stream. */ }
      }
    } catch {release();setState('idle');setError('Unable to start voice input. Please type your question.');}
  }
  function stop(){try {recognition.current?.stop();} catch {recognition.current?.abort();} release();setState('idle');}
  function speak(){
    if (!window.speechSynthesis || !reply)return;
    if(speaking){window.speechSynthesis.cancel();setSpeaking(false);return;}
    const utterance=new SpeechSynthesisUtterance(reply);
    utterance.lang='en-US';utterance.onend=()=>setSpeaking(false);utterance.onerror=()=>{setSpeaking(false);setError('Unable to play the reply.');};
    setSpeaking(true);window.speechSynthesis.speak(utterance);
  }
  return <div className="voice-controls">
    {Recognition?<button type="button" disabled={busy} onClick={state==='idle'?start:stop}>{state==='idle'?<Mic size={16}/>:<MicOff size={16}/>} {state==='idle'?'Speak question':state==='requesting'?'Cancel microphone':'Stop recording'}</button>:<small>Voice input unavailable in this browser. Type your question.</small>}
    {state!=='idle'&&<canvas ref={canvas} width={100} height={24} aria-label="Microphone activity waveform"/>}
    {window.speechSynthesis&&reply&&<button type="button" onClick={speak}>{speaking?<Square size={16}/>:<Volume2 size={16}/>} {speaking?'Stop audio':'Play latest reply'}</button>}
    <small role="status">{error|| (state==='recording'?'Listening… recognized text will appear in the message box.':state==='requesting'?'Requesting microphone access…':'')}</small>
  </div>;
}

