import { useEffect, useRef, useState } from 'react';
import {
  Activity, ArrowRight, ArrowUpRight, BookOpen, Brain, Code2, ExternalLink,
  FolderOpen, GitFork, LockKeyhole, Search, ShieldCheck, Waves, X
} from 'lucide-react';
import { asset, experience, profile, projects as allProjects } from '../data/portfolio.js';

const projects = allProjects.filter(project => project.verification !== 'unverified');
const internshipIds = new Set(['nrvsis', 'vbd']);
const internship = experience[0];
const filters = [
  ['All projects', 'all'], ['Internship', 'internship'], ['Full stack', 'fullstack'],
  ['Frontend', 'frontend'], ['Backend', 'backend'], ['AI / ML', 'ai'], ['Data analytics', 'data']
];
const artworks = {
  nrvsis: { Icon: Activity, label: 'Respiratory virus surveillance', theme: 'respiratory' },
  vbd: { Icon: ShieldCheck, label: 'Vector-borne & zoonotic surveillance', theme: 'zoonotic' },
  career: { Icon: Brain, label: 'Career recommendations', theme: 'career' },
  ev: { Icon: Waves, label: 'Electric vehicle data', theme: 'ev' },
  library: { Icon: BookOpen, label: 'Library management', theme: 'library' }
};

function matchesCategory(project, category) {
  if (category === 'all') return true;
  if (category === 'internship') return internshipIds.has(project.id);
  return project.category.includes(category);
}

function matchesSearch(project, query) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const text = [project.title, project.type, project.description, ...(project.tags || []), ...project.technologyStack].join(' ').toLowerCase();
  return terms.every(term => text.includes(term));
}

function TechTags({ items, label }) {
  if (!items.length) return null;
  return <div className="work-tags" aria-label={label}>{items.map(item => <span key={item}>{item}</span>)}</div>;
}

function ProjectArtwork({ project, featured }) {
  const art = artworks[project.id] || { Icon: Code2, label: project.short || project.title, theme: 'default' };
  const Icon = art.Icon;
  return <div className={`work-art work-art--${art.theme}${project.image ? ' work-art--image' : ''}${featured ? ' work-art--featured' : ''}`}>
    {project.image ? (
      <div className="work-image-frame">
        <img src={asset(project.image)} alt={`${project.title} project preview`} loading="lazy" decoding="async"/>
      </div>
    ) : (
      <div className="work-art-content" aria-hidden="true">
        <div className="work-art-orbit work-art-orbit--outer"/>
        <div className="work-art-orbit work-art-orbit--inner"/>
        <div className="work-art-icon"><Icon size={featured ? 44 : 31} strokeWidth={1.65}/></div>
        <div className="work-art-name">
          {featured && <strong>{project.id === 'nrvsis' ? 'NRVSIS' : 'VBD & Zoonotic'}</strong>}
          <span>{art.label}</span>
        </div>
      </div>
    )}
    {featured && <span className="work-art-badge"><LockKeyhole size={12}/> Restricted application</span>}
  </div>;
}

function ProjectLinks({ project, featured, onDetails }) {
  return <div className="work-actions">
    {onDetails && <button className="work-details" type="button" onClick={() => onDetails(project)} aria-label={`View details for ${project.title}`}>
      View details <ArrowRight size={16} aria-hidden="true"/>
    </button>}
    {project.liveUrl && <a className="work-external" href={project.liveUrl} target="_blank" rel="noreferrer">
      {featured ? <LockKeyhole size={14} aria-hidden="true"/> : <ExternalLink size={14} aria-hidden="true"/>}
      {featured ? 'Project login' : project.demoLabel || 'Live demo'}
      <ArrowUpRight size={14} aria-hidden="true"/>
    </a>}
    {project.githubUrl && <a className="work-external" href={project.githubUrl} target="_blank" rel="noreferrer">
      <GitFork size={15} aria-hidden="true"/> GitHub <ArrowUpRight size={14} aria-hidden="true"/>
    </a>}
  </div>;
}

function ProjectCard({ project, onDetails }) {
  const featured = internshipIds.has(project.id);
  return <article className={`work-card${featured ? ' work-card--featured' : ''}`}>
    <ProjectArtwork project={project} featured={featured}/>
    <div className="work-card-body">
      <p className="work-category">{featured ? 'Indev Consultancy · Healthcare' : project.type}</p>
      <h3>{project.title}</h3>
      <p className="work-description">{project.description}</p>
      <TechTags items={featured ? project.tags : project.technologyStack} label={featured ? 'Project topics' : 'Technologies'}/>
      {project.verification === 'partial' && <p className="work-qualification">Implementation details pending verification</p>}
      {featured && <p className="work-qualification"><LockKeyhole size={13} aria-hidden="true"/> Employer source code is private</p>}
      <ProjectLinks project={project} featured={featured} onDetails={onDetails}/>
    </div>
  </article>;
}

function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  const featured = internshipIds.has(project.id);
  useEffect(() => {
    if (dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  return <dialog ref={dialogRef} className="work-dialog" aria-labelledby="work-dialog-title" onClose={onClose}
    onClick={event => { if (event.target === dialogRef.current) dialogRef.current.close(); }}>
    <div className="work-dialog-content">
      <button className="work-dialog-close" type="button" onClick={() => dialogRef.current.close()} autoFocus aria-label="Close project details"><X size={22}/></button>
      <ProjectArtwork project={project} featured={featured}/>
      <div className="work-dialog-body">
        <p className="work-category">{project.type}</p>
        <h2 id="work-dialog-title">{project.title}</h2>
        <p>{project.description}</p>
        {project.verification === 'partial' ? (
          <p className="work-dialog-note">The original portfolio asset and repository are available. Project implementation and technology details are pending verification.</p>
        ) : (
          <>
            <h3>Project context</h3><p>{project.problem}</p>
            <h3>{featured ? 'Documented internship contribution' : 'Implementation approach'}</h3><p>{project.solution}</p>
            {!!project.features.length && <><h3>Key features</h3><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></>}
          </>
        )}
        {featured ? <><h3>Technologies across the internship</h3><TechTags items={internship.technologyStack} label="Shared internship technology stack"/><p className="work-dialog-note">{internship.note}</p></> :
          !!project.technologyStack.length && <><h3>Technology stack</h3><TechTags items={project.technologyStack} label="Technology stack"/></>}
        {project.note && <p className="work-dialog-note">{project.note}</p>}
        <ProjectLinks project={project} featured={featured}/>
      </div>
    </div>
  </dialog>;
}

export default function SelectedProjects() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const searched = projects.filter(project => matchesSearch(project, query));
  const shown = searched.filter(project => matchesCategory(project, category));
  const featured = shown.filter(project => internshipIds.has(project.id));
  const other = shown.filter(project => !internshipIds.has(project.id));

  return <section className="section section-projects" id="projects" aria-labelledby="selected-projects-heading">
    <div className="container">
      <div className="work-heading">
        <div>
          <p className="section-kicker">SELECTED WORK</p>
          <h2 id="selected-projects-heading">Selected projects<span>.</span></h2>
          <p>Healthcare surveillance applications, full-stack products and data-driven projects.</p>
        </div>
        <a className="work-github-link" href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer"><GitFork size={19}/> Explore GitHub <ArrowUpRight size={16}/></a>
      </div>
      <div className="work-toolbar">
        <div className="work-filters" role="group" aria-label="Filter projects">
          {filters.map(([label, value]) => <button type="button" key={value} aria-pressed={category === value} onClick={() => setCategory(value)}>
            {label}<span>{searched.filter(project => matchesCategory(project, value)).length}</span>
          </button>)}
        </div>
        <label className="work-search"><Search size={19} aria-hidden="true"/><span className="sr-only">Search projects</span><input type="search" placeholder="Search projects" value={query} maxLength={120} onChange={event => setQuery(event.target.value)}/></label>
      </div>
      <p className="work-result-count" role="status">{shown.length} of {projects.length} projects</p>
      {!!featured.length && <div className="work-group">
        <div className="work-group-heading">
          <div><h3>Professional internship projects</h3><p>{internship.company} <span>·</span> {internship.period}</p></div>
        </div>
        <div className="work-featured-grid">
          {featured.map(project => <ProjectCard key={project.id} project={project} onDetails={setSelected}/>)}
        </div>
        <div className="work-shared-stack">
          <div><strong>Documented internship stack</strong><p>Across both separate surveillance applications.</p></div>
          <TechTags items={internship.technologyStack} label="Shared internship technologies"/>
          <a href="#experience">Experience details <ArrowRight size={15}/></a>
        </div>
      </div>}
      {!!other.length && <div className="work-group work-group--other">
        <div className="work-group-heading"><div><h3>Personal & academic projects</h3><p>Web applications, frontend tools, machine learning and data analysis.</p></div></div>
        <div className="work-grid">
          {other.map(project => <ProjectCard key={project.id} project={project} onDetails={setSelected}/>)}
        </div>
      </div>}
      {!shown.length && <div className="work-empty"><FolderOpen size={36} aria-hidden="true"/><h3>No matching projects</h3><p>Try a different keyword or category.</p><button className="button button-primary" type="button" onClick={() => { setCategory('all'); setQuery(''); }}>Show all projects</button></div>}
    </div>
    {selected && <ProjectDialog key={selected.id} project={selected} onClose={() => setSelected(null)}/>}
  </section>;
}

