import { projects } from "./projects";

export const traceOrder = [
  "aquamind-ai",
  "iftarbalance",
  "yemen-opportunity-navigator",
  "madinah-crowd-prediction",
  "house-price-prediction-aden",
  "yemen-opportunities-portal",
];

export const orderedTraceProjects = [...projects].sort(
  (a, b) => traceOrder.indexOf(a.slug) - traceOrder.indexOf(b.slug),
);
