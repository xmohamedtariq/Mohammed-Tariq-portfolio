import Link from "next/link";
import { Art, email, Folio, Footer, Masthead, orderedProjects, ProjectStory, resume, Socials } from "../components/Magazine";

const expertise = [
  ["Agentic AI","Tool-using agents with memory, MCP, permission controls and auditable execution."],
  ["Retrieval & knowledge","Multilingual RAG, hybrid retrieval, reranking, citations and evaluation."],
  ["Intelligent automation","Workflows linking AI reasoning to tools, APIs and repeatable tasks."],
  ["Machine learning","Time-series forecasting, regression, missing-data reconstruction and model validation."],
  ["Data analytics","Exploration, visualization, reporting and evidence-based decision support."],
  ["AI applications","Architecture, implementation, testing, deployment and user experience."],
];
const certificates=["Develop Generative AI Applications: Get Started - IBM (Coursera), Dec 2026","Google Advanced Data Analytics Professional","IBM AI Fundamentals","Cisco Introduction to Modern AI","Elements of AI (2 ECTS)","Claude 101","Gemini Certified Educator & Student"];

export default function Home() {
  return <main id="top" className="magazine">
    <a href="#cover" className="mag-skip">Skip to content</a><Masthead/>
    <section id="cover" className="mag-shell mag-cover" aria-labelledby="cover-title">
      <div className="mag-edition-line"><span>THE INTELLIGENCE EDIT</span><span>INDEPENDENT PORTFOLIO</span><span>VOL. 01 / 2026</span></div>
      <h1 id="cover-title" className="mag-masttitle">Mohammed Tariq</h1>
      <div className="mag-cover-image"><Art slug="cover" alt="An abstract sculptural ribbon of flowing computation and intelligence" priority/>
        <div className="mag-cover-text"><span className="mag-kicker">AI SOLUTIONS DEVELOPER</span><h2>Intelligence<br/><em>in motion.</em></h2><p>Where artificial intelligence, data and engineering become purposeful solutions.</p><a href="#projects" className="mag-link mag-link-main">Explore the work <span aria-hidden="true">↘</span></a></div>
        <div className="mag-cover-mark" aria-hidden="true"><span>01</span><span>THE ART OF<br/>BUILDING AI</span></div>
      </div>
      <div className="mag-cover-deck"><p>AI agents · RAG · Automation · Machine learning · Data analytics</p><a href={resume} download>Download CV <span aria-hidden="true">↓</span></a></div>
    </section>
    <section className="mag-shell mag-contents" aria-labelledby="contents-title"><Folio number="01" section="Contents" right="FIVE STORIES / ONE PRACTICE"/>
      <div className="mag-contents-grid"><div><h2 id="contents-title" className="mag-title">Inside<br/><em>this edition.</em></h2><p className="mag-description">Five projects exploring the intersection of intelligent systems and real-world problems.</p></div>
        <ol>{orderedProjects.map((p,i)=><li key={p.slug}><Link href={`/projects/${p.slug}/`}><span className="mag-num">{String(i+1).padStart(2,"0")}</span><span>{p.title}<small>{p.category}</small></span><span aria-hidden="true">↗</span></Link></li>)}</ol>
      </div>
    </section>
    <section id="projects" className="mag-shell mag-section"><Folio number="02" section="Selected work" right="CASE STUDIES / 2025–2026"/>
      <div className="mag-section-heading"><h2 className="mag-title">The work.</h2><p className="mag-description">An editorial collection of applied AI and software projects, grounded in documented methods, results and limitations.</p></div>
      <div className="mag-stories">{orderedProjects.map((p,i)=><ProjectStory key={p.slug} project={p} index={i}/>)}</div>
    </section>
    <section id="expertise" className="mag-shell mag-section"><Folio number="03" section="Expertise" right="THE PRACTICE"/>
      <div className="mag-practice-grid"><div className="mag-practice-art"><Art slug="practice" alt="A conceptual composition of six interconnected computational disciplines"/><div><span className="mag-kicker">A MULTIDISCIPLINARY PRACTICE</span><h2 className="mag-title">Built to<br/><em>think.</em></h2></div></div>
        <div className="mag-expertise-list">{expertise.map(([title,desc],i)=><article key={title}><span className="mag-num">{String(i+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div>
      </div>
    </section>
    <section id="about" className="mag-shell mag-section"><Folio number="04" section="Profile" right="A NOTE FROM THE DEVELOPER"/>
      <div className="mag-profile"><div><p className="mag-kicker">MOHAMMED TARIQ</p><h2 className="mag-title">Curiosity.<br/>Precision.<br/><em>Purpose.</em></h2><p className="mag-profile-byline">AI Solutions Developer & Data Analytics</p></div><div className="mag-essay"><p className="mag-standfirst">I start with the problem, not the model.</p><p>My work brings together AI agents, retrieval-augmented generation, machine learning, intelligent automation and data analytics to build practical systems.</p><p>I care about how systems behave beyond a demonstration: how they retrieve evidence, use tools, manage uncertainty, respect permissions and produce measurable outcomes. I approach development as a process of research, design, implementation and evaluation.</p><a className="mag-link mag-link-main" href={resume} target="_blank" rel="noopener noreferrer">Read my CV ↗</a></div></div>
      <div id="background" className="mag-credentials"><div><span className="mag-kicker">EDUCATION</span><h3>B.Sc. in Mechatronics Engineering</h3><p>University of Science and Technology, Aden · 2026</p><span className="mag-kicker mag-experience">EXPERIENCE</span><h3>AI Model Evaluation & Training</h3><p>Project-based prompt engineering, LLM output evaluation, technical verification and logic auditing.</p></div><div><span className="mag-kicker">SELECTED CERTIFICATIONS</span><ul>{certificates.map(c=><li key={c}>{c}</li>)}</ul></div></div>
    </section>
    <section id="contact" className="mag-shell mag-section mag-contact"><Folio number="05" section="Correspondence" right="OPEN TO OPPORTUNITIES"/>
      <div className="mag-contact-grid"><h2 className="mag-title">The next<br/><em>chapter.</em></h2><div><p className="mag-description">Open to AI solutions development, data analytics, intelligent automation and meaningful technical collaborations.</p><a className="mag-email" href={email}>x.mohamedtariq@gmail.com <span aria-hidden="true">↗</span></a><div className="mag-links"><a className="mag-link" href={resume} target="_blank" rel="noopener noreferrer">View CV ↗</a><a className="mag-link" href={resume} download>Download PDF ↓</a></div></div></div><Socials/>
    </section><Footer/>
  </main>;
}
