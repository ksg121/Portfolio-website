import { useState } from 'react';

const roles = ['Full Stack Developer','Python Developer','Backend Developer','AI/ML Developer','Fresher','Internship Applicant'];
const technologies = ['Python','JavaScript','React','SQL','FastAPI','AI/ML'];
async function post(path, payload) {
  const base = import.meta.env.VITE_CHAT_API_URL?.trim();
  if (!base) throw new Error('The portfolio API is not configured.');
  const response = await fetch(base.replace(/\/$/, '') + path, {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify(payload), signal: AbortSignal.timeout(90000)
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(typeof body.detail === 'string' ? body.detail : 'The request could not be completed. Please try again.');
  }
  return response.json();
}

function Select({label, options, value, onChange}) {
  return <label>{label}<select value={value} onChange={e=>onChange(e.target.value)}>{options.map(option=><option key={option} value={option}>{option.replace(/-/g,' ')}</option>)}</select></label>;
}

function ProfessionalSummary() {
  const [role,setRole]=useState(roles[0]), [length,setLength]=useState('medium'), [tone,setTone]=useState('professional');
  const [output,setOutput]=useState(''), [status,setStatus]=useState(''), [busy,setBusy]=useState(false);
  async function generate(e) {
    e.preventDefault(); setBusy(true); setStatus('Generating summary…');
    try {
      const result=await post('/api/v1/summary/generate',{role,length,tone});
      setOutput(result.summary);
      setStatus(result.mode==='ai'?'AI-assisted selection of verified facts.':'Verified summary generated using the fallback.');
    } catch(error) {setStatus(error.message);}
    finally {setBusy(false);}
  }
  async function copy() {
    try {await navigator.clipboard.writeText(output);setStatus('Summary copied.');}
    catch {setStatus('Clipboard unavailable. Select and copy the text manually.');}
  }
  return <article className="recruiter-card"><h3>Professional summary generator</h3><p>Generate a targeted, editable summary from Kumar’s documented background.</p>
    <form onSubmit={generate}>
      <Select label="Target role" options={roles} value={role} onChange={setRole}/>
      <div className="tool-fields"><Select label="Length" options={['short','medium','long']} value={length} onChange={setLength}/><Select label="Tone" options={['professional','confident','first-person']} value={tone} onChange={setTone}/></div>
      <button className="button button-primary" disabled={busy}>{busy?'Generating…':'Generate summary'}</button>
    </form>
    <p role="status">{status}</p>
    {output&&<div className="recruiter-result"><label htmlFor="summary-output">Editable summary</label><textarea id="summary-output" rows={8} value={output} onChange={e=>setOutput(e.target.value)}/><button className="button button-quiet" type="button" onClick={copy}>Copy summary</button></div>}
  </article>;
}

function Assessment() {
  const [technology,setTechnology]=useState(technologies[0]),[difficulty,setDifficulty]=useState('beginner'),[count,setCount]=useState('3'),[questionType,setQuestionType]=useState('multiple-choice');
  const [session,setSession]=useState(null),[answers,setAnswers]=useState({}),[result,setResult]=useState(null),[busy,setBusy]=useState(false),[status,setStatus]=useState('');
  async function generate(e) {
    e.preventDefault();setBusy(true);setStatus('Preparing questions…');
    try {
      const data=await post('/api/v1/skills/assessment/generate',{technology,difficulty,count:Number(count),questionType});
      setSession(data);setAnswers({});setResult(null);setStatus(data.mode==='ai'?'AI-assisted practice session ready.':'Reviewed practice questions ready.');
    } catch(error){setStatus(error.message);}finally{setBusy(false);}
  }
  async function submit(e) {
    e.preventDefault();setBusy(true);setStatus('Evaluating answers…');
    try {
      const data=await post('/api/v1/skills/assessment/submit',{sessionId:session.sessionId,answers:session.questions.map(q=>({questionId:q.id,answer:answers[q.id]}))});
      setResult(data);setStatus('Assessment complete.');
    } catch(error){setStatus(error.message);}finally{setBusy(false);}
  }
  return <article className="recruiter-card assessment-card"><h3>Technical skill assessment</h3><p>AI-assisted question selection from a reviewed bank, with transparent answer-key grading.</p>
    <form onSubmit={generate}><div className="tool-fields"><Select label="Technology" options={technologies} value={technology} onChange={setTechnology}/><Select label="Difficulty" options={['beginner','intermediate','advanced']} value={difficulty} onChange={setDifficulty}/><Select label="Number of questions" options={['1','2','3']} value={count} onChange={setCount}/><Select label="Question type" options={['multiple-choice','short-answer']} value={questionType} onChange={setQuestionType}/></div><button className="button button-primary" disabled={busy}>{busy?'Please wait…':'Generate practice questions'}</button></form>
    <p role="status">{status}</p>
    {session&&!result&&<form className="recruiter-result" onSubmit={submit}><p>{session.rubric}</p>{session.storage==='temporary'&&<small>Temporary session storage.</small>}{session.questions.map((q,index)=><fieldset key={q.id} className="assessment-question"><legend>{index+1}. {q.prompt}</legend><small>{q.topic}</small>{q.options.length?q.options.map(option=><label className="assessment-option" key={option}><input type="radio" name={q.id} required value={option} checked={answers[q.id]===option} onChange={()=>setAnswers(a=>({...a,[q.id]:option}))}/>{option}</label>):<label>Answer<input required maxLength={300} value={answers[q.id]||''} onChange={e=>setAnswers(a=>({...a,[q.id]:e.target.value}))}/></label>}</fieldset>)}<button className="button button-primary" disabled={busy}>Submit answers</button></form>}
    {result&&<div className="recruiter-result"><strong className="match-score">{result.score}% practice score · {result.correct}/{result.total}</strong><h4>Topic performance</h4>{Object.entries(result.topics).map(([topic,s])=><p key={topic}>{topic} · {s.correct}/{s.total}</p>)}<h4>Answer review</h4>{result.results.map(r=><div key={r.id} className="assessment-review"><strong>{r.correct?'Correct':'Incorrect'} · {r.prompt}</strong><p>Your answer: {r.answer}<br/>Correct answer: {r.correctAnswer}<br/>{r.explanation}</p></div>)}<h4>Improvement suggestions</h4><ul>{result.suggestions.map(s=><li key={s}>{s}</li>)}</ul></div>}
  </article>;
}

export default function LearningTools() {return <div className="recruiter-grid"><ProfessionalSummary/><Assessment/></div>;}

