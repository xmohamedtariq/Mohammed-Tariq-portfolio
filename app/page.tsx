import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Art, email, Footer, orderedProjects, ProjectLinks, resume, Socials } from "../components/Magazine";
import { EditionMotion } from "../components/EditionMotion";
import { MindScene } from "../components/MindScene";

const chapters = [
  ["02", "The Mind", "expertise"],
  ["03", "Work", "projects"],
  ["04", "About", "about"],
  ["05", "Background", "background"],
  ["06", "Contact", "contact"],
] as const;
const certificates = [
  "Develop Generative AI Applications: Get Started — IBM (Coursera), Dec 2026",
  "Google Advanced Data Analytics Professional",
  "IBM AI Fundamentals",
  "Cisco Introduction to Modern AI",
  "Elements of AI (2 ECTS)",
  "Claude 101",
  "Gemini Certified Educator & Student",
];

function EditionNav() {
  return <header className="ed-header">
    <div className="ed-header-inner">
      <Link href="/" className="ed-logo" aria-label="Mohammed Tariq, home"><Image src="/mt-icon.svg" alt="" width={42} height={42}/><span>MOHAMMED<br/>TARIQ</span></Link>
      <nav className="ed-nav" aria-label="Main navigation">{chapters.map(([n,label,id])=><a key={id} href={`#${id}`}><small>{n}</small>{label}</a>)}</nav>
      <a className="ed-cv" href={resume} download>CV <span aria-hidden="true">↗</span></a>
      <details className="ed-menu"><summary aria-label="Toggle navigation"><span/><span/></summary><nav aria-label="Mobile navigation">{chapters.map(([n,label,id])=><a key={id} href={`#${id}`}><small>{n}</small>{label}<span aria-hidden="true">↗</span></a>)}<a href={resume} download>Download CV <span aria-hidden="true">↓</span></a></nav></details>
    </div>
    <div className="ed-progress" aria-hidden="true"/>
  </header>;
}
function Chapter({n, label, aside}: {n:string; label:string; aside?:string}) {
  return <div className="ed-folio"><span><i/>{n} / {label}</span><span>{aside ?? "MOHAMMED TARIQ — PORTFOLIO"}</span></div>;
}
function Portrait({file, alt, priority=false, className=""}: {file:string;alt:string;priority?:boolean;className?:string}) {
  return <Image src={`/editorial/${file}.webp`} width={810} height={1080} alt={alt} priority={priority} unoptimized sizes="(max-width: 760px) 92vw, (max-width: 1100px) 50vw, 540px" className={className}/>;
}
function SectionHeading({id, children, description}: {id:string;children:ReactNode;description?:string}) {
  return <div className="ed-section-heading" data-ed-reveal><h2 id={id}>{children}</h2>{description&&<p>{description}</p>}</div>;
}

export default function Home() {
  return <div id="top" className="arch-site edition">
    <a href="#main-content" className="arch-skip">Skip to content</a>
    <EditionNav/>
    <main id="main-content">
      <section id="home" className="ed-cover ed-shell" aria-labelledby="cover-title" data-ed-depth>
        <Chapter n="01" label="THE COVER" aside="ADEN, YEMEN / 2026"/>
        <div className="ed-cover-grid">
          <div className="ed-cover-copy">
            <p className="ed-overline">AI SOLUTIONS DEVELOPER <span> / </span> INDEPENDENT PORTFOLIO</p>
            <h1 id="cover-title">MOHAMMED<span>TARIQ<span className="ed-period">.</span></span></h1>
            <div className="ed-cover-line"/>
            <p className="ed-cover-headline">Intelligence,<br/><em>engineered.</em></p>
            <p className="ed-intro">I design and build intelligent agents, retrieval systems and AI-driven applications that turn complex challenges into practical solutions.</p>
            <div className="ed-actions"><a className="ed-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a><a className="ed-underlink" href={resume} download>Download CV <span aria-hidden="true">↓</span></a></div>
          </div>
          <figure className="ed-cover-figure">
            <div className="ed-cover-frame">
              <div className="ed-portrait-layer"><Portrait file="cover" alt="Mohammed Tariq in a black jacket and glasses, seated in a studio" priority/></div>
              <span className="ed-frame-corner ed-frame-corner-tl" aria-hidden="true"/><span className="ed-frame-corner ed-frame-corner-br" aria-hidden="true"/>
              <span className="ed-image-label">MT / 01</span>
            </div>
            <figcaption><span>FIG. 01 / THE DEVELOPER</span><span>PORTRAIT SERIES</span></figcaption>
          </figure>
          <div className="ed-cover-orbit" aria-hidden="true"><i/><i/><i/><b/></div>
        </div>
        <div className="ed-cover-bottom"><span>INTELLIGENCE <i/> CREATIVITY <i/> ENGINEERING</span><a href="#expertise" className="ed-scroll">DISCOVER THE NEXT CHAPTER <span aria-hidden="true">↓</span></a></div>
      </section>

      <section id="expertise" className="ed-chapter ed-shell" aria-labelledby="mind-title">
        <Chapter n="02" label="THE MIND" aside="SYSTEMS / SIX DISCIPLINES"/>
        <SectionHeading id="mind-title" description="Six interconnected disciplines. One approach: build useful, reliable systems around real problems.">The architecture<br/>of <em>intelligence.</em></SectionHeading>
        <MindScene/>
      </section>

      <section id="projects" className="ed-chapter ed-shell" aria-labelledby="work-title">
        <Chapter n="03" label="SELECTED WORK" aside="FIVE CASE STUDIES / 2025–2026"/>
        <SectionHeading id="work-title" description="A collection of applied AI, predictive analytics and digital products. Explore the implementation, evidence and technical decisions behind each project.">Work with<br/><em>purpose.</em></SectionHeading>
        <div className="ed-project-list">{orderedProjects.map((project,index)=><article className={`ed-project ${index%2===1?"ed-project-reversed":""}`} key={project.slug} data-ed-depth data-ed-reveal>
          <figure className="ed-project-art"><Link href={`/projects/${project.slug}/`} aria-label={`Read ${project.title} case study`} className="ed-art-frame"><Art slug={project.slug} alt={`Conceptual artwork for ${project.title}`}/><span className="ed-art-open" aria-hidden="true">↗</span></Link><figcaption><span>FIG. {String(index+2).padStart(2,"0")} / {project.title}</span><span>CONCEPTUAL ART</span></figcaption></figure>
          <div className="ed-project-copy"><div className="ed-project-meta"><span>CASE {String(index+1).padStart(2,"0")} / {project.year}</span><span>{project.category}</span></div>
            <h3><Link href={`/projects/${project.slug}/`}>{project.title}</Link></h3><p className="ed-project-summary">{project.summary}</p>
            <p className="ed-role"><span>MY CONTRIBUTION</span>{project.role}</p>
            <ul className="ed-tags" aria-label="Technologies">{project.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
            <dl className="ed-project-metrics">{project.metrics.map(metric=><div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
            <ProjectLinks project={project}/>
          </div>
        </article>)}</div>
      </section>

      <section id="about" className="ed-chapter ed-shell" aria-labelledby="person-title">
        <Chapter n="04" label="THE PERSON" aside="PORTRAIT / PERSPECTIVE"/>
        <div className="ed-person-grid" data-ed-reveal>
          <figure className="ed-person-portrait" data-ed-depth><div className="ed-person-image"><Portrait file="closeup" alt="Close-up portrait of Mohammed Tariq wearing glasses"/></div><figcaption>THE PERSON / PORTRAIT 02</figcaption></figure>
          <div className="ed-person-copy"><p className="ed-overline">A PERSONAL PERSPECTIVE</p><h2 id="person-title">Curiosity.<br/>Discipline.<br/><em>Imagination.</em></h2><p className="ed-person-lead">I&apos;m Mohammed Tariq, an AI Solutions Developer focused on making intelligent systems useful in the real world.</p><p>With a background in Mechatronics Engineering, I combine engineering fundamentals, AI, software development and data analytics. I care about how a system reasons, how it is evaluated, and how people can trust and use its results.</p><p>My approach brings together thoughtful design, practical implementation, controlled execution and evidence-based evaluation.</p><a className="ed-underlink" href="#background">The background <span aria-hidden="true">↗</span></a></div>
          <figure className="ed-city-portrait"><Portrait file="city" alt="Mohammed Tariq walking along a city street in a long coat"/><figcaption>PORTRAIT 03 / IN MOTION</figcaption></figure>
        </div>
      </section>

      <section id="background" className="ed-chapter ed-shell" aria-labelledby="background-title">
        <Chapter n="05" label="THE BACKGROUND" aside="EDUCATION / EXPERIENCE / LEARNING"/>
        <SectionHeading id="background-title" description="An engineering foundation, hands-on AI development, and a commitment to continuous learning.">Always<br/><em>in development.</em></SectionHeading>
        <div className="ed-background-grid" data-ed-reveal>
          <figure className="ed-background-photo"><Portrait file="studio" alt="Mohammed Tariq seated in a blazer against a concrete studio wall"/><figcaption>PORTRAIT 04 / THE BACKGROUND</figcaption></figure>
          <div className="ed-timeline"><article><p className="ed-overline">01 / EDUCATION · 2026</p><h3>B.Sc. in Mechatronics Engineering</h3><p>University of Science and Technology · Aden</p></article><article><p className="ed-overline">02 / PROJECT-BASED EXPERIENCE</p><h3>AI Model Evaluation &amp; Training</h3><p>Project-based LLM evaluation, prompt engineering and technical verification.</p></article><article><p className="ed-overline">03 / CONTINUOUS LEARNING</p><h3>Selected certifications</h3><ul className="ed-certs">{certificates.map(c=><li key={c}>{c}</li>)}</ul></article><a href={resume} download className="ed-underlink">Full CV <span aria-hidden="true">↓</span></a></div>
        </div>
      </section>

      <section id="contact" className="ed-chapter ed-contact ed-shell" aria-labelledby="contact-title">
        <Chapter n="06" label="THE NEXT CHAPTER" aside="CONTACT / COLLABORATION"/>
        <div className="ed-contact-main" data-ed-reveal><p className="ed-overline">LET&apos;S BUILD SOMETHING MEANINGFUL</p><h2 id="contact-title">Let&apos;s engineer<br/><em>what&apos;s next.</em></h2><p>Have a challenge that could benefit from AI, intelligent automation or data-driven solutions? Let&apos;s talk.</p><a className="ed-contact-email" href={email}>x.mohamedtariq@gmail.com <span aria-hidden="true">↗</span></a></div>
        <div className="ed-contact-bottom"><div><p className="ed-overline">CONNECT</p><Socials/></div><div><p className="ed-overline">LOCATION</p><p>Aden, Yemen</p><a href={resume} download className="ed-underlink">Download CV ↓</a></div><a href="#top" className="ed-top" aria-label="Back to top">↑</a></div>
      </section>
    </main>
    <Footer/>
    <EditionMotion/>
  </div>;
}
