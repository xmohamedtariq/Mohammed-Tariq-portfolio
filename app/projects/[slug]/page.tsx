import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IftarReplay } from "../../../components/IftarReplay";
import { TraceFooter, TraceHeader } from "../../../components/TraceFrame";
import { getProject } from "../../../data/projects";
import { aqua, iftar } from "../../../data/trace";
import { orderedTraceProjects } from "../../../data/trace-projects";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return orderedTraceProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = `https://mohammed-tariq-portfolio.netlify.app/projects/${project.slug}/`;
  const image = project.slug === "iftarbalance" ? iftar.image : `/architecture/${project.slug}.webp`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: project.title, description: project.summary, images: [{ url: image, alt: project.title }] },
    twitter: { card: "summary_large_image", title: project.title, description: project.summary, images: [image] },
  };
}

function CaseSection({ id, heading, children }: { id: string; heading: string; children: ReactNode }) {
  return <section id={id} className="trace-case-section"><h2>{heading}</h2><div>{children}</div></section>;
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const index = orderedTraceProjects.findIndex(({ slug }) => slug === project.slug);
  const next = orderedTraceProjects[(index + 1) % orderedTraceProjects.length];
  const isAqua = project.slug === "aquamind-ai";
  const isIftar = project.slug === "iftarbalance";
  const nav = [
    ["brief", "Brief"],
    ["architecture", "Architecture"],
    ...(isIftar ? [["replay", "Replay"]] : []),
    ["verification", "Evidence"],
  ];

  return (
    <div className="trace-site trace-case">
      <TraceHeader />
      <main id="main-content" className="trace-wrap">
        <article>
          <header className="trace-case-header">
            <Link className="trace-text-link" href="/#projects"><span aria-hidden="true">←</span> All projects</Link>
            <p className="trace-label">{project.category} · {project.year}</p>
            <h1>{project.title}<span>.</span></h1>
            <p>{project.summary}</p>
            <div className="trace-case-links">
              {project.live && <a className="trace-primary" href={project.live}>{isAqua ? "Try AquaMind AI" : isIftar ? "Open IftarBalance" : "Open demo"} <span className="trace-arrow" aria-hidden="true" /></a>}
              {isIftar && <a className="trace-text-link" href={iftar.video}>Watch the demo <span className="trace-arrow" aria-hidden="true" /></a>}
              {isAqua && <a className="trace-text-link" href={aqua.showcase}>Project showcase <span className="trace-arrow" aria-hidden="true" /></a>}
              {project.leaderboard && <a className="trace-text-link" href={project.leaderboard}>Kaggle leaderboard <span className="trace-arrow" aria-hidden="true" /></a>}
              <a className="trace-text-link" href={project.github}>GitHub <span className="trace-arrow" aria-hidden="true" /></a>
            </div>
          </header>
          <dl className="trace-case-metrics">
            {project.metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          {isIftar && <figure className="trace-case-evidence">
            <Image src={iftar.image} alt="IftarBalance operations workspace showing meal distribution and site coverage" width={1920} height={1080} sizes="(max-width: 700px) 100vw, 84vw" />
            <figcaption className="trace-caption">IftarBalance sample workspace · fictional data</figcaption>
          </figure>}
          <div className="trace-case-grid">
            <nav aria-label="Case study sections" className="trace-case-nav"><ol>
              {nav.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
            </ol></nav>
            <div>
              <CaseSection id="brief" heading="The brief">
                <p>{project.problem}</p><p>{project.solution}</p>
                <h3>My contribution</h3><p>{project.role}</p>
              </CaseSection>
              <CaseSection id="architecture" heading="Architecture">
                <ol className="trace-case-steps">{project.architecture.map((step) => <li key={step}>{step}</li>)}</ol>
                <p className="trace-label trace-tooling">{project.tags.join(" · ")}</p>
              </CaseSection>
              {isIftar && <CaseSection id="replay" heading="Replay a cancellation">
                <IftarReplay />
                <a className="trace-text-link" href={iftar.scenario}>Run the full scenario <span className="trace-arrow" aria-hidden="true" /></a>
              </CaseSection>}
              <CaseSection id="verification" heading="Evidence">
                {isAqua && <figure className="trace-evidence">
                  <Image src={aqua.image} alt="Permeate flow in Train 1 stays near 37 cubic metres per hour, below its initial baseline near 45" width={594} height={304} />
                  <figcaption className="trace-caption">Permeate-flow trend · AquaMind project materials</figcaption>
                </figure>}
                <ul>{project.results.map((item) => <li key={item}>{item}</li>)}</ul>
                <a className="trace-text-link" href={isIftar ? iftar.evidence : project.github}>Project documentation <span className="trace-arrow" aria-hidden="true" /></a>
              </CaseSection>
              <CaseSection id="notes" heading="Engineering notes">
                <details><summary>Key features</summary><ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></details>
                <details><summary>Challenges and lessons</summary>
                  <ul>{[...project.challenges, ...project.lessons].map((item) => <li key={item}>{item}</li>)}</ul>
                </details>
                {!isAqua && !isIftar && <figure className="trace-case-art">
                  <Image src={`/architecture/${project.slug}.webp`} alt="" width={764} height={338} />
                  <figcaption className="trace-caption">Concept illustration</figcaption>
                </figure>}
              </CaseSection>
            </div>
          </div>
          <Link className="trace-next-case" href={`/projects/${next.slug}/`}>
            <span className="trace-label">Next project</span>
            <strong>{next.title}</strong><span className="trace-arrow" aria-hidden="true" />
          </Link>
        </article>
      </main>
      <TraceFooter />
    </div>
  );
}
