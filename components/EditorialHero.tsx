"use client";

import { useState } from "react";

export default function EditorialHero() {
  const [position, setPosition] = useState(50);

  return (
    <section
      id="home"
      className="portfolio-hero"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPosition(Math.max(0, Math.min(100,
          ((e.clientX - rect.left) / rect.width) * 100
        )));
      }}
      onPointerLeave={() => setPosition(50)}
    >
      <div className="hero-identity">
        <span className="eyebrow">MOHAMMED TARIQ</span>
        <h1>AI Solutions Developer</h1>
      </div>

      <div className="hero-composition">
        <div className="hero-side hero-innovator">
          <span className="hero-index">01 / Think</span>
          <h2>innovator.</h2>
          <p>Exploring possibilities and turning complex challenges into intelligent solutions.</p>
        </div>

        <div className="hero-art">
          <svg viewBox="0 0 420 500" role="img" aria-label="Abstract artwork representing human creativity and computational intelligence">
            <defs>
              <radialGradient id="halo">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity=".18"/>
                <stop offset="100%" stopColor="#080b12" stopOpacity="0"/>
              </radialGradient>
              <clipPath id="split">
                <rect x={position * 4.2} y="0" width={420 - position * 4.2} height="500"/>
              </clipPath>
            </defs>

            <circle cx="210" cy="250" r="205" fill="url(#halo)"/>

            {Array.from({length: 48}, (_, i) => (
              <ellipse
                key={i}
                cx="210"
                cy="250"
                rx={65 + i * 2.4}
                ry={155 - i * .8}
                transform={`rotate(${i * 3.75} 210 250)`}
                fill="none"
                stroke="#9ee9e0"
                strokeOpacity={.13 + (i % 4) * .05}
                strokeWidth=".7"
              />
            ))}

            <g clipPath="url(#split)">
              {Array.from({length: 28}, (_, i) => {
                const a = i * Math.PI / 14;
                const x = 210 + Math.cos(a) * 154;
                const y = 250 + Math.sin(a) * 184;
                return (
                  <g key={i}>
                    <path d={`M210 250 L${x} ${y}`} stroke="#22d3ee" strokeOpacity=".55"/>
                    <circle cx={x} cy={y} r="3" fill="#22d3ee"/>
                  </g>
                );
              })}
              <circle cx="210" cy="250" r="63" fill="#080b12" stroke="#22d3ee"/>
              <circle cx="210" cy="250" r="35" fill="none" stroke="#9ee9e0"/>
            </g>

            <circle cx="210" cy="250" r="4" fill="#ffffff"/>
          </svg>

          <span className="art-caption">CREATIVITY / COMPUTATION</span>
        </div>

        <div className="hero-side hero-developer">
          <span className="hero-index">02 / Build</span>
          <h2>developer.</h2>
          <p>Building AI agents, intelligent automation and data-driven digital systems.</p>
        </div>
      </div>

      <div className="hero-bottom">
        <a href="#projects">Explore selected work <span>&#8595;</span></a>
        <a href="/Mohammed-Tariq-Resume.pdf" download>Resume &#8599;</a>
      </div>
    </section>
  );
}