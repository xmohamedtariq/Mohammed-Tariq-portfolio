import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "../../../data/projects";
import { Art, Folio, Footer, Masthead, Metrics, orderedProjects, ProjectLinks } from "../../../components/Magazine";
import Image from "next/image";
import type { ReactNode } from "react";

type Props = { params: Promise<{slug:string}> };
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const p=getProject((await params).slug); if(!p)return {};
  const url=`https://mohammed-tariq-portfolio.netlify.app/projects/${p.slug}/`;
  return {title:p.title,description:p.summary,alternates:{canonical:url},openGraph:{type:"article",url,title:`${p.title} | Mohammed Tariq`,description:p.summary,images:[{url:`/projects/${p.slug}.webp`,alt:p.title}]},twitter:{card:"summary_large_image",title:p.title,description:p.summary,images:[`/projects/${p.slug}.webp`]}};
}
function Chapter({number,title,children}: {number:string;title:string;children:ReactNode}) {return <section className="mag-chapter"><div><p className="mag-kicker">CHAPTER {number}</p><h2>{title}</h2></div><div className="mag-chapter-copy">{children}</div></section>;}
function Items({items,ordered=false}:{items:string[];ordered?:boolean}){const Tag=ordered?"ol":"ul";return <Tag className={ordered?"mag-steps":"mag-case-list"}>{items.map(item=><li key={item}>{item.replace("100% test coverage in final verification","100% pass rate across 572 automated tests")}</li>)}</Tag>;}
export default async function ProjectPage({params}:Props){
  const p=getProject((await params).slug); if(!p)notFound();
  const index=orderedProjects.findIndex(item=>item.slug===p.slug),next=orderedProjects[(index+1)%orderedProjects.length];
  return <main id="top" className="magazine mag-case"><Masthead inner/>
    <article className="mag-shell"><div className="mag-case-top"><Link className="mag-link" href="/#projects">← All stories</Link><span>{p.year} / CASE STUDY</span></div>
      <Folio number={String(index+1).padStart(2,"0")} section={p.category} right="THE INTELLIGENCE EDIT"/>
      <div className="mag-case-title"><h1>{p.title}</h1><p>{p.summary}</p><ProjectLinks project={p} caseLink={false}/></div>
      <figure className="mag-case-hero"><Art slug={p.slug} alt={`Conceptual editorial artwork for ${p.title}`} priority/><figcaption>Conceptual artwork / {p.title}</figcaption></figure>
      <Metrics project={p}/>
      <div className="mag-case-article"><Chapter number="01" title="The problem."><p>{p.problem}</p></Chapter><Chapter number="02" title="The approach."><p>{p.solution}</p></Chapter><Chapter number="03" title="My role."><p>{p.role}</p></Chapter><Chapter number="04" title="How it works."><Items items={p.architecture} ordered/></Chapter>
      <figure className="mag-original-art"><Image src={`/projects/${p.slug}.webp`} width={1440} height={1080} alt={`Original conceptual illustration of ${p.title}`}/><figcaption>Original project illustration · conceptual, not a deployment screenshot</figcaption></figure>
      <Chapter number="05" title="Key highlights."><Items items={p.highlights}/></Chapter><Chapter number="06" title="The evidence."><Items items={p.results}/></Chapter><Chapter number="07" title="Challenges."><Items items={p.challenges}/></Chapter><Chapter number="08" title="Lessons learned."><Items items={p.lessons}/></Chapter><Chapter number="09" title="Technology."><p>{p.tags.join(" · ")}</p></Chapter></div>
      <div className="mag-case-end"><ProjectLinks project={p} caseLink={false}/><Link className="mag-next" href={`/projects/${next.slug}/`}><span className="mag-kicker">NEXT STORY →</span><h2>{next.title}</h2></Link></div>
    </article><Footer/>
  </main>;
}
