import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "../data/projects";

function ProjectStory({ project, lead }: { project: Project; lead: boolean }) {
  const titleId = `ed-title-${project.slug}`;
  const isAquaMind = project.slug === "aquamind-ai";
  return (
    <article className={`ed-story${lead ? " ed-story-lead" : ""}`} aria-labelledby={titleId}>
      <Link href={`/projects/${project.slug}`} className="ed-story-image" aria-label={`Read the ${project.title} case study`}>
        <Image src={`/projects/${project.slug}.webp`} alt={`Conceptual illustration of ${project.title}`} width={1440} height={1080} priority={lead} sizes={lead ? "(min-width: 900px) 58vw, 100vw" : "(min-width: 720px) 45vw, 100vw"} />
      </Link>
      <div className="ed-story-content">
        <div className="ed-story-meta"><span>{project.number} / {project.category}</span><span>{project.year}</span></div>
        <h3 id={titleId}><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p className="ed-story-summary">{project.summary}</p>
        <dl className="ed-story-metrics">
          {project.metrics.map((metric) => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}
        </dl>
        <p className="ed-story-tags">{project.tags.join(" / ")}</p>
        <div className="ed-story-links">
          <Link className="ed-text-link ed-story-case" href={`/projects/${project.slug}`}>Read case study &#8594;</Link>
          {project.live && <a className="ed-text-link" href={isAquaMind ? "https://aquamindai-agent.onrender.com/" : project.live} target="_blank" rel="noopener noreferrer">{isAquaMind ? "Try agent" : "Live demo"} &#8599;</a>}
          {isAquaMind && <a className="ed-text-link" href="https://xmohamedtariq.github.io/AquaMindAI-Agent-Showcase/" target="_blank" rel="noopener noreferrer">Showcase &#8599;</a>}
          {project.leaderboard && <a className="ed-text-link" href={project.leaderboard} target="_blank" rel="noopener noreferrer">Kaggle &#8599;</a>}
          <a className="ed-text-link" href={project.github} target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>
        </div>
      </div>
    </article>
  );
}

export default function EditorialProjects() {
  return (
    <section id="projects" className="ed-section">
      <div className="ed-wrap">
        <div className="ed-section-heading">
          <div><p className="ed-kicker">Selected work / {String(projects.length).padStart(2, "0")} projects</p><h2 className="ed-display">Ideas into <em>practice.</em></h2></div>
          <p>Applied AI, predictive intelligence and digital products. Explore the architecture, evidence and decisions behind each project.</p>
        </div>
        <div className="ed-stories">
          {projects.map((project, index) => <ProjectStory key={project.slug} project={project} lead={index === 0} />)}
        </div>
      </div>
    </section>
  );
}
