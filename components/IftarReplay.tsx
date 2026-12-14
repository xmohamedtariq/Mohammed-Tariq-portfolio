"use client";

import { useId, useState, type CSSProperties } from "react";
import { iftar } from "../data/trace";

export function IftarReplay() {
  const [selected, setSelected] = useState("A");
  const group = useId();
  const result = iftar.cancellations.find(({ volunteer }) => volunteer === selected) ?? iftar.cancellations[0];

  return (
    <div className="trace-replay">
      <fieldset>
        <legend>Volunteer unavailable</legend>
        <div className="trace-options">
          {iftar.cancellations.map(({ volunteer }) => (
            <label key={volunteer}>
              <input type="radio" name={group} value={volunteer} checked={volunteer === selected} onChange={() => setSelected(volunteer)} />
              <span><span className="trace-sr-only">Volunteer </span>{volunteer}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" aria-atomic="true">
        <div className="trace-bar" aria-hidden="true" style={{ "--coverage": `${result.planned / iftar.requested * 100}%` } as CSSProperties}><span /></div>
        <dl className="trace-replay-values">
          <div><dt>Meals planned</dt><dd>{result.planned}/{iftar.requested}</dd></div>
          <div><dt>Meals uncovered</dt><dd>{iftar.requested - result.planned}</dd></div>
          <div><dt>Shelter shortfall</dt><dd>{result.shelterGap}</dd></div>
        </dl>
      </div>
      <p className="trace-caption">Simulated plan using fictional data.</p>
    </div>
  );
}
