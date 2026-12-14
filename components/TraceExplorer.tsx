"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { aqua, iftar, navigatorEvidence } from "../data/trace";
import { IftarReplay } from "./IftarReplay";

const routes = [
  {
    id: "aquamind-ai",
    name: "AquaMind AI",
    field: "Industrial AI · Reverse osmosis",
    cue: "Investigate",
    intro: "Follow an operational signal from plant data to an engineering review.",
    stations: [
      {
        name: "Signal",
        title: "What changed in the plant?",
        description: "An investigation starts with operational readings or an engineer’s question. The flow trend illustrates the input an engineer can inspect.",
      },
      {
        name: "Context",
        title: "Ground the investigation in engineering context.",
        description: "AquaMind combines approved engineering tools with knowledge retrieved through MCP. The agent uses that context to evaluate plausible causes.",
        link: { label: "View the architecture", href: aqua.showcase },
      },
      {
        name: "Review",
        title: "Give the engineer a hypothesis to verify.",
        description: "The result presents a diagnostic hypothesis and follow-up checks for an engineer to review.",
        link: { label: "Read the case study", href: "/projects/aquamind-ai/#architecture" },
      },
      {
        name: "Verification",
        title: "572 of 572 automated tests passed.",
        description: "The documented test run verifies the agent’s software behavior. The case study also records a seven-turn execution with seven tool calls.",
        link: { label: "See the documented results", href: aqua.evidence },
      },
    ],
  },
  {
    id: "iftarbalance",
    name: "IftarBalance",
    field: "Social good · Delivery planning",
    cue: "Replan",
    intro: "Follow a dinner delivery plan through a cancellation and a confirmed handover.",
    stations: [
      {
        name: "Demand",
        title: "Three sites need 125 meals before Maghrib.",
        description: "The documented example starts with 140 meals from three providers and four volunteers. Each feasible trip must fit delivery and handling windows.",
        link: { label: "See the original scenario", href: iftar.evidence },
      },
      {
        name: "Replan",
        title: "One volunteer cancels.",
        description: "Choose who cancels to replay the documented allocation and see how the shortfall changes.",
      },
      {
        name: "Handover",
        title: "Record what reached the recipient.",
        description: "In the Volunteer A demo, dispatch puts the first 30 meals in transit. The delivery is counted when the coordinator records the handover.",
        link: { label: "Watch the handover", href: `${iftar.video}?t=110` },
      },
    ],
  },
  {
    id: "yemen-opportunity-navigator",
    name: "Yemen Opportunity Navigator",
    field: "Multilingual RAG · Education access",
    cue: "Retrieve",
    intro: "Follow a question through retrieval to the source that supports the answer.",
    stations: [
      {
        name: "Question",
        title: "When do Erasmus Mundus applications usually open?",
        description: "A real evaluation question asks when students should usually submit an application for courses starting the following academic year.",
        link: { label: "View evaluation question Q02", href: navigatorEvidence.example },
      },
      {
        name: "Retrieval",
        title: "Find the passage that answers the question.",
        description: "The hybrid retrieval and reranking run placed the expected source passage first for Q02. Across the 30-question evaluation, every expected passage appeared in the top five.",
        link: { label: "Inspect the retrieval results", href: navigatorEvidence.ranking },
      },
      {
        name: "Citation",
        title: "Usually between October and January.",
        description: "That is the application window described in the indexed European Commission source. Each programme publishes its own details.",
        link: { label: "Open the European Commission source", href: navigatorEvidence.source },
      },
    ],
  },
];

export function TraceExplorer() {
  const [routeIndex, setRouteIndex] = useState(0);
  const [stationIndex, setStationIndex] = useState(0);
  const route = routes[routeIndex];
  const station = route.stations[stationIndex];

  function selectRoute(index: number) {
    if (index === routeIndex) return;
    setRouteIndex(index);
    setStationIndex(routes[index].id === "iftarbalance" ? 1 : 0);
  }

  return (
    <div className="trace-explorer">
      <div className="trace-route-picker" role="group" aria-label="Choose a project trace">
        {routes.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={index === routeIndex} aria-controls="trace-current-route" onClick={() => selectRoute(index)}>
            <span className="trace-route-cue"><i aria-hidden="true" />{item.cue}</span>
            <span>{item.name}</span>
          </button>
        ))}
      </div>
      <div className="trace-current-route" id="trace-current-route">
        <div className="trace-route-heading">
          <div><p className="trace-label">{route.field}</p><h3>{route.name}</h3><p>{route.intro}</p></div>
          <Link className="trace-text-link" href={`/projects/${route.id}/`}>Case study <span className="trace-arrow" aria-hidden="true" /></Link>
        </div>
        <ol className="trace-stations" aria-label="Trace stages">
          {route.stations.map((entry, index) => (
            <li key={entry.name}>
              <button type="button" aria-pressed={index === stationIndex} aria-controls="trace-station-detail" onClick={() => setStationIndex(index)}>
                <span className="trace-station-track" data-reached={index <= stationIndex} aria-hidden="true"><i /></span>
                <span>{entry.name}</span>
              </button>
            </li>
          ))}
        </ol>
        <section className="trace-station-detail" id="trace-station-detail" aria-labelledby="trace-station-title">
          <div className="trace-station-copy">
            <div aria-live="polite" aria-atomic="true"><h4 id="trace-station-title">{station.title}</h4><p>{station.description}</p></div>
            {station.link && <a className="trace-text-link" href={station.link.href}>{station.link.label} <span className="trace-arrow" aria-hidden="true" /></a>}
          </div>
          {route.id === "aquamind-ai" && stationIndex === 0 && (
            <figure className="trace-evidence">
              <Image src={aqua.image} alt="Permeate flow in Train 1 stays near 37 cubic metres per hour, below its initial baseline near 45" width={594} height={304} />
              <figcaption className="trace-caption">Permeate-flow trend · AquaMind project materials</figcaption>
            </figure>
          )}
          {route.id === "iftarbalance" && stationIndex === 1 && <IftarReplay />}
        </section>
      </div>
    </div>
  );
}
