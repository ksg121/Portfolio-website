import { useState } from 'react';
import { projects, skills, experience, asset } from '../data/portfolio.js';

const categories = [['all','All'],['frontend','Frontend'],['backend','Backend'],['fullstack','Full stack'],['ai','AI / ML'],['data','Data']];
const known = skills.flatMap(group => group.items);
const additional = ['TypeScript','Docker','Kubernetes','AWS','Azure','Redis','Django','GraphQL','Next.js','Angular','Vue','Terraform','C++','PyTorch'];
const terms = [...new Set([...known,...additional])];
const matches = (input, value) => new RegExp('(?:^|[^\\w+#])'+value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?:$|[^\\w+#])','i').test(input);
function localAnalysis(text) {
  const required = terms.filter(skill => matches(text,skill));
  const matchingSkills = required.filter(skill=>known.includes(skill)).map(skill=>({skill,reason:'Listed in portfolio skill records.'}));
  const missingSkills = required.filter(skill=>!known.includes(skill));
  return {jobTitle:null, requiredTechnologies:required, matchingSkills, missingSkills, projects:projects.filter(p=>p.verification==='verified').map(p=>({title:p.title,id:p.id,matches:p.technologyStack.filter(skill=>required.includes(skill))})).filter(p=>p.matches.length), experience:experience.filter(x=>x.technologyStack?.some(s=>required.includes(s))).map(x=>({...x,matches:x.technologyStack.filter(s=>required.includes(s))})), score:required.length?Math.round(100*matchingSkills.length/required.length):null,method:'Share of recognized technology requirements listed in the profile. This is not a hiring probability.',summary:required.length?matchingSkills.length+' of '+required.length+' recognized technologies match. Review unverified requirements separately.':'No recognized technologies found. Include explicit technology requirements.'};
}
function localRecommendations(query, category) {
  const required=terms.filter(skill=>matches(query,skill));
  const implied=category==='all' && /machine learning|\bai\b|\bml\b/i.test(query)?'ai':category;
  return projects.filter(p=>p.verification==='verified' && (implied==='all'||p.category.includes(implied)) && (required.length?required.every(s=>p.technologyStack.some(t=>t.toLowerCase()===s.toLowerCase())):implied!=='all'||query.toLowerCase().includes(p.title.toLowerCase()))).map(p=>({...p,reason:required.length?'Verified technology match: '+required.join(', '):'Matches the selected project category or title.',demonstratedSkills:p.technologyStack}));
}
async function request(path,payload,fallback) {
  const base=import.meta.env.VITE_CHAT_API_URL?.trim();
  if(base) {
    try {
      const response=await fetch(base.replace(/\/$/,'')+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(90000)});
      if(!response.ok) throw new Error('API returned '+response.status);
      return {data:await response.json(),local:false};
    } catch { return {data:fallback(),local:true}; }
  }
  return {data:fallback(),local:true};
}
function Tags({items}) {return <div className="tag-list">{items.map(item=><span key={item}>{item}</span>)}</div>}
export default function RecruiterTools({active="all"}){
  const [description,setDescription]=useState('');
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('all');
  const [job,setJob]=useState(null);
  const [recommendation,setRecommendation]=useState(null);
  const [loading,setLoading]=useState('');
  async function analyze(event){event.preventDefault();setLoading('job');try{setJob(await request('/api/job-analyzer',{description},()=>localAnalysis(description)));}finally{setLoading('')}}
  async function recommend(event){event.preventDefault();setLoading('projects');try{setRecommendation(await request('/api/project-recommendations',{query,categories:[category]},()=>({recommendations:localRecommendations(query,category)})));}finally{setLoading('')}}
  const result=job?.data;
  return <div className="recruiter-grid workspace-recruiter" hidden={active==="hidden"}>
    <article className="recruiter-card" id="job-analyzer" hidden={active!=="all" && active!=="job-analyzer"} role="tabpanel" aria-labelledby="tab-job-analyzer"><h3>Job description analyzer</h3><p>Compare a role’s requirements with Kumar’s documented skills and experience.</p><form onSubmit={analyze}><label htmlFor="job-description">Job description</label><textarea id="job-description" placeholder="Paste a job description including the technical requirements…" rows={6} minLength={20} maxLength={12000} required value={description} onChange={e=>setDescription(e.target.value)}/><button className="button button-primary" disabled={Boolean(loading)}>{loading==='job'?'Analyzing…':'Analyze job'}</button></form>{result&&<div className="recruiter-result" role="status"><h4>{result.jobTitle||'Job requirements'}</h4>{job.local&&<small>Local verified skill matching · service unavailable or unconfigured</small>}<p>{result.summary}</p>{result.score!==null&&<strong className="match-score">{result.score}% skill match</strong>}<p>{result.method}</p><h4>Required technologies</h4><Tags items={result.requiredTechnologies}/><h4>Matching skills</h4>{result.matchingSkills.map(s=><p key={s.skill}><strong>{s.skill}</strong> — {s.reason}</p>)}<h4>Missing or unverified skills</h4><Tags items={result.missingSkills}/><h4>Relevant projects</h4>{result.projects.map(p=><p key={p.id}>{p.title} · {p.matches.join(', ')}</p>)}<h4>Relevant experience</h4>{result.experience.map(e=><p key={e.company}>{e.title} · {e.company} · {e.matches.join(', ')}<br/>{e.summary}</p>)}</div>}</article>
    <article className="recruiter-card" id="project-recommendations" hidden={active!=="all" && active!=="project-recommendations"} role="tabpanel" aria-labelledby="tab-project-recommendations"><h3>Project recommendations</h3><p>Find projects that demonstrate specific verified technologies or interests.</p><form onSubmit={recommend}><label htmlFor="project-interest">What would you like to see?</label><textarea id="project-interest" rows={3} minLength={2} maxLength={600} required value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. AI and machine learning projects"/><label htmlFor="project-category">Category</label><select id="project-category" value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select><button className="button button-primary" disabled={Boolean(loading)}>{loading==='projects'?'Finding projects…':'Recommend projects'}</button></form>{recommendation&&<div className="recruiter-result" role="status">{recommendation.local&&<small>Local verified metadata matching</small>}{!recommendation.data.recommendations.length&&<p>No verified project matches all requested technologies or categories.</p>}{recommendation.data.recommendations.map(p=><div className="recommendation-result" key={p.id}>{p.image&&<img src={asset(p.image)} alt={p.title+' preview'} loading="lazy"/>}<h4>{p.title}</h4><p>{p.description}</p><p>{p.reason}</p><Tags items={p.demonstratedSkills}/>{p.githubUrl&&<a href={p.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>}{p.liveUrl&&<a href={p.liveUrl} target="_blank" rel="noreferrer">Live demo ↗</a>}</div>)}</div>}</article>
  </div>
}
