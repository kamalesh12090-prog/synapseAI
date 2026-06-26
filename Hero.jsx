import React, { useEffect, useRef } from "react";
import { IconArrow } from "./Icons";
import "./Hero.css";

const STATS = [
  { value: "12ms", label: "avg latency" },
  { value: "99.99%", label: "uptime SLA" },
  { value: "500+", label: "integrations" },
  { value: "10B+", label: "events / day" },
];

export default function Hero() {
  const heroRef = useRef(null);

  // Parallax subtle glow on mousemove
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      hero.style.setProperty("--glow-x", `${50 + x}%`);
      hero.style.setProperty("--glow-y", `${50 + y}%`);
    };
    hero.addEventListener("mousemove", onMove);
    return () => hero.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section className="hero" ref={heroRef} aria-labelledby="hero-heading">
      {/* Ambient background */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__content">
        {/* Badge */}
        <div className="hero__badge animate-in" style={{ "--delay": "0ms" }}>
          <span className="hero__badge-dot" aria-hidden="true" />
          <span>Now in GA — Enterprise Edition 3.0</span>
        </div>

        {/* Heading */}
        <h1 id="hero-heading" className="hero__heading animate-in" style={{ "--delay": "80ms" }}>
          Your data pipeline,<br />
          <span className="gradient-text">orchestrated by AI</span>
        </h1>

        {/* Subheading */}
        <p className="hero__sub animate-in" style={{ "--delay": "160ms" }}>
          Synapse AI connects, transforms, and acts on your entire data estate in
          real time — without a single line of pipeline code.
        </p>

        {/* CTAs */}
        <div className="hero__ctas animate-in" style={{ "--delay": "220ms" }}>
          <a href="#pricing" className="btn btn--accent btn--large">
            Start for free
            <IconArrow size={18} color="#07070F" />
          </a>
          <a href="#features" className="btn btn--ghost btn--large hero__demo-btn">
            <span className="hero__play" aria-hidden="true">▶</span>
            Watch demo
          </a>
        </div>

        {/* Stats row */}
        <dl className="hero__stats animate-in" style={{ "--delay": "300ms" }}>
          {STATS.map(({ value, label }) => (
            <div key={label} className="hero__stat">
              <dt className="hero__stat-value">{value}</dt>
              <dd className="hero__stat-label">{label}</dd>
            </div>
          ))}
        </dl>

        {/* Hero visual - abstract pipeline diagram */}
        <figure className="hero__visual animate-in" style={{ "--delay": "380ms" }} aria-label="AI pipeline visualization">
          <div className="pipeline">
            {["Ingest", "Transform", "Predict", "Act"].map((step, i) => (
              <React.Fragment key={step}>
                <div className="pipeline__node" style={{ "--i": i }}>
                  <div className="pipeline__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="4" fill="currentColor" opacity="0.9"/>
                      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
                    </svg>
                  </div>
                  <span>{step}</span>
                </div>
                {i < 3 && <div className="pipeline__connector" aria-hidden="true"><div className="pipeline__pulse" /></div>}
              </React.Fragment>
            ))}
          </div>

          {/* Floating metric cards */}
          <div className="hero__float hero__float--a" aria-hidden="true">
            <div className="hero__float-label">Pipeline health</div>
            <div className="hero__float-value" style={{ color: "var(--clr-accent)" }}>● 99.9%</div>
          </div>
          <div className="hero__float hero__float--b" aria-hidden="true">
            <div className="hero__float-label">Events today</div>
            <div className="hero__float-value">2.4B</div>
          </div>
        </figure>
      </div>
    </section>
  );
}
