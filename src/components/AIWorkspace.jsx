import { useEffect, useState } from 'react';
import { ArrowUpRight, Bot, BriefcaseBusiness, FolderSearch, GraduationCap, Mic } from 'lucide-react';
import RecruiterTools from './RecruiterTools.jsx';
import InterviewRoom from './interview/InterviewRoom.jsx';

const tools = [
  {id:'portfolio-chat',label:'Portfolio assistant',description:'Ask about my experience',Icon:Bot},
  {id:'job-analyzer',label:'Job analyzer',description:'Compare a job description',Icon:BriefcaseBusiness},
  {id:'project-recommendations',label:'Project recommendations',description:'Find relevant projects',Icon:FolderSearch},
  {id:'interview',label:'Mock interview',description:'Practice with AI feedback',Icon:GraduationCap}
];

function hashTool() {
  const hash=window.location.hash.slice(1);
  return tools.some(tool=>tool.id===hash)?hash:null;
}

export default function AIWorkspace() {
  const [active,setActive]=useState(()=>hashTool()||'portfolio-chat');
  useEffect(()=>{
    const onHash=()=>{const matched=hashTool();if(matched)setActive(matched);};
    window.addEventListener('hashchange',onHash);
    return ()=>window.removeEventListener('hashchange',onHash);
  },[]);
  useEffect(()=>{
    if(hashTool()===active) requestAnimationFrame(()=>document.getElementById(active)?.scrollIntoView({block:'start'}));
  },[active]);
  function handleKey(event,index) {
    const next={ArrowRight:index+1,ArrowDown:index+1,ArrowLeft:index-1,ArrowUp:index-1,Home:0,End:tools.length-1}[event.key];
    if(next===undefined)return;
    event.preventDefault();
    const tool=tools[(next+tools.length)%tools.length];
    setActive(tool.id);document.getElementById('tab-'+tool.id)?.focus();
  }
  const recruiterTab=['job-analyzer','project-recommendations'].includes(active);
  return <section className="section section-assistant" id="assistant" aria-labelledby="ai-heading">
    <div className="container">
      <div className="section-heading"><div><p className="section-kicker">INTERACTIVE AI TOOLS</p><h2 id="ai-heading">AI workspace<span className="heading-dot">.</span></h2></div><p>Ask about verified portfolio facts, compare technical requirements, discover projects and practice interview answers.</p></div>
      <div className="workspace">
        <div className="workspace-nav" role="tablist" aria-label="AI tools" aria-orientation="vertical">
          {tools.map(({id,label,description,Icon},index)=><button key={id} id={'tab-'+id} type="button" role="tab" aria-selected={active===id} aria-controls={['job-analyzer','project-recommendations'].includes(id)?id:'panel-'+id} tabIndex={active===id?0:-1} onClick={()=>setActive(id)} onKeyDown={event=>handleKey(event,index)}><span className="workspace-icon"><Icon size={23}/></span><span><strong>{label}</strong><small>{description}</small></span><ArrowUpRight className="workspace-arrow" size={15}/></button>)}
        </div>
        <div className="workspace-content">
          <div id="panel-portfolio-chat" role="tabpanel" aria-labelledby="tab-portfolio-chat" hidden={active!=='portfolio-chat'}>
            <article className="workspace-chat" id="portfolio-chat"><div className="workspace-chat-head"><span className="workspace-large-icon"><Bot size={33}/></span><div><p className="section-kicker">VERIFIED PORTFOLIO FACTS</p><h3>Get to know Kumar.</h3></div></div><p>Ask about internship work, technical skills, projects or education. The assistant retrieves relevant portfolio information before generating a response.</p><div className="workspace-speech"><Mic size={18}/><span>Voice questions and spoken replies supported</span></div><button type="button" className="button button-primary" onClick={()=>document.querySelector('#chat-open')?.click()}>Open AI assistant <ArrowUpRight size={18}/></button></article>
          </div>
          <RecruiterTools active={recruiterTab?active:'hidden'}/>
          <div id="panel-interview" role="tabpanel" aria-labelledby="tab-interview" hidden={active!=='interview'}><InterviewRoom active={active==='interview'}/></div>
        </div>
      </div>
    </div>
  </section>;
}
