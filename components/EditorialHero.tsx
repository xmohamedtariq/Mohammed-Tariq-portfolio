"use client";

import { useState } from "react";

const curves = Array.from({ length: 38 }, (_, i) => {
    const t = i / 37;
    const points = Array.from({ length: 129 }, (_, j) => {
      const a = (j / 128) * Math.PI * 2;
      const wave = Math.sin(3 * a + t * 5.1) * 0.18 + Math.cos(2 * a - t * 3) * 0.10;
      const r = 94 + t * 100;
      const x = 270 + Math.cos(a) * r * (1 + wave) + Math.sin(a * 2 + t * 4) * 32;
      const y = 262 + Math.sin(a) * r * (1 + wave) * 1.07;
      return `${j === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
    });
    return points.join(" ") + " Z";
  });

export default function EditorialHero() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  return (
    <section id="home" className="ed-hero">
      <div className="ed-wrap">
        <div className="ed-masthead"><span>Independent portfolio</span><span>AI &amp; Data / Selected work</span><span>Aden, Yemen &middot; 2026</span></div>
        <div className="ed-hero-grid">
          <div className="ed-hero-copy">
            <p className="ed-kicker">AI Solutions Developer &amp; Data Analytics</p>
            <h1>Intelligence,<br /><em>engineered.</em></h1>
            <p className="ed-hero-description">I build AI agents, knowledge systems and data-driven products that turn complex problems into reliable, useful solutions.</p>
            <div className="ed-hero-actions">
              <a href="#projects" className="ed-button ed-button-primary">Explore selected work <span aria-hidden="true">&#8595;</span></a>
              <a href="/Mohammed-Tariq-Resume.pdf" target="_blank" rel="noopener noreferrer" className="ed-button ed-button-secondary">View resume <span aria-hidden="true">&#8599;</span></a>
            </div>
          </div>
          <figure className="ed-art" onPointerMove={(event) => {
            if (event.pointerType !== "mouse") return;
            const bounds = event.currentTarget.getBoundingClientRect();
            setPointer({ x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 20, y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 20 });
          }} onPointerLeave={() => setPointer({ x: 0, y: 0 })}>
            <div className="ed-art-frame">
              <svg viewBox="0 0 540 540" role="img" aria-label="Generative line artwork: organic contours converge around a computational core">
                <defs>
                  <linearGradient id="ed-spectrum" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9ee9e0" /><stop offset="0.48" stopColor="#22d3ee" /><stop offset="1" stopColor="#57758e" /></linearGradient>
                  <radialGradient id="ed-field"><stop stopColor="#16303d" stopOpacity=".84"/><stop offset="1" stopColor="#080b12" stopOpacity="0"/></radialGradient>
                  <pattern id="ed-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#9ee9e0" strokeOpacity=".10" strokeWidth=".65"/></pattern>
                </defs>
                <rect x="0" y="0" width="540" height="540" fill="url(#ed-grid)" />
                <circle cx="270" cy="262" r="235" fill="url(#ed-field)"/>
                <g fill="none" stroke="#9ee9e0" strokeOpacity=".30" strokeWidth=".7"><circle cx="270" cy="270" r="222" strokeDasharray="2 8"/><circle cx="270" cy="270" r="245"/><path d="M270 22V518M22 270H518" strokeDasharray="2 9"/></g>
                <g className="ed-art-motion" style={{ transform: `translate(${pointer.x}px, ${pointer.y}px)` }}>
                  {curves.map((d, i) => <path key={i} d={d} fill="none" stroke="url(#ed-spectrum)" strokeWidth={i % 7 === 0 ? 1.25 : 0.75} strokeOpacity={i % 7 === 0 ? 0.95 : 0.35 + (i % 6) * 0.07} />)}
                  <circle cx="270" cy="262" r="54" fill="#080b12" stroke="#9ee9e0" strokeWidth=".85"/>
                  <path d="M270 212 313 237 313 287 270 312 227 287 227 237Z" fill="none" stroke="#22d3ee" strokeOpacity=".6"/>
                  <path d="M270 212V262L313 287M270 262 227 287M227 237 270 262 313 237M270 262V312" fill="none" stroke="#9ee9e0" strokeOpacity=".8" strokeWidth="1.1"/>
                  <circle cx="270" cy="262" r="6" fill="#e6fff9"/>
                </g>
                <g fill="#9ee9e0" opacity=".85"><circle cx="270" cy="25" r="3"/><circle cx="515" cy="270" r="3"/><circle cx="25" cy="270" r="3"/><circle cx="270" cy="515" r="3"/></g>
                <g stroke="#9ee9e0" strokeOpacity=".6" fill="none"><path d="M18 44V18H44M496 18H522V44M522 496V522H496M44 522H18V496"/></g>
              </svg>
            </div>
            <figcaption><span>Creativity meets computation.</span><span aria-hidden="true">01 / 01</span></figcaption>
          </figure>
        </div>
        <div className="ed-hero-index" aria-label="Areas of focus"><span>AI Agents &amp; MCP</span><span>RAG &amp; Knowledge</span><span>Automation</span><span>Machine Learning</span><span>Data Analytics</span></div>
      </div>
    </section>
  );
}
