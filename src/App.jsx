import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, ArrowUp, ArrowUpRight, BriefcaseBusiness,
  Brain, Code2, Database, Download, GitFork, GraduationCap, LayoutGrid,
  Mail, MapPin, Menu, Server, Wrench, X, Check
} from 'lucide-react';
import { profile, skills, recognition, education, experience, services, asset, projects } from './data/portfolio.js';
import Chatbot from './components/Chatbot.jsx';
import SelectedProjects from './components/SelectedProjects.jsx';
import AIWorkspace from './components/AIWorkspace.jsx';

const navigation = [
  ['About', 'about'], ['Skills', 'skills'], ['Experience', 'experience'],
  ['Services', 'services'], ['Projects', 'projects'], ['Education', 'education'],
  ['Certificates', 'achievements'], ['AI tools', 'assistant'], ['Contact', 'contact']
];
const desktopNav = new Set(['about','skills','experience','projects','assistant','contact']);
const skillIcons = [LayoutGrid, Server, Code2, Database, Brain, Wrench];
const serviceIcons = [LayoutGrid, Server, Brain];

function SectionHeading({ label, title, description }) {
  return <div className="section-heading"><div><p className="section-kicker">{label}</p><h2>{title}<span className="heading-dot">.</span></h2></div>{description && <p>{description}</p>}</div>;
}

function Tags({ items }) {
  return <div className="tag-list">{items.map(item => <span key={item}>{item}</span>)}</div>;
}

function Brand({onClick}) {
  return <a className="brand" href="#home" aria-label="Kumar Shivam, home" onClick={onClick}>
    <span className="brand-mark">KS<span>.</span></span><span>Kumar Shivam<small>Software developer</small></span>
  </a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape') setOpen(false); };
    const sections = [...document.querySelectorAll('main > section[id]')];
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      if (visible.length) setActive(visible[0].target.id);
    }, { rootMargin: '-15% 0px -65% 0px' });
    sections.forEach(section => observer.observe(section));
    document.addEventListener('keydown', onKey);
    return () => { observer.disconnect(); document.removeEventListener('keydown', onKey); };
  }, []);
  return <header className="site-header">
    <div className="container nav-wrap">
      <Brand onClick={()=>setOpen(false)}/>
      <button className="menu-toggle" type="button" aria-controls="site-nav" aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(value => !value)}>{open ? <X size={22}/> : <Menu size={22}/>}</button>
      <nav className={`site-nav${open ? ' open' : ''}`} id="site-nav" aria-label="Main navigation">
        {navigation.map(([label,id]) => <a key={id} href={`#${id}`} className={`${desktopNav.has(id) ? '' : 'nav-extra '}${active===id ? 'nav-active' : ''}`} aria-current={active===id?'location':undefined} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-resume" href={asset(profile.resume)} download>Résumé <Download size={16}/></a>
      </nav>
    </div>
  </header>;
}

function Hero() {
  const reduced = useReducedMotion();
  const displayedProjects = projects.filter(project => project.verification !== 'unverified').length;
  return <section className="hero" id="home" aria-labelledby="hero-title">
    <div className="container">
      <div className="hero-grid">
        <motion.div className="hero-copy" initial={reduced ? false : { opacity:0,y:18 }} animate={{opacity:1,y:0}} transition={{duration:.55}}>
          <p className="eyebrow"><span className="status-dot"/> Open to software development roles</p>
          <p className="hero-intro">Hello, I’m</p>
          <h1 id="hero-title">Kumar <span>Shivam<span className="heading-dot">.</span></span></h1>
          <p className="hero-role">{profile.designation} <span aria-hidden="true">/</span> AI/ML Enthusiast</p>
          <p className="hero-lede">{profile.introduction}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={19}/></a>
            <a className="button button-quiet" href={asset(profile.resume)} download>Download résumé <Download size={18}/></a>
          </div>
          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noreferrer"><GitFork size={16}/> GitHub <ArrowUpRight size={13}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={16}/> LinkedIn <ArrowUpRight size={13}/></a>
            <a href="#contact"><Mail size={16}/> Contact <ArrowUpRight size={13}/></a>
          </div>
        </motion.div>
        <div className="hero-visual">
          <div className="portrait-shell">
            <div className="portrait-frame"><img src={asset(profile.portrait)} alt="Portrait of Kumar Shivam" fetchPriority="high"/></div>
            <div className="portrait-caption"><div><strong>Kumar Shivam</strong><span>Full Stack Developer</span></div><span className="portrait-location"><MapPin size={15}/> India</span></div>
          </div>
          <div className="hero-orbit" aria-hidden="true"/>
          <div className="visual-note"><Code2 size={25}/><div><strong>Full stack development</strong><span>React · FastAPI · PostgreSQL</span></div></div>
        </div>
      </div>
      <div className="hero-evidence">
        <a href="#experience"><span className="evidence-icon"><BriefcaseBusiness size={21}/></span><div><strong>Technology internship</strong><span>Indev Consultancy Pvt. Ltd.</span></div><ArrowUpRight size={16}/></a>
        <a href="#projects"><span className="evidence-icon"><Code2 size={21}/></span><div><strong>{displayedProjects} selected projects</strong><span>Healthcare, web and data</span></div><ArrowUpRight size={16}/></a>
        <a href="#education"><span className="evidence-icon"><GraduationCap size={23}/></span><div><strong>B.Tech in CSE</strong><span>ITS Engineering College</span></div><ArrowUpRight size={16}/></a>
      </div>
    </div>
  </section>;
}

function About() {
  return <section className="section section-about" id="about">
    <div className="container about-grid">
      <div className="about-content">
        <p className="section-kicker">ABOUT ME</p>
        <h2>Building software for<br className="desktop-break"/> real workflows<span className="heading-dot">.</span></h2>
        {profile.about.map(text => <p key={text}>{text}</p>)}
        <a className="text-link" href="#experience">Explore my experience <ArrowRight size={17}/></a>
      </div>
      <aside className="about-panel" aria-label="Professional focus">
        <div className="about-panel-intro"><span className="skill-icon"><Code2 size={24}/></span><div><h3>What I focus on</h3><p>From frontend to backend.</p></div></div>
        <div className="about-focus"><span><LayoutGrid size={19}/></span><div><strong>Full stack engineering</strong><p>Responsive interfaces, APIs and databases.</p></div></div>
        <div className="about-focus"><span><Server size={19}/></span><div><strong>Healthcare workflows</strong><p>Technology internship at Indev Consultancy.</p></div></div>
        <div className="about-focus"><span><Brain size={19}/></span><div><strong>AI and machine learning</strong><p>Career recommendations and data analysis.</p></div></div>
      </aside>
    </div>
  </section>;
}

function Skills() {
  return <section className="section section-skills" id="skills">
    <div className="container">
      <SectionHeading label="TECHNICAL TOOLKIT" title="Skills & technologies" description="The technologies documented in my internship, projects and professional profile."/>
      <div className="skill-grid">{skills.map((group,index) => {
        const Icon=skillIcons[index] || Code2;
        return <article className="skill-group" key={group.name}>
          <div className="skill-group-head"><span className="skill-icon"><Icon size={23}/></span><div><h3>{group.name}</h3><p>{group.description}</p></div></div>
          <Tags items={group.items}/>
        </article>;
      })}</div>
    </div>
  </section>;
}

function Experience() {
  const [recent, earlier] = experience;
  return <section className="section section-experience" id="experience">
    <div className="container">
      <SectionHeading label="PROFESSIONAL EXPERIENCE" title="Internship & experience" description="Hands-on work with healthcare surveillance applications, web development and technical workflows."/>
      <div className="experience-timeline">
        <div className="experience-entry">
          <div className="timeline-marker"><span className="timeline-dot"/><span>{recent.period}</span><small>{recent.location}</small></div>
          <article className="experience-card">
            <div className="experience-top"><span className="experience-logo"><BriefcaseBusiness size={26}/></span><div><p className="role-label">Technology internship</p><h3>{recent.title}</h3><p className="company">{recent.company}</p></div></div>
            <p className="experience-summary">{recent.summary}</p>
            <div className="experience-bottom">
              <div><h4>Documented contributions</h4><ul className="check-list">{recent.responsibilities.map(item => <li key={item}><Check size={17}/><span>{item}</span></li>)}</ul></div>
              <div><h4>Shared technology stack</h4><Tags items={recent.technologyStack}/><p className="small-note">{recent.note}</p></div>
            </div>
            <a className="text-link" href="#projects">View the two healthcare applications <ArrowRight size={17}/></a>
          </article>
        </div>
        <div className="experience-entry">
          <div className="timeline-marker"><span className="timeline-dot timeline-dot--muted"/><span>{earlier.period}</span></div>
          <article className="experience-secondary"><span className="experience-logo"><Wrench size={22}/></span><div><h3>{earlier.title}</h3><p>{earlier.company}</p></div></article>
        </div>
      </div>
    </div>
  </section>;
}

function Services() {
  return <section className="section section-services" id="services">
    <div className="container">
      <SectionHeading label="WHAT I CAN CONTRIBUTE" title="Services" description="Areas in which I can contribute, grounded in my documented internship and portfolio projects."/>
      <div className="services-grid">{services.map(([id,title,description],index) => {
        const Icon=serviceIcons[index];
        return <article key={id}><span className="skill-icon"><Icon size={24}/></span><h3>{title}</h3><p>{description}</p><a href="#projects" className="text-link">Explore related work <ArrowRight size={15}/></a></article>;
      })}</div>
    </div>
  </section>;
}

function Education() {
  return <section className="section section-education" id="education">
    <div className="container">
      <SectionHeading label="EDUCATION" title="Academic foundation" description="My academic background spans computer science and mechanical engineering."/>
      <div className="education-grid">{education.map(item =>
        <article className="education-item" key={item.degree}>
          <div className="education-top"><span className="skill-icon"><GraduationCap size={26}/></span><span className="education-period">{item.period}</span></div>
          <h3>{item.degree}</h3><p>{item.institution}</p>
          <div className="education-score"><span>CGPA</span><strong>{item.cgpa}</strong></div>
        </article>
      )}</div>
    </div>
  </section>;
}

function Recognition() {
  return <section className="section section-recognition" id="achievements">
    <div className="container">
      <SectionHeading label="CERTIFICATIONS & ACHIEVEMENTS" title="Learning & recognition" description="Open the original certificates and achievement records from my portfolio."/>
      <div className="recognition-grid">{recognition.map(item =>
        <a className="recognition-card" key={item.title} href={asset(item.file)} target="_blank" rel="noreferrer">
          <div className="recognition-preview"><img src={asset(item.file)} alt="" loading="lazy" decoding="async"/></div>
          <div className="recognition-info"><span>{item.year}</span><strong>{item.title}</strong><ArrowUpRight size={18}/></div>
        </a>
      )}</div>
    </div>
  </section>;
}

function Contact() {
  const [state,setState] = useState('idle');
  const [message,setMessage] = useState('');
  async function submit(event) {
    event.preventDefault();
    const form=event.currentTarget;
    if(!form.reportValidity()) return;
    const data=new FormData(form);
    if(data.get('_gotcha')) return;
    setState('sending');setMessage('Sending your message…');
    try {
      const response=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'}});
      if(!response.ok) throw new Error('Send failed');
      form.reset();setMessage('Message sent. Thank you for getting in touch.');setState('sent');
    } catch {
      setMessage('The form could not send your message. Please email me directly.');setState('error');
    }
  }
  return <section className="section section-contact" id="contact">
    <div className="container contact-grid">
      <div className="contact-info">
        <p className="section-kicker">GET IN TOUCH</p>
        <h2>Let’s build<br/> something useful<span className="heading-dot">.</span></h2>
        <p>Open to software development opportunities, collaborations and a conversation about my work.</p>
        <a className="contact-email" href={`mailto:${profile.email}`}><Mail size={21}/><span>{profile.email}</span><ArrowUpRight size={17}/></a>
        <div className="contact-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={18}/> LinkedIn <ArrowUpRight size={15}/></a><a href={profile.github} target="_blank" rel="noreferrer"><GitFork size={18}/> GitHub <ArrowUpRight size={15}/></a><a href={asset(profile.resume)} download><Download size={18}/> Résumé</a></div>
      </div>
      <form id="contact-form" action="https://formspree.io/f/xovldqgy" method="POST" onSubmit={submit}>
        <div><h3>Send a message</h3><p>Tell me a little about what you’re working on.</p></div>
        <div className="form-pair"><label>Your name<input name="name" placeholder="Full name" autoComplete="name" required maxLength={100}/></label><label>Email address<input type="email" name="email" placeholder="you@example.com" autoComplete="email" required maxLength={254}/></label></div>
        <label>Subject<input name="subject" required maxLength={150} placeholder="Project or opportunity"/></label>
        <label>Message<textarea name="message" rows={5} required minLength={10} maxLength={5000} placeholder="Tell me what you have in mind…"/></label>
        <div className="honey" aria-hidden="true"><label>Leave this field empty<input name="_gotcha" tabIndex={-1} autoComplete="off"/></label></div>
        <button className="button button-primary" type="submit" disabled={state==='sending'}>{state==='sending'?'Sending…':'Send message'} <ArrowUpRight size={18}/></button>
        <p role="status" aria-live="polite">{message}</p>
      </form>
    </div>
  </section>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="container">
      <div className="footer-main"><Brand/><nav aria-label="Footer navigation">{navigation.map(([label,id])=><a key={id} href={`#${id}`}>{label}</a>)}</nav><a className="back-top" href="#home" aria-label="Back to top"><ArrowUp size={19}/></a></div>
      <div className="footer-bottom"><p>© 2026 Kumar Shivam</p><p>Full Stack Developer · AI/ML Enthusiast</p></div>
    </div>
  </footer>;
}

export default function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main"><Hero/><About/><Skills/><Experience/><Services/><SelectedProjects/><Education/><Recognition/><AIWorkspace/><Contact/></main><Footer/><Chatbot/></>;
}
