import type { ReactNode } from "react";

type ExpertiseItem = { number: string; title: string; description: string };

const motifs: Record<string, { label: string; color: string }> = {
  "01": { label: "AUTONOMY", color: "#22d3ee" },
  "02": { label: "KNOWLEDGE", color: "#9ee9e0" },
  "03": { label: "WORKFLOWS", color: "#67e8f9" },
  "04": { label: "PREDICTION", color: "#7dd3fc" },
  "05": { label: "INSIGHT", color: "#5eead4" },
  "06": { label: "ENGINEERING", color: "#a5f3fc" },
};

function Motif({ number, color }: { number: string; color: string }) {
  let artwork: ReactNode;
  switch (number) {
    case "01":
      artwork = <>
        <circle cx="80" cy="50" r="36" strokeDasharray="2 5" opacity=".36" />
        <ellipse cx="80" cy="50" rx="54" ry="23" transform="rotate(34 80 50)" opacity=".8" />
        <ellipse cx="80" cy="50" rx="54" ry="23" transform="rotate(-34 80 50)" opacity=".8" />
        <path d="M80 33 95 42 95 58 80 67 65 58 65 42Z" fill="#0b2835" strokeWidth="1.8" />
        <circle cx="80" cy="50" r="6" fill={color} />
        {[[36,25],[124,75],[124,25],[36,75]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r="3.3" fill={color} />)}
      </>;
      break;
    case "02":
      artwork = <>
        <path d="M24 33 76 10 128 33 76 56Z" fill={color} fillOpacity=".09" opacity=".55" />
        <path d="M24 47 76 24 128 47 76 70Z" fill="#0b2835" opacity=".85" />
        <path d="M24 61 76 38 128 61 76 84Z" fill="#0c202b" />
        <path d="M48 59 76 71 105 59 M48 49 76 61" opacity=".6" />
        <circle cx="107" cy="30" r="19" fill="#080b12" strokeWidth="1.8" />
        <path d="M121 44 138 61" strokeWidth="4" />
        <path d="M99 30h16 M107 22v16" strokeWidth="1.5" />
      </>;
      break;
    case "03":
      artwork = <>
        <path d="M37 50H66V25H104 M66 50V75H104" strokeWidth="1.6" />
        <path d="M129 25H143V75H129" strokeDasharray="3 4" opacity=".6" />
        {[[12,37],[103,12],[103,62]].map(([x,y],i)=><rect key={i} x={x} y={y} width="26" height="26" rx="4" fill="#102b37" />)}
        <path d="M26 43 20 51H28L22 58 M109 25 114 30 123 20 M109 75 114 80 123 70" strokeWidth="1.8" />
        <circle cx="66" cy="50" r="5" fill={color} />
        <circle cx="66" cy="50" r="12" strokeDasharray="2 4" opacity=".5" />
      </>;
      break;
    case "04":
      artwork = <>
        {[25,50,75].flatMap(y=>[15,38,62,85].map(z=><path key={`l${y}-${z}`} d={`M24 ${y} 80 ${z}`} opacity=".24" />))}
        {[15,38,62,85].flatMap(y=>[34,66].map(z=><path key={`r${y}-${z}`} d={`M80 ${y} 136 ${z}`} opacity=".42" />))}
        <path d="M24 50 80 38 136 66" strokeWidth="2" />
        {[{x:24,ys:[25,50,75]},{x:80,ys:[15,38,62,85]},{x:136,ys:[34,66]}].flatMap(({x,ys})=>ys.map(y=><circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#102b37" />))}
        <circle cx="80" cy="38" r="3" fill={color} />
      </>;
      break;
    case "05":
      artwork = <>
        <path d="M17 13V85H145" opacity=".65" />
        {[25,45,65].map(y=><path key={y} d={`M17 ${y}H145`} opacity=".16" strokeDasharray="3 4" />)}
        {[22,38,31,55,69].map((h,i)=><rect key={i} x={28+i*24} y={85-h} width="14" height={h} rx="2" fill={color} fillOpacity={.12+i*.1} />)}
        <path d="M35 58 59 43 83 49 107 27 131 13" strokeWidth="2.1" />
        {[[35,58],[59,43],[83,49],[107,27],[131,13]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3.1" fill={color} />)}
      </>;
      break;
    default:
      artwork = <>
        <rect x="19" y="14" width="109" height="67" rx="5" fill="#0e2430" />
        <path d="M19 28H128" opacity=".7" />
        {[27,34,41].map(x=><circle key={x} cx={x} cy="21" r="1.5" fill={color} />)}
        <path d="M47 43 35 54 47 65 M91 43 103 54 91 65 M77 38 64 70" strokeWidth="1.9" />
        <rect x="107" y="48" width="35" height="46" rx="5" fill="#080b12" strokeWidth="1.6" />
        <path d="M124 57 127 64 134 67 127 70 124 77 121 70 114 67 121 64Z" fill={color} />
        <path d="M119 86H130" />
      </>;
  }
  return (
    <svg viewBox="0 0 160 100" width="160" height="100" fill="none" stroke={color}
      strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      style={{ width: 160, height: 100, maxWidth: "100%", flexShrink: 0, display: "block" }}
      className="relative z-10 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-105">
      {artwork}
    </svg>
  );
}

export default function ArtisticExpertise({ items }: { items: ExpertiseItem[] }) {
  return (
    <section id="expertise" className="scroll-mt-24 border-t border-white/10 px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">Expertise</p>
        <h2 className="text-4xl tracking-tight sm:text-5xl lg:text-6xl" style={{fontFamily:'Georgia, serif',fontWeight:400}}>
          Intelligence, <span style={{color:'#9ee9e0'}}>engineered.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
          From ideas to intelligent systems. A multidisciplinary approach to building reliable AI solutions.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-x-9 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(item=>{
            const motif = motifs[item.number] ?? { label: 'AI SYSTEMS', color:'#22d3ee' };
            return (
              <article key={item.number} className="group relative min-w-0 overflow-hidden border-b border-white/15 pb-7 pt-3 transition-colors hover:border-cyan-400/70">
                <div className="relative flex h-[148px] items-center justify-center overflow-hidden" style={{height:148,background:`radial-gradient(ellipse at 50% 45%, ${motif.color}13, transparent 72%)`}}>
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-25" style={{backgroundImage:'linear-gradient(#9ee9e014 1px, transparent 1px),linear-gradient(90deg,#9ee9e014 1px,transparent 1px)',backgroundSize:'22px 22px',maskImage:'radial-gradient(ellipse, black, transparent 76%)'}} />
                  <span aria-hidden="true" className="pointer-events-none absolute right-3 top-1 select-none font-mono font-semibold leading-none" style={{fontSize:72,color:'#ffffff09'}}>{item.number}</span>
                  <Motif number={item.number} color={motif.color}/>
                </div>
                <p className="mt-5 font-mono text-[10px] font-medium tracking-[0.16em]" style={{color:motif.color}}>{item.number} / {motif.label}</p>
                <h3 className="mt-3 text-2xl leading-tight tracking-tight sm:text-[26px]" style={{fontFamily:'Georgia, serif',fontWeight:400,color:'#f1f5f9'}}>{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">{item.description}</p>
                <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-cyan-400 motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-x-100" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
