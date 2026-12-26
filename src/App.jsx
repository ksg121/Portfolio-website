import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { profile, skills, projects, recognition, asset } from './data/portfolio.js';
import Chatbot from './components/Chatbot.jsx';

const nav = [['About', 'about'], ['Skills', 'skills'], ['Experience', 'experience'], ['Services', 'services'], ['Projects', 'projects'], ['Education', 'education'], ['Contact', 'contact']];
const filters = [['All projects', 'all'], ['Full stack', 'fullstack'], ['Frontend', 'frontend'], ['Backend', 'backend'], ['AI / ML', 'ai'], ['Data analytics', 'data']];

function SectionHeading({ number, label, title, description }) {
  return <div className="section-heading"><div><p className="section-kicker">{number} / {label}</p><h2>{title}</h2></div>{description && <p>{description}</p>}</div>;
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
  return <section className="hero" id="home" aria-labelledby="hero-title"><div className="container hero-grid"><motion.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}><p className="eyebrow"><span className="status-dot"/> OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES</p><h1 id="hero-title">Kumar <em>Shivam.</em></h1><p className="hero-role">Full Stack Developer <span aria-hidden="true">/</span> AI/ML Enthusiast</p><p className="hero-lede">I build clear interfaces and dependable backend workflows. My work spans healthcare surveillance applications, full stack products, and data projects.</p><div className="hero-actions"><a className="button button-primary" href="#projects">View projects <ArrowUpRight size={17}/></a><a className="button button-quiet" href={asset(profile.resume)} download>Download résumé <Download size={17}/></a><a className="button button-quiet" href="#contact">Contact me <ArrowRight size={17}/></a></div><div className="hero-social"><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><span>India</span></div></motion.div><div className="hero-visual"><div className="portrait-frame"><img src={asset(profile.portrait)} alt="Portrait of Kumar Shivam" fetchPriority="high"/></div><div className="visual-ring" aria-hidden="true"/><div className="visual-note"><span className="note-icon" aria-hidden="true">✳</span><div><strong>From idea to working product</strong><span>Thoughtful interfaces. Reliable workflows.</span></div></div></div></div></section>;
}

function About() {
  return <section className="section section-about" id="about"><div className="container about-grid"><div className="about-photo"><img src={asset(profile.portrait)} alt="Kumar Shivam" loading="lazy" decoding="async"/></div><div><p className="section-kicker">01 / ABOUT</p><h2>Building software for real workflows.</h2><p>I’m Kumar Shivam, a full stack developer interested in practical AI and machine learning. I work across frontend interfaces, APIs and databases, with experience contributing to healthcare applications during my Technology Internship at Indev Consultancy.</p><p>I completed a B.Tech in Computer Science and Engineering at ITS Engineering College. My projects also explore career recommendations, EV data analysis and useful web tools.</p><div className="about-facts"><span><strong>Focus</strong> Full stack · AI/ML · data</span><span><strong>Experience</strong> Healthcare application development</span><span><strong>Location</strong> India</span></div></div></div></section>;
}

function Skills() {
  return <section className="section section-skills" id="skills"><div className="container"><SectionHeading number="02" label="TOOLKIT" title="The tools behind the work." description="Technologies documented in my internship, projects and portfolio."/><div className="skill-grid">{skills.map(group => <article className="skill-group" key={group.name}><h3>{group.name}</h3><p>{group.description}</p><Tags items={group.items}/></article>)}</div></div></section>;
}

function Experience() {
  return <section className="section section-experience" id="experience"><div className="container"><SectionHeading number="03" label="EXPERIENCE" title="Work with real impact." description="Building useful tools for teams that depend on clear data and dependable workflows."/><article className="experience-card"><div className="experience-top"><div><p className="role-label">MOST RECENT ROLE</p><h3>Technology Intern</h3><p className="company">Indev Consultancy Pvt. Ltd. · Noida, India</p></div><span className="date-pill">16 Jul – 18 Nov 2026</span></div><p className="experience-summary">Contributed to two separate healthcare applications for the Royal Centre for Disease Control, Ministry of Health, Bhutan: NRVSIS and the VBD &amp; Zoonotic Disease Surveillance System.</p><div className="experience-bottom"><div><h4>Documented work across both applications</h4><ul className="check-list"><li>Dashboards, case management and sample collection flows</li><li>Laboratory workflows, validation and reporting features</li><li>Database queries for retrieval, filtering, processing and reporting</li></ul></div><div><h4>Technologies</h4><Tags items={['Python', 'FastAPI', 'React', 'MySQL', 'PostgreSQL', 'REST APIs']}/><p className="small-note">Employer source code is private. Per-application contributions are not separately documented.</p></div></div></article><div className="experience-secondary"><span>EARLIER EXPERIENCE</span><strong>3D Design in AutoCAD Intern</strong><span>Aagaaz Training Centre Pvt. Ltd.</span><span>3–31 Jan 2023</span></div></div></section>;
}

function Services() {
  const items = [['01','Web interfaces','Responsive pages and application screens with accessible navigation and clear user flows.'],['02','Backend workflows','REST API integration, validation, data handling and application logic.'],['03','Data & ML projects','Data analysis, dashboards and machine learning prototypes that support decisions.']];
  return <section className="section section-services" id="services"><div className="container"><SectionHeading number="04" label="WHAT I DO" title="From interface to API." description="Areas I can contribute to, grounded in my internship and portfolio projects."/><div className="services-grid">{items.map(([number,title,description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>;
}

function ProjectCard({ project, index, onDetails }) {
  return <article className={`project-card${index === 0 ? ' project-featured' : ''}`}><div className={`project-art ${project.art || 'art-photo'}`}>{project.image ? <img src={asset(project.image)} alt={`${project.title} preview`} loading="lazy" decoding="async"/> : <><span className="art-symbol" aria-hidden="true">{project.symbol}</span><span className="art-label">{project.short}</span></>}<span className="art-number">{String(index + 1).padStart(2,'0')} / {project.type.toUpperCase()}</span></div><div className="project-body"><div className="project-type">{project.type}</div><h3>{project.title}</h3><p>{project.description}</p><Tags items={project.tags}/><div className="project-links">{project.demo && <a className="project-link" href={project.demo} target="_blank" rel="noreferrer">{project.demoLabel} ↗</a>}{project.source && <a className="project-link" href={project.source} target="_blank" rel="noreferrer">Source ↗</a>}</div>{project.note && <span className="project-private">{project.note}</span>}<button className="detail-button" type="button" onClick={() => onDetails(project)}>View details ↗</button></div></article>;
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    if (project) ref.current?.showModal();
    return () => { if (ref.current?.open) ref.current.close(); };
  }, [project]);
  if (!project) return null;
  return <dialog ref={ref} className="project-dialog" aria-labelledby="dialog-title" onClose={onClose} onClick={event => { if (event.target === ref.current) ref.current.close(); }}><button className="dialog-close" type="button" onClick={() => ref.current.close()} aria-label="Close project details">×</button><div><p className="section-kicker">{project.type}</p><h2 id="dialog-title">{project.title}</h2><p>{project.description}</p><h3>The challenge</h3><p>{project.challenge}</p><h3>The approach</h3><p>{project.approach}</p><Tags items={project.tags}/>{project.note && <p>{project.note}</p>}<div className="project-links">{project.demo && <a className="project-link" href={project.demo} target="_blank" rel="noreferrer">{project.demoLabel} ↗</a>}{project.source && <a className="project-link" href={project.source} target="_blank" rel="noreferrer">View source ↗</a>}</div></div></dialog>;
}

function Projects() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [matched, setMatched] = useState(null);
  const [searchStatus, setSearchStatus] = useState('All projects are shown below.');
  const [searching, setSearching] = useState(false);
  const shown = projects.filter(project => (filter === 'all' || project.category.includes(filter)) && (!matched || matched.includes(project.id)));
  async function search(event) {
    event.preventDefault();
    const text = query.trim();
    if (!text) { setMatched(null); setSearchStatus('All projects are shown below.'); return; }
    setSearching(true); setFilter('all'); setSearchStatus('Matching projects in your browser…');
    const descriptions = projects.map(project => `${project.title}. ${project.description}. ${project.tags.join(' ')}`);
    try {
      const { pipeline } = await import(/* @vite-ignore */ 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2');
      const extractor = await Promise.race([pipeline('feature-extraction', 'onnx-community/all-MiniLM-L6-v2-ONNX', { dtype:'q8' }), new Promise((_,reject) => setTimeout(() => reject(new Error('timeout')), 30000))]);
      const tensor = await extractor([text, ...descriptions], { pooling:'mean', normalize:true });
      const dimension = tensor.dims.at(-1), scores = [];
      for (let index = 0; index < descriptions.length; index++) { let score=0; for (let position=0; position<dimension; position++) score += tensor.data[position]*tensor.data[(index+1)*dimension+position]; scores.push({ id:projects[index].id, score }); }
      setMatched(scores.sort((a,b) => b.score-a.score).slice(0,3).map(item => item.id));
      setSearchStatus('Showing three semantic matches. Search ran in your browser.');
    } catch {
      const words = text.toLowerCase().match(/[a-z0-9]+/g) || [];
      const ranked = descriptions.map((description,index) => ({ id:projects[index].id, score:words.filter(word => word.length>2 && description.toLowerCase().includes(word)).length })).sort((a,b) => b.score-a.score);
      setMatched(ranked[0].score ? ranked.filter(item => item.score>0).slice(0,3).map(item => item.id) : null);
      setSearchStatus(ranked[0].score ? 'Showing keyword matches. The AI model was unavailable.' : 'No matches found. Showing all projects.');
    } finally { setSearching(false); }
  }
  return <section className="section section-projects" id="projects"><div className="container"><SectionHeading number="05" label="SELECTED WORK" title="Projects that show how I build." description="Professional work, web products and data projects."/><div className="filter-row" role="group" aria-label="Filter projects">{filters.map(([label,value]) => <button key={value} type="button" className={filter === value ? 'active' : ''} aria-pressed={filter === value} onClick={() => { setFilter(value); setMatched(null); setSearchStatus('Choose a category or use the AI project guide.'); }}>{label}</button>)}</div><div className="ai-finder"><div className="ai-finder-copy"><span className="ai-label">✦ AI PROJECT GUIDE</span><h3>Find work that matches your interest.</h3><p>Search in plain language. A small model runs in your browser; the first search downloads it.</p></div><form className="ai-form" onSubmit={search}><label htmlFor="project-query">What are you interested in?</label><div className="ai-input-row"><input id="project-query" value={query} onChange={event => setQuery(event.target.value)} maxLength={160} placeholder="e.g. healthcare APIs and dashboards"/><button type="submit" disabled={searching}>{searching ? 'Searching…' : 'Find projects ↗'}</button></div><p className="ai-status" role="status">{searchStatus}</p>{matched && <button className="clear-search" type="button" onClick={() => { setMatched(null); setQuery(''); }}>Show all projects</button>}</form></div><div className="project-grid">{shown.map(project => <ProjectCard key={project.id} project={project} index={projects.indexOf(project)} onDetails={setSelected}/>)}</div><p className="filter-status" role="status">Showing {shown.length} project{shown.length === 1 ? '' : 's'}.</p><a className="all-projects" href="https://github.com/ksg121?tab=repositories" target="_blank" rel="noreferrer">See more on GitHub ↗</a></div><ProjectDialog project={selected} onClose={() => setSelected(null)}/></section>;
}

function Education() {
  return <section className="section section-education" id="education"><div className="container"><SectionHeading number="06" label="BACKGROUND" title="Education & recognition."/><div className="background-grid"><div className="background-column"><h3>Education</h3><article className="education-item"><span>2023 — 2026</span><h4>B.Tech, Computer Science and Engineering</h4><p>ITS Engineering College, Greater Noida · Dr. A. P. J. Abdul Kalam Technical University</p><strong>CGPA 7.5 / 10</strong></article><article className="education-item"><span>2020 — 2023</span><h4>Diploma, Mechanical Engineering</h4><p>Government Polytechnic Sitamarhi, Bihar</p><strong>CGPA 8.27 / 10</strong></article></div><div className="background-column" id="achievements"><h3>Selected recognition</h3>{recognition.map(item => <a className="recognition-item" key={item.title} href={asset(item.file)} target="_blank" rel="noreferrer"><span>{item.year}</span><strong>{item.title}</strong><span aria-hidden="true">↗</span></a>)}</div></div></div></section>;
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
  return <section className="section section-contact" id="contact"><div className="container"><SectionHeading number="08" label="CONTACT" title="Let’s make something useful." description="For roles, collaborations or a conversation about my work, send a message."/><div className="contact-grid"><div className="contact-info"><h3>Get in touch</h3><p>I’m open to software development opportunities. You can also reach me directly through these channels.</p><a href={`mailto:${profile.email}`}>{profile.email} ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={asset(profile.resume)} download>Download résumé ↓</a></div><form id="contact-form" action="https://formspree.io/f/xovldqgy" method="POST" onSubmit={submit}><div className="form-pair"><label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email address<input type="email" name="email" autoComplete="email" required maxLength={254}/></label></div><label>Subject<input name="subject" required maxLength={150}/></label><label>Message<textarea name="message" rows={5} required minLength={10} maxLength={5000}/></label><div className="honey" aria-hidden="true"><label>Leave this field empty<input name="_gotcha" tabIndex={-1} autoComplete="off"/></label></div><button className="button button-primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message ↗'}</button><p role="status" aria-live="polite">{message}</p></form></div></div></section>;
}

function Footer() { return <footer className="site-footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">KS</span><span>Kumar Shivam</span></a><p>© 2026 Kumar Shivam. Built with care.</p><a href="#home">Back to top ↑</a></div></footer>; }

export default function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main"><Hero/><About/><Skills/><Experience/><Services/><Projects/><Education/><section className="section section-assistant" id="assistant"><div className="container"><SectionHeading number="07" label="AI ASSISTANT" title="Ask about my work." description="Questions are answered using verified portfolio facts."/><p>The recruiter chat is available from the floating button. You can ask about internship work, projects, skills, education and contact details.</p><button type="button" className="button button-quiet" onClick={() => document.querySelector('#chat-open')?.click()}>Open portfolio chat ↗</button></div></section><Contact/></main><Footer/><Chatbot/></>;
}
