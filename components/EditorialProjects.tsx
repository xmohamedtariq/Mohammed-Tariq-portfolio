import Image from "next/image";
import Link from "next/link";
import { projects } from "../data/projects";

export default function EditorialProjects() {
  return (
    <section id="projects" className="scroll-mt-24 border-t border-white/10 px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">Selected work / 01-05</p>
            <h2 className="text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl" style={{fontFamily:'Georgia, serif',fontWeight:400}}>Ideas into <span style={{color:'#9ee9e0'}}>intelligence.</span></h2>
          </div>
          <p className="max-w-md text-base leading-7 text-gray-400">A collection of applied AI, data, and digital product projects, illustrated through their underlying ideas.</p>
        </div>
        <div className="grid gap-y-12 lg:gap-y-20">
          {projects.map((project,index)=>(
            <article key={project.slug} className="group relative grid min-w-0 items-center gap-7 border-t border-white/10 pt-9 lg:grid-cols-2 lg:gap-14 lg:pt-14">
              <figure className={`relative min-w-0 ${index%2===1?'lg:order-2':''}`}>
                
                <Link href={`/projects/${project.slug}`} aria-label={`Read the ${project.title} case study`} className="relative block overflow-hidden border border-white/15 bg-[#0b1520] transition-colors hover:border-cyan-400/60">
                  <Image src={`/projects/${project.slug}.webp`} alt={`Conceptual editorial illustration of ${project.title}`} width={1440} height={1080} priority={index===0} sizes="(min-width: 1024px) 600px, 100vw" className="block h-auto w-full object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.025]" style={{display:'block',width:'100%',height:'auto',aspectRatio:'4 / 3',objectFit:'contain'}} />
                </Link>
                <div aria-hidden="true" className="pointer-events-none mt-2 h-px w-16 bg-cyan-400/60 motion-safe:transition-all motion-safe:duration-500 group-hover:w-28" />
              </figure>
              <div className={`min-w-0 ${index%2===1?'lg:order-1':''}`}>
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-cyan-400">{project.number} / {project.category}</p>
                <h3 className="text-3xl leading-tight tracking-tight sm:text-4xl" style={{fontFamily:'Georgia, serif',fontWeight:400}}>{project.title}</h3>
                <p className="mt-4 text-base leading-7 text-gray-400">{project.summary}</p>
                <div className="my-6 grid grid-cols-3 gap-3 border-y border-white/10 py-5">
                  {project.metrics.map(metric=><div key={metric.label} className="min-w-0"><p className="break-words text-xl font-medium tabular-nums sm:text-2xl" style={{color:'#9ee9e0'}}>{metric.value}</p><p className="mt-1 text-xs leading-5 text-gray-400">{metric.label}</p></div>)}
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-2 text-xs text-gray-400">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                  <Link href={`/projects/${project.slug}`} className="border-b border-cyan-400/60 pb-1 font-semibold text-cyan-200 hover:text-white">Case Study &rarr;</Link>
                  {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="border-b border-white/20 pb-1 hover:text-cyan-300">Live Demo &#8599;</a>}
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="border-b border-white/20 pb-1 hover:text-cyan-300">GitHub &#8599;</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
