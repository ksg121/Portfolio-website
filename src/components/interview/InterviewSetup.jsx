import { useState } from 'react';
const categories = ['HR Interview','Personal Introduction','Technical Interview','Full Stack Developer','Python Developer','AI/ML Developer','Database and SQL','Internship Experience','Project-Based Interview'];
const roles = ['Full Stack Developer','Python Developer','Backend Developer','AI/ML Developer','Fresher','Internship Applicant'];
const subjects = ['Any','Python','JavaScript','React','SQL','FastAPI','AI/ML'];

export default function InterviewSetup({onStart, busy}) {
  const [config,setConfig] = useState({category:'Technical Interview',role:roles[0],subject:'Any',difficulty:'Intermediate',count:3,duration:10,mode:'text',consent:false});
  function field(key,value) {setConfig(current=>({...current,[key]:value}));}
  const selects = [['Category','category',categories],['Target role','role',roles],['Technical subject','subject',subjects],['Difficulty','difficulty',['Beginner','Intermediate','Advanced']],['Questions','count',[1,2,3,4,5]],['Duration (minutes)','duration',[5,10,15,20,30]],['Answer mode','mode',['text','voice']]];
  return <form className="interview-setup" onSubmit={event=>{event.preventDefault();onStart(config)}}>
    <div className="interview-fields">{selects.map(([label,key,options])=><label key={key}>{label}<select value={config[key]} onChange={event=>field(key,['count','duration'].includes(key)?Number(event.target.value):event.target.value)}>{options.map(value=><option key={value}>{value}</option>)}</select></label>)}</div>
    <label className="interview-consent"><input type="checkbox" required checked={config.consent} onChange={event=>field('consent',event.target.checked)}/> I agree to send my answers to Groq for feedback and store my anonymous interview session. Access expires after 24 hours; expired records are removed when a new interview starts. Avoid including sensitive personal details.</label>
    <button type="submit" className="button button-primary" disabled={busy||!config.consent}>{busy?'Preparing interview…':'Start mock interview'}</button>
  </form>;
}

