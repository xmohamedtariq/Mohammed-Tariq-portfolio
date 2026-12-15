import Link from "next/link";
import { Portrait, resume, emailAddress, TraceFooter, TraceHeader, TraceSocials } from "../components/TraceFrame";
import { TraceExplorer } from "../components/TraceExplorer";
import { orderedTraceProjects } from "../data/trace-projects";

const capabilities = [
  ["AI agents & agentic systems", "Tool-using agents with traceable decisions and approval boundaries."],
  ["RAG & MCP integrations", "Retrieval pipelines and tool integrations, with sources behind the result."],
  ["Intelligent automation", "Workflows that can adapt when inputs or constraints change."],
  ["Data analytics", "Forecasting, model evaluation, and operational analysis."],
  ["AI-powered product development", "Interfaces and demos that make a system usable and testable."],
  ["Mechatronics engineering", "An engineering foundation in physical systems and instrumentation."],
];

const certificates = [
  "Develop Generative AI Applications: Get Started — IBM (Coursera)",
  "Google Advanced Data Analytics Professional",
  "IBM AI Fundamentals",
  "Cisco Introduction to Modern AI",
  "Elements of AI (2 ECTS)",
  "Claude 101",
  "Gemini Certified Educator & Student",
];

const githubRecognition = [
  { name: "Pull Shark ×2 (Bronze)", href: "https://github.com/xmohamedtariq?tab=achievements&achievement=pull-shark" },
  { name: "Quickdraw", href: "https://github.com/xmohamedtariq?tab=achievements&achievement=quickdraw" },
  { name: "YOLO", href: "https://github.com/xmohamedtariq?tab=achievements&achievement=yolo" },
  { name: "Developer Program Member", href: "https://github.com/xmohamedtariq" },
];

const engineeringActivity = [
  { name: "AquaMind: first investigation walkthrough", href: "https://github.com/xmohamedtariq/AquaMindAI-Agent#run-your-first-investigation" },
  { name: "FastMCP: testing clients in pytest", href: "https://github.com/PrefectHQ/fastmcp/discussions/2937#discussioncomment-20426311" },
  { name: "FastMCP: preserving workflow state", href: "https://github.com/PrefectHQ/fastmcp/discussions/2795#discussioncomment-20426313" },
];

export default function Home() {
  return (
    <div className="trace-site">
      <TraceHeader />
      <main id="main-content">
        <section className="trace-hero trace-wrap" id="home" aria-labelledby="hero-title">
          <div className="trace-hero-layout">
            <div className="trace-hero-image">
              <Portrait file="cover" alt="Mohammed Tariq in a dark jacket and glasses, seated in a studio" hero />
            </div>
            <p className="trace-label trace-hero-role"><span aria-hidden="true" />AI Solutions Developer</p>
            <h1 id="hero-title"><span>Mohammed</span><span>Tariq</span></h1>
            <div className="trace-hero-intro">
              <p>I build AI agents, retrieval systems, and automation that give people evidence they can act on.</p>
              <a href="#projects" className="trace-primary">Explore the project traces <span aria-hidden="true">↓</span></a>
            </div>
            <p className="trace-label trace-location">Aden, Yemen</p>
          </div>
          <div className="trace-hero-line" aria-hidden="true" />
          <div className="trace-hero-index" aria-label="Featured projects">
            <span className="trace-label">Selected work</span>
            <Link href="/projects/aquamind-ai/">AquaMind AI <span className="trace-arrow" aria-hidden="true" /></Link>
            <Link href="/projects/iftarbalance/">IftarBalance <span className="trace-arrow" aria-hidden="true" /></Link>
            <Link href="/projects/yemen-opportunity-navigator/">Yemen Opportunity Navigator <span className="trace-arrow" aria-hidden="true" /></Link>
          </div>
        </section>

        <section className="trace-work trace-wrap" id="projects" aria-labelledby="work-title">
          <div className="trace-section-head">
            <h2 id="work-title">Follow the<br />evidence</h2>
            <p>Choose a project, then follow its decisions from input to result.</p>
          </div>
          <TraceExplorer />
        </section>

        <section className="trace-index" aria-labelledby="index-title">
          <div className="trace-wrap">
            <h2 id="index-title">Project index</h2>
            <ol>
              {orderedTraceProjects.map((project, index) => (
                <li key={project.slug}>
                  <Link href={`/projects/${project.slug}/`}>
                    <span className="trace-label trace-index-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="trace-index-name">{project.title}</span>
                    <span className="trace-index-field">{project.category}</span>
                    <span className="trace-index-arrow trace-arrow" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="trace-about trace-wrap" id="about" aria-labelledby="about-title">
          <div className="trace-about-images">
            <figure><Portrait file="closeup" alt="Close-up portrait of Mohammed Tariq wearing glasses" /></figure>
            <figure><Portrait file="city" alt="Mohammed Tariq walking along a city street in a long coat" /></figure>
          </div>
          <div className="trace-about-copy">
            <h2 id="about-title">About me</h2>
            <p>I’m Mohammed Tariq, an AI Solutions Developer based in Aden, Yemen. My background in mechatronics shapes how I build software: I pay attention to the input, the behavior under changing conditions, and what someone needs to verify the output.</p>
            <div id="expertise">
              <h3>What I build</h3>
              <dl className="trace-capabilities">
                {capabilities.map(([name, description]) => <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section className="trace-background trace-wrap" id="background" aria-labelledby="background-title">
          <Portrait file="studio" alt="Mohammed Tariq seated in a blazer against a studio wall" />
          <div>
            <h2 id="background-title">Background</h2>
            <h3>Bachelor’s degree in Mechatronics Engineering</h3>
            <p>University of Science and Technology / Aden</p>
            <h3>AI model evaluation &amp; training</h3>
            <p>Project-based LLM evaluation, prompt engineering, and technical verification.</p>
            <details><summary>Selected certifications</summary><ul>{certificates.map((item) => <li key={item}>{item}</li>)}</ul></details>
            <div className="trace-recognition">
              <h3>GitHub recognition</h3>
              <ul>
                {githubRecognition.map(({ name, href }) => (
                  <li key={name}>
                    <a className="trace-text-link" href={href}>{name} <span className="trace-arrow" aria-hidden="true" /></a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="trace-recognition" id="engineering-activity">
              <h3>Recent engineering activity</h3>
              <ul>
                {engineeringActivity.map(({ name, href }) => (
                  <li key={name}>
                    <a className="trace-text-link" href={href}>{name} <span className="trace-arrow" aria-hidden="true" /></a>
                  </li>
                ))}
              </ul>
            </div>
            <a className="trace-text-link" href={resume} download>Download CV <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="trace-contact" id="contact" aria-labelledby="contact-title">
          <div className="trace-wrap trace-contact-inner">
            <div>
              <p className="trace-label">Contact</p>
              <h2 id="contact-title">Let’s talk</h2>
              <p>For AI product development, consulting, and technical collaborations.</p>
              <a className="trace-email" href={`mailto:${emailAddress}`}>{emailAddress} <span className="trace-arrow" aria-hidden="true" /></a>
            </div>
            <TraceSocials />
          </div>
        </section>
      </main>
      <TraceFooter />
    </div>
  );
}
