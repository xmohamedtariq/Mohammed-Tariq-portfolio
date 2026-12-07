import Image from "next/image";
import { FaGithub, FaKaggle, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineEnvelope, HiOutlineDocumentText } from "react-icons/hi2";
import EditorialHero from "../components/EditorialHero";
import EditorialProjects from "../components/EditorialProjects";
import ArtisticExpertise from "../components/ArtisticExpertise";

const resume = "/Mohammed-Tariq-Resume.pdf";
const email = "mailto:x.mohamedtariq@gmail.com?subject=Portfolio%20Contact";
const socialLinks = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/mohammed-tariq-3a1a0824a/", Icon: FaLinkedinIn, color: "#72b6ef" },
  { name: "GitHub", url: "https://github.com/xmohamedtariq", Icon: FaGithub, color: "#e5e7eb" },
  { name: "Kaggle", url: "https://www.kaggle.com/xmohamedtariq", Icon: FaKaggle, color: "#20beff" },
];
const navigation = [
  { title: "Work", href: "#projects" },
  { title: "Expertise", href: "#expertise" },
  { title: "About", href: "#about" },
  { title: "Background", href: "#background" },
];
const expertise = [
  { number: "01", title: "AI Agents", description: "Tool-using AI agents with MCP, persistent memory, permission controls, human oversight, cost tracking and auditable execution." },
  { number: "02", title: "RAG Systems", description: "Multilingual retrieval, hybrid search, reranking, citations and systematic evaluation of grounded answers." },
  { number: "03", title: "Intelligent Automation", description: "Workflows connecting AI reasoning with tools, APIs and repeatable business processes." },
  { number: "04", title: "Machine Learning", description: "Time-series forecasting, supervised learning, missing-data reconstruction, regression and model validation." },
  { number: "05", title: "Data Analytics", description: "Exploration, analysis, visualization, reporting and evidence-based decision support." },
  { number: "06", title: "AI Applications", description: "From architecture and implementation to evaluation, deployment and thoughtful user experiences." },
];
const certificates = [
  "Google Advanced Data Analytics Professional",
  "IBM AI Fundamentals",
  "Cisco Introduction to Modern AI",
  "Elements of AI (2 ECTS)",
  "Claude 101",
  "Gemini Certified Educator & Student",
];

function SocialLinks() {
  return (
    <div className="ed-socials" aria-label="Professional profiles">
      {socialLinks.map(({ name, url, Icon, color }) => (
        <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="ed-social">
          <Icon aria-hidden="true" style={{ color }} />
          <span>{name}</span><span aria-hidden="true" className="ed-arrow">&#8599;</span>
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="ed-home">
      <a href="#home" className="ed-skip">Skip to content</a>
      <header className="ed-header">
        <nav aria-label="Main navigation" className="ed-wrap ed-nav">
          <a href="#home" className="ed-brand" aria-label="Mohammed Tariq, home">
            <Image src="/mt-icon.svg" alt="" width={36} height={36} priority />
            <span>Mohammed Tariq</span>
          </a>
          <div className="ed-nav-links">
            {navigation.map(({ title, href }) => <a key={href} href={href}>{title}</a>)}
          </div>
          <div className="ed-nav-actions">
            <a href={resume} target="_blank" rel="noopener noreferrer" className="ed-nav-resume">Resume <span aria-hidden="true">&#8599;</span></a>
            <a className="ed-nav-contact" href="#contact">Contact <span aria-hidden="true">&#8599;</span></a>
          </div>
          <details className="ed-mobile-nav">
            <summary>Menu <span aria-hidden="true">+</span></summary>
            <div>
              {navigation.map(({ title, href }) => <a key={href} href={href}>{title}</a>)}
              <a href={resume} target="_blank" rel="noopener noreferrer">Resume &#8599;</a>
              <a href="#contact">Contact</a>
            </div>
          </details>
        </nav>
      </header>

      <EditorialHero />
      <EditorialProjects />
      <ArtisticExpertise items={expertise} />

      <section id="about" className="ed-section ed-about">
        <div className="ed-wrap ed-spread">
          <div>
            <p className="ed-kicker">About</p>
            <h2 className="ed-display">Intelligence is<br /> only the <em>beginning.</em></h2>
          </div>
          <div className="ed-about-copy">
            <p className="ed-lead">I build AI systems that connect knowledge, reasoning and execution to real tasks.</p>
            <p>My work spans agentic AI, retrieval-augmented generation, machine learning, automation and data analytics. I start with the problem, choose the right architecture and make the outcome measurable.</p>
            <p>Reliability matters as much as capability. I care about reproducible evaluation, controlled execution, human oversight and useful interfaces.</p>
            <div className="ed-about-rule"><span>Research</span><span>Design</span><span>Build</span><span>Evaluate</span></div>
          </div>
        </div>
      </section>

      <section id="background" className="ed-section">
        <div className="ed-wrap">
          <div className="ed-section-heading">
            <div><p className="ed-kicker">Background</p><h2 className="ed-display">Learning by <em>building.</em></h2></div>
            <a className="ed-text-link" href={resume} target="_blank" rel="noopener noreferrer">Full resume <span aria-hidden="true">&#8599;</span></a>
          </div>
          <div className="ed-credentials">
            <article><p className="ed-kicker">Education</p><h3>B.Sc. in Mechatronics Engineering</h3><p>University of Science and Technology<br />Aden, Yemen &middot; 2026</p></article>
            <article><p className="ed-kicker">Relevant Experience</p><h3>AI Model Evaluation &amp; Training</h3><p>Project-based experience in prompt engineering, LLM evaluation, technical accuracy verification and logic auditing.</p></article>
          </div>
          <div className="ed-certifications"><h3>Selected certifications</h3><ul>{certificates.map((certificate) => <li key={certificate}>{certificate}</li>)}</ul></div>
        </div>
      </section>

      <section id="contact" className="ed-section ed-contact">
        <div className="ed-wrap">
          <p className="ed-kicker">Get in touch</p>
          <div className="ed-contact-spread">
            <h2 className="ed-display">Let&apos;s make<br /> something <em>matter.</em></h2>
            <div>
              <p>Open to AI solutions development, intelligent automation, applied machine learning, data analytics and technical collaboration.</p>
              <a className="ed-button ed-button-primary" href={email}><HiOutlineEnvelope aria-hidden="true" /> Send an email <span aria-hidden="true">&#8599;</span></a>
              <div className="ed-resume-actions">
                <a href={resume} target="_blank" rel="noopener noreferrer" className="ed-text-link"><HiOutlineDocumentText aria-hidden="true" /> View resume &#8599;</a>
                <a href={resume} download className="ed-text-link">Download PDF &#8595;</a>
              </div>
            </div>
          </div>
          <SocialLinks />
        </div>
      </section>
      <footer className="ed-footer">
        <div className="ed-wrap ed-footer-inner">
          <div>&copy; {2026} Mohammed Tariq <span className="ed-footer-role">AI Solutions Developer</span></div>
          <a href="#home">Back to top &#8593;</a>
        </div>
      </footer>
    </main>
  );
}
