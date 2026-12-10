import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found page-container">
      <p className="eyebrow">404 — WRONG TURN</p>
      <h1>This page wandered <em>off.</em></h1>
      <p>Let’s get you back to the good stuff.</p>
      <Link className="button button-dark" to="/"><ArrowLeft size={17} /> Back home</Link>
    </section>
  );
}
