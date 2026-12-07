import Image from "next/image";
import Link from "next/link";
import { FaAward, FaGithub, FaKaggle, FaLinkedinIn } from "react-icons/fa";
import { projects, type Project } from "../data/projects";

export const resume = "/Mohammed-Tariq-Resume.pdf";
export const email = "mailto:x.mohamedtariq@gmail.com?subject=Portfolio%20Contact";
export const showcase = "https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/";
export const art = (slug: string) => `/architecture/${slug}.webp`;
const order = ["aquamind-ai", "yemen-opportunity-navigator", "madinah-crowd-prediction", "house-price-prediction-aden", "yemen-opportunities-portal"];
export const orderedProjects = [...projects].sort((a,b) => order.indexOf(a.slug)-order.indexOf(b.slug));
const descriptions: Record<string,string> = {
  "aquamind-ai": "Industrial AI for smarter water systems.",
  "yemen-opportunity-navigator": "Connecting opportunities with intelligence.",
  "madinah-crowd-prediction": "Forecasting crowd dynamics with machine learning.",
  "house-price-prediction-aden": "Predictive analytics for the built environment.",
  "yemen-opportunities-portal": "Making opportunities accessible, online and offline.",
};
const nav = [{label:"Projects",href:"#projects"},{label:"Expertise",href:"#expertise"},{label:"About",href:"#about"},{label:"Background",href:"#background"},{label:"Contact",href:"#contact"}];
export function Masthead({inner=false}:{inner?:boolean}) {
  return <header className="arch-header"><div className="arch-nav">
    <Link href="/" className="arch-logo" aria-label="Mohammed Tariq, home"><Image src="/mt-icon.svg" alt="" width={36} height={36}/><span>Mohammed<br/>Tariq</span></Link>
    <nav className="arch-nav-links" aria-label="Main navigation">{nav.map(n=><a key={n.href} href={inner?`/${n.href}`:n.href}>{n.label}</a>)}<a href={resume} className="arch-resume-nav" target="_blank" rel="noopener noreferrer">CV ↗</a></nav>
    <details className="arch-mobile"><summary aria-label="Open navigation"><span/><span/><span/></summary><nav aria-label="Mobile navigation">{nav.map(n=><a key={n.href} href={inner?`/${n.href}`:n.href}>{n.label}</a>)}<a href={resume} target="_blank" rel="noopener noreferrer">View CV ↗</a></nav></details>
  </div></header>;
}
export function Art({slug,alt,priority=false,className=""}:{slug:string;alt:string;priority?:boolean;className?:string}) {
  return <Image src={art(slug)} alt={alt} width={764} height={338} priority={priority} unoptimized className={className} sizes="(min-width: 900px) 55vw, 100vw"/>;
}
export function Folio({section,number,right}:{section:string;number:string;right?:string}) {
  return <div className="mag-folio"><span>{number} / {section}</span><span>{right ?? "MOHAMMED TARIQ / PORTFOLIO"}</span></div>;
}
export function Metrics({project}:{project:Project}) {
  return <dl className="mag-metrics">{project.metrics.map(m=><div key={m.label}><dt>{m.label==="Test Coverage"?"Test Pass Rate":m.label}</dt><dd>{m.value}</dd></div>)}</dl>;
}
export function ProjectLinks({project,caseLink=true}:{project:Project;caseLink?:boolean}) {
  const aqua=project.slug==="aquamind-ai";
  return <div className="mag-links">
    {caseLink&&<Link className="arch-button" href={`/projects/${project.slug}/`}>Case study <span aria-hidden="true">→</span></Link>}
    {project.live&&<a className="arch-text-link" href={aqua?"https://aquamindai-agent.onrender.com/":project.live} target="_blank" rel="noopener noreferrer">{aqua?"Try agent":"Live demo"} ↗</a>}
    {aqua&&<a className="arch-text-link" href={showcase} target="_blank" rel="noopener noreferrer">Showcase ↗</a>}
    {project.leaderboard&&<a className="arch-text-link" href={project.leaderboard} target="_blank" rel="noopener noreferrer">Kaggle ↗</a>}
    <a className="arch-text-link" href={project.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
  </div>;
}
export function ProjectStory({project,index}:{project:Project;index:number}) {
  const metric=project.metrics[0];
  return <article className="arch-project">
    <Link href={`/projects/${project.slug}/`} className="arch-project-link" aria-label={`View ${project.title} case study`}>
      <Art slug={project.slug} alt={`Conceptual cinematic artwork for ${project.title}`} priority={index===0}/>
      <div className="arch-project-info"><div className="arch-project-meta"><span>{String(index+1).padStart(2,"0")} / {project.year}</span><span>{project.category}</span></div><h3>{project.title}</h3><p>{descriptions[project.slug]??project.summary}</p><div className="arch-project-end"><span>{metric?.value} <small>{metric?.label}</small></span><span className="arch-arrow" aria-hidden="true">↗</span></div></div>
    </Link>
  </article>;
}
export function Socials(){
  const links=[{name:"LinkedIn",href:"https://www.linkedin.com/in/mohammed-tariq-3a1a0824a/",Icon:FaLinkedinIn},{name:"GitHub",href:"https://github.com/xmohamedtariq",Icon:FaGithub},{name:"Kaggle",href:"https://www.kaggle.com/xmohamedtariq",Icon:FaKaggle},{name:"Credly",href:"https://www.credly.com/users/mohammed-tariq.76ea3b55",Icon:FaAward}];
  return <div className="arch-socials">{links.map(({name,href,Icon})=><a key={name} href={href} target="_blank" rel="noopener noreferrer"><Icon aria-hidden="true"/><span>{name}</span><span aria-hidden="true">↗</span></a>)}</div>;
}
export function Footer(){return <footer className="arch-footer"><Link href="/" className="arch-logo"><Image src="/mt-icon.svg" alt="" width={28} height={28}/><span>Mohammed<br/>Tariq</span></Link><span>Innovation. Intelligence. Impact.</span><span>© 2026 Mohammed Tariq</span><a href="#top">Top ↑</a></footer>;}
