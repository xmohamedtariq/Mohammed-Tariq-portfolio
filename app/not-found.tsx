import Link from "next/link";
import { TraceFooter, TraceHeader } from "../components/TraceFrame";

export default function NotFound() {
  return (
    <div className="trace-site">
      <TraceHeader />
      <main id="main-content" className="trace-wrap trace-missing">
        <p className="trace-label">404</p>
        <h1>Page not found<span>.</span></h1>
        <Link className="trace-primary" href="/">Back to portfolio <span className="trace-arrow" aria-hidden="true" /></Link>
      </main>
      <TraceFooter />
    </div>
  );
}
