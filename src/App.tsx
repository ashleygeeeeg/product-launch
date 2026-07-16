import { useState, type FormEvent } from "react";
import "./App.css";

const FEATURES = [
  {
    title: "Ship in hours",
    body: "Vite + React + TypeScript, ready for Vercel or any static host.",
  },
  {
    title: "Own the story",
    body: "Edit copy, colors, and layout in one place — no CMS required to start.",
  },
  {
    title: "Grow later",
    body: "Wire the waitlist form to your API, email tool, or database when you are ready.",
  },
] as const;

export default function App() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "done">("idle");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("done");
    // TODO: POST to your backend or service (e.g. Formspree, Resend, your API)
    console.log("waitlist:", email.trim());
  }

  return (
    <div className="page">
      <header className="nav">
        <div className="logo">
          Pulse<span>.</span>
        </div>
        <button type="button" className="nav-cta" onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}>
          Get early access
        </button>
      </header>

      <main className="hero">
        <span className="eyebrow">Product launch kit</span>
        <h1>
          Turn your idea into a <em>live</em> product page
        </h1>
        <p className="lead">
          A polished landing template you can fork, customize, and deploy. Built for founders who want to validate before they overbuild.
        </p>

        <form id="waitlist" className="waitlist" onSubmit={onSubmit}>
          <input
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            required
            aria-label="Email address"
          />
          <button type="submit">Join waitlist</button>
        </form>
        <p className={`hint ${status === "done" ? "success" : ""}`}>
          {status === "done" ? "Thanks — hook this form to your API when you deploy." : "No spam. Replace this with your real signup flow."}
        </p>

        <section className="features" aria-label="Features">
          {FEATURES.map((f) => (
            <article key={f.title} className="card">
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="footer">Pushed from Grok · MIT-style use — customize freely</footer>
    </div>
  );
}
