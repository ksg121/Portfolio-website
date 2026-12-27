import VoiceRecorder from './VoiceRecorder.jsx';
export default function AnswerInput({value, onChange, onSubmit, onSkip, mode, busy, expired}) {
  return <form className="interview-answer" onSubmit={event=>{event.preventDefault();onSubmit(false)}}>
    <label htmlFor="interview-answer">Your answer</label><textarea id="interview-answer" rows={5} value={value} onChange={event=>onChange(event.target.value)} required maxLength={4000} placeholder="Explain your answer, reasoning and example…" disabled={busy||expired}/>
    {mode==='voice'&&!expired&&<VoiceRecorder onTranscript={text=>onChange(value?value+' '+text:text)} busy={busy}/>}
    <div className="interview-actions"><button className="button button-primary" disabled={busy||expired||!value.trim()}>{busy?'Evaluating…':'Submit answer'}</button><button type="button" className="button button-quiet" onClick={onSkip} disabled={busy||expired}>Skip question</button></div>
  </form>;
}
