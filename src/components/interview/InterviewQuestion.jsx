export default function InterviewQuestion({question,count,remaining}) {
  return <div className="interview-question">
    <div className="interview-progress"><span>Question {question.number} of {count}</span><span role="timer">{Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')} remaining</span></div>
    <progress value={question.number} max={count} aria-label="Interview progress"/>
    <p className="section-kicker">{question.topic}</p>
    <h4>{question.prompt}</h4>
  </div>;
}
