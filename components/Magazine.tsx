import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaKaggle, FaLinkedinIn } from "react-icons/fa";
import { projects, type Project } from "../data/projects";

export const resume = "/Mohammed-Tariq-Resume.pdf";
export const email = "mailto:x.mohamedtariq@gmail.com?subject=Portfolio%20Contact";
export const showcase = "https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/";
export const art = (slug: string) => `/editorial/${slug}.svg`;
export const orderedProjects = [...projects].sort((a,b) => {
  const order = ["aquamind-ai", "madinah-crowd-prediction", "yemen-opportunity-navigator", "house-price-prediction-aden", "yemen-opportunities-portal"];
  return order.indexOf(a.slug) - order.indexOf(b.slug);
});
const headlines: Record<string, string> = {
  "aquamind-ai": "Water, understood.",
  "madinah-crowd-prediction": "Reading the rhythm of a crowd.",
  "yemen-opportunity-navigator": "Finding a way through information.",
  "house-price-prediction-aden": "The value of a place.",
  "yemen-opportunities-portal": "Opportunity, within reach.",
};
export function Masthead({inner = false}: {inner?: boolean}) {
  const nav = [{label:"Work",href:"#projects"},{label:"Expertise",href:"#expertise"},{label:"Profile",href:"#about"},{label:"Contact",href:"#contact"}];
  return <header className="mag-header"><div className="mag-shell mag-nav">
    <Link href="/" className="mag-logo" aria-label="Mohammed Tariq, home"><Image src="/mt-icon.svg" alt="MT" width={38} height={38}/><span>MT / PORTFOLIO</span></Link>
    <nav aria-label="Main navigation" className="mag-nav-links">{nav.map(n=><a key={n.href} href={inner?`/${n.href}`:n.href}>{n.label}</a>)}</nav>
    <a className="mag-nav-cv" href={resume} target="_blank" rel="noopener noreferrer">Resume <span aria-hidden="true">↗</span></a>
    <details className="mag-mobile"><summary>Menu <span aria-hidden="true">+</span></summary><nav aria-label="Mobile navigation">{nav.map(n=><a key={n.href} href={inner?`/${n.href}`:n.href}>{n.label}</a>)}<a href={resume} target="_blank" rel="noopener noreferrer">Resume ↗</a></nav></details>
  </div></header>;
}
export function Folio({section,number,right}: {section:string;number:string;right?:string}) {
  return <div className="mag-folio"><span>{number} / {section}</span><span>{right ?? "MOHAMMED TARIQ • PORTFOLIO"}</span></div>;
}
export function Art({slug,alt,priority=false,className=""}: {slug:string;alt:string;priority?:boolean;className?:string}) {
  return <Image src={art(slug)} alt={alt} width={1200} height={900} priority={priority} unoptimized className={className} sizes="(min-width: 1000px) 65vw, 100vw"/>;
}
export function Metrics({project}: {project: Project}) {
  return <dl className="mag-metrics">{project.metrics.map(m=><div key={m.label}><dt>{m.label === "Test Coverage" ? "Test Pass Rate" : m.label}</dt><dd>{m.value}</dd></div>)}</dl>;
}
export function ProjectLinks({project,caseLink=true}: {project:Project;caseLink?:boolean}) {
  const aqua = project.slug === "aquamind-ai";
  return <div className="mag-links">
    {caseLink && <Link className="mag-link mag-link-main" href={`/projects/${project.slug}/`}>Read the story <span aria-hidden="true">→</span></Link>}
    {project.live && <a className="mag-link" href={aqua?"https://aquamindai-agent.onrender.com/":project.live} target="_blank" rel="noopener noreferrer">{aqua?"Try agent":"Live demo"} ↗</a>}
    {aqua && <a className="mag-link" href={showcase} target="_blank" rel="noopener noreferrer">Showcase ↗</a>}
    {project.leaderboard && <a className="mag-link" href={project.leaderboard} target="_blank" rel="noopener noreferrer">Kaggle ↗</a>}
    <a className="mag-link" href={project.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
  </div>;
}
export function ProjectStory({project,index}: {project: Project; index:number}) {
  return <article className={`mag-story mag-story-${index+1}`}>
    <Link href={`/projects/${project.slug}/`} className="mag-story-art" aria-label={`Read ${project.title}`}>
      <Art slug={project.slug} alt={`Conceptual illustration of ${project.title}`}/><span className="mag-art-arrow" aria-hidden="true">↗</span>
    </Link>
    <div className="mag-story-copy"><div className="mag-story-meta"><span>{String(index+1).padStart(2,"0")} / {project.category}</span><span>{project.year}</span></div>
      <h3><Link href={`/projects/${project.slug}/`}>{headlines[project.slug] ?? project.title}</Link></h3><p className="mag-project-name">{project.title}</p><p className="mag-description">{project.summary}</p>
      <Metrics project={project}/><ProjectLinks project={project}/>
    </div>
  </article>;
}
export function Socials() {
  const links=[{name:"LinkedIn",href:"https://www.linkedin.com/in/mohammed-tariq-3a1a0824a/",Icon:FaLinkedinIn},{name:"GitHub",href:"https://github.com/xmohamedtariq",Icon:FaGithub},{name:"Kaggle",href:"https://www.kaggle.com/xmohamedtariq",Icon:FaKaggle}];
  return <div className="mag-socials">{links.map(({name,href,Icon})=><a key={name} href={href} target="_blank" rel="noopener noreferrer"><Icon aria-hidden="true"/><span>{name}</span><span aria-hidden="true">↗</span></a>)}</div>;
}
export function Footer() {
  return <footer className="mag-shell mag-footer"><span>© 2026 Mohammed Tariq</span><span>Independent AI solutions development</span><a href="#top">Back to top ↑</a></footer>;
}
