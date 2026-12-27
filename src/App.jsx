import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download, Menu, X, Code2, Database, Brain, LayoutGrid, Server, Wrench, GraduationCap, Bot, Activity } from 'lucide-react';
import { profile, skills, projects as allProjects, recognition, education, experience, services, asset } from './data/portfolio.js';
import Chatbot from './components/Chatbot.jsx';
import RecruiterTools from './components/RecruiterTools.jsx';
import InterviewRoom from './components/interview/InterviewRoom.jsx';

const projects = allProjects.filter(project => project.verification !== "unverified");
const nav = [['Home','home'], ['About', 'about'], ['Skills', 'skills'], ['Experience', 'experience'], ['Services', 'services'], ['Projects', 'projects'], ['Education', 'education'], ['Certificates','achievements'], ['AI tools','assistant'], ['Contact', 'contact']];
const filters = [['All projects', 'all'], ['Full stack', 'fullstack'], ['Frontend', 'frontend'], ['Backend', 'backend'], ['AI / ML', 'ai'], ['Data analytics', 'data']];

function SectionHeading({ label, title, description }) {
  return <div className="section-heading"><div><p className="section-kicker">{label}</p><h2>{title}</h2></div>{description && <p>{description}</p>}</div>;
}

function Tags({ items }) { return <div className="tag-list">{items.map(item => <span key={item}>{item}</span>)}</div>; }

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return <header className="site-header"><div className="container nav-wrap"><a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Kumar Shivam, home"><span className="brand-mark">KS</span><span>Kumar Shivam</span></a><button className="menu-toggle" type="button" aria-controls="site-nav" aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <X size={21}/> : <Menu size={21}/>}</button><nav className={`site-nav${open ? ' open' : ''}`} id="site-nav" aria-label="Main navigation">{nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-resume" href={asset(profile.resume)} download>Download résumé <Download size={16}/></a></nav></div></header>;
}

function Hero() {
  const reduced = useReducedMotion();
  return <section className="hero" id="home" aria-labelledby="hero-title"><div className="container hero-grid"><motion.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}><p className="eyebrow"><span className="status-dot"/> OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES</p><h1 id="hero-title">Kumar <em>Shivam</em><span className="hero-period">.</span></h1><p className="hero-role">{profile.designation} <span aria-hidden="true">|</span> AI/ML Enthusiast</p><p className="hero-lede">{profile.introduction}</p><div className="hero-actions"><a className="button button-primary" href="#projects">View projects <ArrowUpRight size={17}/></a><a className="button button-quiet" href={asset(profile.resume)} download>Download résumé <Download size={17}/></a><a className="button button-quiet" href="#contact">Contact me <ArrowRight size={17}/></a></div><div className="hero-social"><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><span>India</span></div></motion.div><div className="hero-visual"><div className="portrait-frame"><img src={asset(profile.portrait)} alt="Portrait of Kumar Shivam" fetchPriority="high"/></div><div className="visual-ring" aria-hidden="true"/><div className="visual-note"><Code2 size={24}/><div><strong>Full stack development</strong><span>React · FastAPI · PostgreSQL</span></div></div></div></div></section>;
}

function About() {
  return <section className="section section-about" id="about"><div className="container about-grid"><div className="about-panel"><Code2 size={34}/><h3>From frontend to backend</h3><p>Healthcare workflows, web applications and data-driven projects.</p><div className="about-panel-line"/><GraduationCap size={26}/><strong>B.Tech · Computer Science &amp; Engineering</strong><span>ITS Engineering College</span></div><div><p className="section-kicker">ABOUT ME</p><h2>Building software for real workflows.</h2>{profile.about.map(text => <p key={text}>{text}</p>)}<div className="about-facts"><span><strong>Focus</strong> Full stack · AI/ML · data</span><span><strong>Experience</strong> Healthcare application development</span><span><strong>Location</strong> India</span></div></div></div></section>;
}

const skillIcons = [LayoutGrid, Server, Code2, Database, Brain, Wrench];
function Skills() {
  return <section className="section section-skills" id="skills"><div className="container"><SectionHeading label="TOOLKIT" title="Technical skills" description="Technologies documented in my internship, projects and portfolio."/><div className="skill-grid">{skills.map((group,index) => <article className="skill-group" key={group.name}><span className="skill-icon">{(() => {const Icon=skillIcons[index]||Code2;return <Icon size={22}/>;})()}</span><h3>{group.name}</h3><p>{group.description}</p><Tags items={group.items}/></article>)}</div></div></section>;
}

function Experience() {
  const [recent, earlier] = experience;
  return <section className="section section-experience" id="experience"><div className="container"><SectionHeading label="EXPERIENCE" title="Internship & experience" description="Building useful tools for teams that depend on clear data and dependable workflows."/><article className="experience-card"><div className="experience-top"><div><p className="role-label">MOST RECENT ROLE</p><h3>{recent.title}</h3><p className="company">{recent.company} · {recent.location}</p></div><span className="date-pill">{recent.period}</span></div><p className="experience-summary">{recent.summary}</p><div className="experience-bottom"><div><h4>Documented work across both applications</h4><ul className="check-list">{recent.responsibilities.map(item => <li key={item}>{item}</li>)}</ul></div><div><h4>Technologies</h4><Tags items={recent.technologyStack}/><p className="small-note">{recent.note}</p></div></div></article><div className="experience-secondary"><span>EARLIER EXPERIENCE</span><strong>{earlier.title}</strong><span>{earlier.company}</span><span>{earlier.period}</span></div></div></section>;
}

function Services() {
  const items = services;
  return <section className="section section-services" id="services"><div className="container"><SectionHeading label="WHAT I DO" title="Services" description="Areas I can contribute to, grounded in my internship and portfolio projects."/><div className="services-grid">{items.map(([number,title,description],index) => <article key={number}><span className="skill-icon">{(() => {const Icon=[LayoutGrid,Server,Brain][index];return <Icon size={25}/>;})()}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>;
}

function ProjectCard({ project, index, onDetails }) {
  return <article className={`project-card${index === 0 ? ' project-featured' : ''}`}><div className={`project-art ${project.art || 'art-photo'}`}>{project.image ? <img src={asset(project.image)} alt={`${project.title} preview`} loading="lazy" decoding="async"/> : <><span className="art-symbol" aria-hidden="true">{project.id==="nrvsis"||project.id==="vbd"?<Activity size={42}/>:project.category.includes("ai")?<Brain size={42}/>:project.category.includes("data")?<Database size={42}/>:<Code2 size={42}/>}</span><span className="art-label">{project.short}</span></>}</div><div className="project-body"><div className="project-type">{project.type}</div><h3>{project.title}</h3><p>{project.description}</p><Tags items={project.technologyStack}/><div className="project-links">{project.liveUrl && <a className="project-link" href={project.liveUrl} target="_blank" rel="noreferrer">{project.demoLabel} ↗</a>}{project.githubUrl && <a className="project-link" href={project.githubUrl} target="_blank" rel="noreferrer">Source ↗</a>}</div>{project.note && <span className="project-private">{project.note}</span>}<button className="detail-button" type="button" onClick={() => onDetails(project)}>View details ↗</button></div></article>;
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    if (project) ref.current?.showModal();
    return () => { if (ref.current?.open) ref.current.close(); };
  }, [project]);
  if (!project) return null;
  return <dialog ref={ref} className="project-dialog" aria-labelledby="dialog-title" onClose={onClose} onClick={event => { if (event.target === ref.current) ref.current.close(); }}><button className="dialog-close" type="button" onClick={() => ref.current.close()} aria-label="Close project details">×</button><div><p className="section-kicker">{project.type}</p><h2 id="dialog-title">{project.title}</h2><p>{project.description}</p><h3>The challenge</h3><p>{project.problem}</p><h3>The approach</h3><p>{project.solution}</p><Tags items={project.technologyStack}/>{project.note && <p>{project.note}</p>}<div className="project-links">{project.liveUrl && <a className="project-link" href={project.liveUrl} target="_blank" rel="noreferrer">{project.demoLabel} ↗</a>}{project.githubUrl && <a className="project-link" href={project.githubUrl} target="_blank" rel="noreferrer">View source ↗</a>}</div></div></dialog>;
}

function Projects() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const shown = projects.filter(project => filter === 'all' || project.category.includes(filter));
  return <section className="section section-projects" id="projects"><div className="container"><SectionHeading label="SELECTED WORK" title="Selected projects" description="Professional work, web products and data projects."/><div className="filter-row" role="group" aria-label="Filter projects">{filters.map(([label,value]) => <button key={value} type="button" className={filter === value ? 'active' : ''} aria-pressed={filter === value} onClick={() => { setFilter(value); }}>{label}</button>)}</div><div className="project-grid">{shown.map(project => <ProjectCard key={project.id} project={project} index={projects.indexOf(project)} onDetails={setSelected}/>)}</div><p className="filter-status" role="status">Showing {shown.length} project{shown.length === 1 ? '' : 's'}.</p><a className="all-projects" href="https://github.com/ksg121?tab=repositories" target="_blank" rel="noreferrer">See more on GitHub ↗</a></div><ProjectDialog project={selected} onClose={() => setSelected(null)}/></section>;
}

function Education() {
  return <section className="section section-education" id="education"><div className="container"><SectionHeading label="EDUCATION" title="Academic foundation."/><div className="education-grid">{education.map(item => <article className="education-item" key={item.degree}><span className="skill-icon"><GraduationCap size={24}/></span><span className="education-period">{item.period}</span><h3>{item.degree}</h3><p>{item.institution}</p><strong>CGPA {item.cgpa}</strong></article>)}</div></div></section>;
}
function Recognition() {
  return <section className="section section-recognition" id="achievements"><div className="container"><SectionHeading label="CERTIFICATIONS & ACHIEVEMENTS" title="Learning & recognition." description="Certificates and achievements from my documented academic and technical work."/><div className="recognition-grid">{recognition.map(item=><a className="recognition-card" key={item.title} href={asset(item.file)} target="_blank" rel="noreferrer"><img src={asset(item.file)} alt="" loading="lazy" decoding="async"/><div><span>{item.year}</span><strong>{item.title}</strong><ArrowUpRight size={16}/></div></a>)}</div></div></section>;
}
function Contact() {
  const [state, setState] = useState('idle');
  const [message, setMessage] = useState('Messages are sent through the contact form service.');
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get('_gotcha')) return;
    setState('sending'); setMessage('Sending your message…');
    try { const response = await fetch(form.action, { method:'POST', body:data, headers:{ Accept:'application/json' } }); if (!response.ok) throw new Error('Send failed'); form.reset(); setMessage('Message sent. Thank you for getting in touch.'); setState('sent'); }
    catch { setMessage('The form could not send your message. Please email me directly using the link alongside the form.'); setState('error'); }
  }
  return <section className="section section-contact" id="contact"><div className="container"><SectionHeading label="CONTACT" title="Let’s make something useful." description="For roles, collaborations or a conversation about my work, send a message."/><div className="contact-grid"><div className="contact-info"><h3>Get in touch</h3><p>I’m open to software development opportunities. You can also reach me directly through these channels.</p><a href={`mailto:${profile.email}`}>{profile.email} ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={asset(profile.resume)} download>Download résumé ↓</a></div><form id="contact-form" action="https://formspree.io/f/xovldqgy" method="POST" onSubmit={submit}><div className="form-pair"><label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email address<input type="email" name="email" autoComplete="email" required maxLength={254}/></label></div><label>Subject<input name="subject" required maxLength={150}/></label><label>Message<textarea name="message" rows={5} required minLength={10} maxLength={5000}/></label><div className="honey" aria-hidden="true"><label>Leave this field empty<input name="_gotcha" tabIndex={-1} autoComplete="off"/></label></div><button className="button button-primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message ↗'}</button><p role="status" aria-live="polite">{message}</p></form></div></div></section>;
}

function Footer() { return <footer className="site-footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">KS</span><span>Kumar Shivam</span></a><p>© 2026 Kumar Shivam. Built with care.</p><a href="#home">Back to top ↑</a></div></footer>; }

export default function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main"><Hero/><About/><Skills/><Experience/><Services/><Projects/><Education/><Recognition/><section className="section section-assistant" id="assistant"><div className="container"><SectionHeading label="AI ASSISTANT" title="AI features for your next conversation." description="Explore the portfolio, compare a role and practise an interview using verified professional information."/><article className="chat-feature recruiter-card"><span className="skill-icon"><Bot size={24}/></span><div><h3>AI Portfolio Chatbot</h3><p>Ask about my internship, projects, skills or education. Includes voice input and spoken replies.</p></div><button type="button" className="button button-primary" onClick={() => document.querySelector('#chat-open')?.click()}>Open AI assistant <ArrowUpRight size={16}/></button></article><RecruiterTools/><InterviewRoom/></div></section><Contact/></main><Footer/><Chatbot/></>;
}




