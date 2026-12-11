"use client";

import { useEffect, useRef, useState } from "react";

type Vec = readonly [number, number, number];
type Edge = readonly [number, number];
type Model = { points: Vec[]; edges: Edge[]; accents: number[] };
const disciplines = [
  { name: "AI Agents", description: "Tool use, persistent memory, MCP and controlled execution.", caption: "ORCHESTRATION / AUTONOMOUS SYSTEMS" },
  { name: "RAG Systems", description: "Multilingual retrieval, reranking, citations and evaluation.", caption: "RETRIEVAL / KNOWLEDGE LAYERS" },
  { name: "Intelligent Automation", description: "Connected AI workflows, tools and APIs.", caption: "WORKFLOWS / CONNECTED NODES" },
  { name: "Machine Learning", description: "Forecasting, regression and predictive modeling.", caption: "MODELING / SIGNAL & STRUCTURE" },
  { name: "Data Analytics", description: "Exploration, visualization and evidence-based insights.", caption: "ANALYTICS / MULTIVARIATE SPACE" },
  { name: "AI Applications", description: "System design, implementation, testing and deployment.", caption: "APPLICATIONS / SYSTEM ARCHITECTURE" },
];
function modelFor(kind:number):Model {
  const points:Vec[] = [], edges:Edge[] = [], accents:number[] = [];
  const add = (p:Vec) => { points.push(p); return points.length - 1; };
  const edge = (a:number,b:number) => edges.push([a,b]);
  const cube = (x:number,y:number,z:number,w:number,h=w,d=w) => {
    const start=points.length;
    for (let i=0;i<8;i++) add([x+(i&1?1:-1)*w/2,y+(i&2?1:-1)*h/2,z+(i&4?1:-1)*d/2]);
    for(let i=0;i<8;i++) for(const bit of [1,2,4]) if(!(i&bit))edge(start+i,start+(i|bit));
    return start;
  };
  const ring = (r:number,y:number,count:number) => {
    const start=points.length;
    for(let i=0;i<count;i++){const a=i/count*Math.PI*2;add([Math.cos(a)*r,y,Math.sin(a)*r]);edge(start+i,start+(i+1)%count);}
    return start;
  };
  switch(kind){
    case 0: {
      const center=add([0,0,0]);accents.push(center);cube(0,0,0,.85);
      const axes:Vec[]=[[1.65,0,0],[-1.65,0,0],[0,1.65,0],[0,-1.65,0],[0,0,1.65],[0,0,-1.65]];
      axes.forEach(p=>{const i=add(p);edge(center,i);accents.push(i);cube(...p,.38);});
      const a=ring(1.8,0,32);accents.push(a,a+8,a+16,a+24);break;
    }
    case 1: {
      let previous:number[]=[];
      for(let layer=0;layer<5;layer++){
        const y=(layer-2)*.65,ids:number[]=[];
        for(const [x,z] of [[-1.4,-1],[-1.4,1],[1.4,1],[1.4,-1]])ids.push(add([x,y,z]));
        ids.forEach((id,i)=>{edge(id,ids[(i+1)%4]);if(previous.length)edge(id,previous[i]);});
        for(let i=0;i<5;i++){const x=-1+i*.45;edge(add([x,y,-.7]),add([x,y,.7]));}
        accents.push(ids[layer%4]);previous=ids;
      }break;
    }
    case 2:{
      const nodes:Vec[]=[[-1.55,.8,-.3],[-.1,1,.8],[1.55,.65,0],[-.7,-1,-.6],[.9,-.8,.7]];
      const ids=nodes.map(p=>{cube(...p,.55);const i=add(p);accents.push(i);return i;});
      [[0,1],[1,2],[0,3],[3,4],[4,2],[1,4]].forEach(([a,b])=>edge(ids[a],ids[b]));break;
    }
    case 3:{
      for(let x=0;x<12;x++)for(let z=0;z<10;z++){
        const a=(x-5.5)/3.6,b=(z-4.5)/3.3;
        const y=Math.sin(a*2.2)*Math.cos(b*2.2)*.75+(a+b)*.18;
        const i=add([a,y,b]);if(x)edge(i,i-10);if(z)edge(i,i-1);if((x+z)%7===0)accents.push(i);
      }break;
    }
    case 4:{
      for(let x=0;x<4;x++)for(let z=0;z<3;z++){
        const h=.35+((x*7+z*3+2)%9)/4.4;
        const i=cube((x-1.5)*.87,-1.1+h/2,(z-1)*.88,.57,h,.57);accents.push(i+2,i+3,i+6,i+7);
      }break;
    }
    default:{
      const outer=cube(0,0,0,3,2.1,.45);accents.push(outer,outer+3,outer+5,outer+6);
      cube(-.76,.05,.35,1.1,1.5,.3);cube(.68,.43,.35,1.25,.64,.3);cube(.68,-.43,.35,1.25,.64,.3);
      cube(0,-.05,-.85,2.25,1.45,.3);break;
    }
  }
  return {points,edges,accents};
}

/** Real perspective projection of a lightweight 3D wireframe; no GPU dependency. */
function Wireframe({active}:{active:number}) {
  const canvasRef=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=canvasRef.current;
    if(!canvas)return;
    const context=canvas.getContext("2d");
    if(!context)return;
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer=window.matchMedia("(pointer: fine) and (hover: hover)");
    const model=modelFor(active);
    let width=1,height=1,raf=0,visible=true,angle=.38,last=0,tx=0,ty=0,rx=0,ry=0;
    const draw=(time:number)=>{
      const dt=last?Math.min(time-last,40):0;last=time;
      if(!motion.matches){angle+=dt*.00018;rx+=(tx-rx)*.075;ry+=(ty-ry)*.075;}
      const yaw=angle+rx*.55, pitch=-.32+ry*.35;
      const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch);
      const scale=Math.min(width,height)*.235;
      const projected=model.points.map(([x,y,z])=>{
        const xx=x*cy-z*sy, zz=x*sy+z*cy;
        const yy=y*cx-zz*sx, depth=y*sx+zz*cx;
        const perspective=5/(5-depth);
        return {x:width/2+xx*scale*perspective,y:height/2-yy*scale*perspective,z:depth,p:perspective};
      });
      context.clearRect(0,0,width,height);
      // Fine technical axes are in screen space; the sculpture itself is 3D.
      context.strokeStyle="rgba(158,233,224,.10)";context.lineWidth=1;
      context.beginPath();context.moveTo(width*.09,height/2);context.lineTo(width*.91,height/2);context.moveTo(width/2,height*.08);context.lineTo(width/2,height*.92);context.stroke();
      const sorted=model.edges.map(([a,b])=>({a:projected[a],b:projected[b]})).sort((a,b)=>(a.a.z+a.b.z)-(b.a.z+b.b.z));
      for(const {a,b} of sorted){
        const alpha=Math.max(.17,Math.min(.92,.53+(a.z+b.z)*.12));
        context.strokeStyle=`rgba(34,211,238,${alpha})`;context.lineWidth=1.05;
        context.beginPath();context.moveTo(a.x,a.y);context.lineTo(b.x,b.y);context.stroke();
      }
      for(const i of model.accents){const p=projected[i];context.fillStyle="rgba(158,233,224,.88)";context.beginPath();context.arc(p.x,p.y,Math.max(1.5,2.35*p.p),0,Math.PI*2);context.fill();}
    };
    const frame=(time:number)=>{raf=0;draw(time);if(visible&&!document.hidden&&!motion.matches)raf=requestAnimationFrame(frame);};
    const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;last=0;};
    const refresh=()=>{stop();if(!visible||document.hidden)return;if(motion.matches)draw(0);else raf=requestAnimationFrame(frame);};
    const resize=()=>{const rect=canvas.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);const dpr=Math.min(window.devicePixelRatio||1,1.75);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);context.setTransform(dpr,0,0,dpr,0,0);draw(0);};
    const move=(event:PointerEvent)=>{if(motion.matches||!pointer.matches)return;const rect=canvas.getBoundingClientRect();tx=(event.clientX-rect.left)/rect.width*2-1;ty=(event.clientY-rect.top)/rect.height*2-1;};
    const leave=()=>{tx=0;ty=0;};
    const onMotion=()=>{tx=0;ty=0;rx=0;ry=0;refresh();};
    const ro=typeof ResizeObserver!=="undefined"?new ResizeObserver(resize):null;
    const io=typeof IntersectionObserver!=="undefined"?new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;refresh();},{rootMargin:"80px"}):null;
    ro?.observe(canvas);io?.observe(canvas);window.addEventListener("resize",resize,{passive:true});document.addEventListener("visibilitychange",refresh);motion.addEventListener("change",onMotion);canvas.addEventListener("pointermove",move,{passive:true});canvas.addEventListener("pointerleave",leave);
    resize();refresh();
    return()=>{stop();ro?.disconnect();io?.disconnect();window.removeEventListener("resize",resize);document.removeEventListener("visibilitychange",refresh);motion.removeEventListener("change",onMotion);canvas.removeEventListener("pointermove",move);canvas.removeEventListener("pointerleave",leave);};
  },[active]);
  return <canvas ref={canvasRef} className="ed-wireframe" aria-hidden="true"/>;
}

export function MindScene(){
  const [active,setActive]=useState(0);
  return <div className="ed-mind-grid" data-ed-reveal>
    <figure className="ed-mind-visual"><div className="ed-mind-top"><span>INTERACTIVE STUDY / 0{active+1}</span><span>3D / LIVE</span></div><Wireframe active={active}/><figcaption aria-live="polite"><span>{disciplines[active].caption}</span><span>0{active+1} — 06</span></figcaption></figure>
    <div className="ed-disciplines" aria-label="Explore six disciplines">{disciplines.map((skill,i)=><button type="button" key={skill.name} aria-pressed={active===i} className="ed-discipline" onClick={()=>setActive(i)}><span className="ed-discipline-number">0{i+1}</span><span><strong>{skill.name}</strong><small>{skill.description}</small></span><span className="ed-discipline-mark" aria-hidden="true">{active===i?"●":"↗"}</span></button>)}</div>
  </div>;
}
