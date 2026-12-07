import Image from "next/image";
import type { ReactNode } from "react";
import { Art, email, Footer, Masthead, orderedProjects, ProjectStory, resume, Socials } from "../components/Magazine";

const expertise=[
 ["AI Agents","Tool use, persistent memory, MCP and controlled execution."],
 ["RAG Systems","Multilingual retrieval, reranking, citations and evaluation."],
 ["Intelligent Automation","Connected AI workflows, tools and APIs."],
 ["Machine Learning","Forecasting, regression and predictive modeling."],
 ["Data Analytics","Exploration, visualization and evidence-based insights."],
 ["AI Applications","System design, implementation, testing and deployment."],
];
const certificates=["Develop Generative AI Applications: Get Started — IBM (Coursera), Dec 2026","Google Advanced Data Analytics Professional","IBM AI Fundamentals","Cisco Introduction to Modern AI","Elements of AI (2 ECTS)","Claude 101","Gemini Certified Educator & Student"];
function SkillIcon({index}:{index:number}){
 const icons:ReactNode[]=[
  <><path d="M16 3 28 10v12L16 29 4 22V10Z"/><circle cx="16" cy="16" r="5"/><path d="M16 3v8m12-1-8 4M4 10l8 4m4 7v8"/></>,
  <><path d="M5 10 16 4l11 6-11 6Z M5 16l11 6 11-6 M5 22l11 6 11-6"/><path d="m24 6 4 4-4 4"/></>,
  <><rect x="3" y="5" width="10" height="9" rx="2"/><rect x="19" y="18" width="10" height="9" rx="2"/><path d="M13 9h11v5m-5 9H8v-5m12-6 4 4 4-4M4 20l4-4 4 4"/></>,
  <><path d="M5 5v22h23M8 21l6-7 6 3 7-10"/><circle cx="14" cy="14" r="2"/><circle cx="20" cy="17" r="2"/><circle cx="27" cy="7" r="2"/></>,
  <><path d="M4 28h24M7 28V15h5v13m3 0V5h5v23m3 0V10h5v18"/></>,
  <><rect x="3" y="5" width="26" height="21" rx="2"/><path d="M3 11h26m-16 4-4 4 4 4m6-8 4 4-4 4m-2-9-2 11"/><circle cx="7" cy="8" r=".7"/><circle cx="10" cy="8" r=".7"/></>,
 ];
 return <svg viewBox="0 0 32 32" width="33" height="33" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[index]}</svg>;
}
function SectionIntro({number,title,children}:{number:string;title:string;children:ReactNode}){
 return <div className="arch-section-intro"><span className="arch-index">{number}.</span><h2>{title}</h2>{children}</div>;
}
export default function Home(){
 return <main id="top" className="arch-site"><a href="#home" className="arch-skip">Skip to content</a><Masthead/>
 <section id="home" className="arch-hero" aria-labelledby="hero-title">
   <div className="arch-hero-image" aria-hidden="true"><Art slug="ai-luxury-wave" alt="" priority/></div>
   <div className="arch-hero-copy"><h1 id="hero-title">MOHAMMED<br/>TARIQ</h1><p className="arch-kicker">AI SOLUTIONS DEVELOPER</p><p className="arch-tagline">Intelligence, engineered.</p><p className="arch-hero-desc">I design and build AI solutions that turn complex data into real-world impact across people, business, and society.</p><div className="arch-hero-actions"><a href="#projects" className="arch-button">Explore my work <span aria-hidden="true">→</span></a><a href={resume} download className="arch-text-link">Download CV ↓</a></div></div>
   <nav className="arch-hero-index" aria-label="Section index">{[["01","projects"],["02","expertise"],["03","about"],["04","contact"],["05","background"]].map(([n,s])=><a key={s} href={`#${s}`} aria-label={s}>{n}</a>)}</nav>
 </section>
 <section id="projects" className="arch-work" aria-label="Selected work">
   <SectionIntro number="01" title="SELECTED WORK"><p>A showcase of applied AI solutions, data and digital products.</p><a className="arch-text-link" href="#all-work">View all projects <span aria-hidden="true">→</span></a><p className="arch-swipe-hint">Swipe to explore all five projects.</p></SectionIntro>
   <div id="all-work" className="arch-project-grid" role="region" tabIndex={0} aria-label="All five project case studies">{orderedProjects.map((project,index)=><ProjectStory key={project.slug} project={project} index={index}/>)}</div>
 </section>
 <section id="expertise" className="arch-expertise" aria-label="Expertise"><SectionIntro number="02" title="EXPERTISE"><p>Core technologies and specialized skills.</p></SectionIntro><div className="arch-skill-grid">{expertise.map(([name,description],i)=><article key={name}><SkillIcon index={i}/><h3>{name}</h3><p>{description}</p></article>)}</div></section>
 <div className="arch-info-grid">
   <figure className="arch-profile-image"><Image src="/architecture/mohammed-tariq-portrait.webp" alt="Portrait of Mohammed Tariq" width={1080} height={1080} unoptimized sizes="(max-width: 760px) 100vw, 24vw"/></figure>
   <section id="about" className="arch-about"><span className="arch-index">03.</span><h2>ABOUT</h2><p>I&apos;m Mohammed Tariq, an AI Solutions Developer focused on turning complex problems into intelligent and practical systems.</p><p>I combine agentic AI, retrieval, automation and data analytics with careful evaluation, reliability and thoughtful product design.</p><a href="#background" className="arch-text-link">Learn more →</a></section>
   <section id="contact" className="arch-contact"><span className="arch-index">04.</span><h2>CONTACT</h2><p>Let&apos;s build something meaningful.</p><a href={email} className="arch-button">Get in touch <span aria-hidden="true">→</span></a><a href={resume} target="_blank" rel="noopener noreferrer" className="arch-text-link">View resume ↗</a></section>
   <div className="arch-connect"><a href={email} className="arch-mail"><span aria-hidden="true">✉</span><span>x.mohamedtariq@gmail.com</span></a><p><span aria-hidden="true">⌖</span> Aden, Yemen</p><Socials/></div>
 </div>
 <section id="background" className="arch-background" aria-label="Education and certifications"><SectionIntro number="05" title="BACKGROUND"><p>Education, experience and continuous learning.</p><a href={resume} download className="arch-text-link">Download CV ↓</a></SectionIntro><div className="arch-education"><p className="arch-kicker">EDUCATION</p><h3>B.Sc. in Mechatronics Engineering</h3><p>University of Science and Technology · Aden · 2026</p><p className="arch-kicker arch-spacing">EXPERIENCE</p><h3>AI Model Evaluation &amp; Training</h3><p>Project-based LLM evaluation, prompt engineering and technical verification.</p></div><div className="arch-certificates"><p className="arch-kicker">SELECTED CERTIFICATIONS</p><ul>{certificates.map(c=><li key={c}>{c}</li>)}</ul></div></section>
 <Footer/></main>;
}
