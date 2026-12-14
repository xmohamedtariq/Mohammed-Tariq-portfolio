import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { SiKaggle, SiOrcid, SiX } from "react-icons/si";
import { orcidId, orcidUrl } from "../data/trace";

export const resume = "/Mohammed-Tariq-Resume.pdf";
export const emailAddress = "x.mohamedtariq@gmail.com";
export const profileLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mohammed-tariq-3a1a0824a/", Icon: FaLinkedinIn },
  { name: "GitHub", href: "https://github.com/xmohamedtariq", Icon: FaGithub },
  { name: `ORCID iD ${orcidId}`, href: orcidUrl, Icon: SiOrcid },
  { name: "Kaggle", href: "https://www.kaggle.com/xmohamedtariq", Icon: SiKaggle },
  { name: "X", href: "https://x.com/xmohamedtariq", Icon: SiX },
  { name: "YouTube", href: "https://www.youtube.com/@xmohamedtariq", Icon: FaYoutube },
];

export function TraceHeader() {
  return (
    <header className="trace-header" id="top">
      <a className="trace-skip" href="#main-content">Skip to content</a>
      <div className="trace-wrap trace-header-inner">
        <Link href="/" className="trace-brand" aria-label="Mohammed Tariq, home">
          <Image src="/mt-icon.svg" width={44} height={44} alt="" />
        </Link>
        <nav aria-label="Main navigation" className="trace-nav">
          <Link href="/#projects">Work</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <a className="trace-cv" href={resume} download>CV <span className="trace-arrow" aria-hidden="true" /></a>
      </div>
    </header>
  );
}

export function TraceFooter() {
  return (
    <footer className="trace-footer">
      <div className="trace-wrap trace-footer-inner">
        <Link href="/" className="trace-brand" aria-label="Mohammed Tariq, home">
          <Image src="/mt-icon.svg" width={34} height={34} alt="" />
        </Link>
        <p>© 2026 Mohammed Tariq</p>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}

export function TraceSocials() {
  return (
    <ul className="trace-socials" aria-label="Social profiles">
      {profileLinks.map(({ name, href, Icon }) => (
        <li key={name}><a href={href}><Icon aria-hidden="true" />{name}<span className="trace-arrow" aria-hidden="true" /></a></li>
      ))}
    </ul>
  );
}

export function Portrait({ file, alt, hero = false }: { file: string; alt: string; hero?: boolean }) {
  return (
    <Image
      src={`/editorial/${file}.webp`}
      width={810}
      height={1080}
      alt={alt}
      fetchPriority={hero ? "high" : undefined}
      loading={hero ? "eager" : "lazy"}
    />
  );
}
