import { useEffect, useState } from 'react';
import InterviewSetup from './InterviewSetup.jsx';
import InterviewQuestion from './InterviewQuestion.jsx';
import AnswerInput from './AnswerInput.jsx';
import AnswerFeedback from './AnswerFeedback.jsx';
import InterviewReport from './InterviewReport.jsx';
import { interviewRequest } from './api.js';

export default function InterviewRoom({active=true}) {
  const [session,setSession]=useState(null);
  const [question,setQuestion]=useState(null);
  const [mode,setMode]=useState('text');
  const [answer,setAnswer]=useState('');
  const [feedback,setFeedback]=useState(null);
  const [report,setReport]=useState(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [remaining,setRemaining]=useState(0);
  useEffect(()=>{
    if(!session||report)return;
    const tick=()=>setRemaining(Math.max(0,Math.ceil(session.deadline-Date.now()/1000)));
    tick();const timer=setInterval(tick,1000);return()=>clearInterval(timer);
  },[session,report]);
  async function perform(action) {
    setBusy(true);setError('');
    try {await action();}catch(failure){setError(failure.message);}finally{setBusy(false);}
  }
  function start(config) {
    return perform(async()=>{const data=await interviewRequest('start',config);setMode(config.mode);setSession(data);setQuestion(data.question);setRemaining(Math.max(0,Math.ceil(data.deadline-Date.now()/1000)));setAnswer('');setFeedback(null);setReport(null);});
  }
  function submit(skip) {
    return perform(async()=>setFeedback(await interviewRequest('answer',{sessionId:session.sessionId,questionId:question.id,answer,skip})));
  }
  async function finish() {setReport(await interviewRequest(session.sessionId+'/report'));}
  function next() {
    return perform(async()=>{const data=await interviewRequest('next-question',{sessionId:session.sessionId,questionId:question.id});if(data.done)await finish();else{setQuestion(data.question);setAnswer('');setFeedback(null);}});
  }
  function restart() {setSession(null);setQuestion(null);setReport(null);setFeedback(null);setAnswer('');setError('');}
  return <article className="interview-card recruiter-card" id="interview"><div className="interview-title"><span className="section-kicker">CAREER COACH</span><h3>AI Mock Interview &amp; Career Coach</h3><p>Practise an interview with verified portfolio questions, a timed session and six-dimension feedback.</p></div>
    {error&&<p className="interview-error" role="alert">{error}</p>}
    {!session?<InterviewSetup onStart={start} busy={busy}/>:report?<InterviewReport report={report} onRestart={restart}/>:<>
      <InterviewQuestion question={question} count={session.count} remaining={remaining}/>
      {feedback?<AnswerFeedback feedback={feedback} onNext={next} busy={busy} last={question.number===session.count}/>:<AnswerInput value={answer} onChange={setAnswer} onSubmit={submit} onSkip={()=>submit(true)} mode={active?mode:"text"} busy={busy} expired={!remaining}/>}
      {!remaining&&<p role="status">Time is up. You can view your report.</p>}
      <button className="button button-quiet" type="button" onClick={()=>perform(finish)} disabled={busy}>Finish &amp; view report</button>
    </>}
  </article>;
}
