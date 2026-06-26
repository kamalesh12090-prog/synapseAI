import React from "react";
import { IconStar } from "./Icons";
import "./SocialProof.css";

const LOGOS = [
  { name: "Stripe", abbr: "S" },
  { name: "Notion", abbr: "N" },
  { name: "Linear", abbr: "L" },
  { name: "Figma",  abbr: "F" },
  { name: "Vercel", abbr: "V" },
  { name: "Supabase", abbr: "SB" },
];

const TESTIMONIALS = [
  {
    quote:
      "Synapse AI replaced three separate ETL tools we were paying for. Our data team now ships pipelines in hours instead of weeks.",
    name: "Priya Ramachandran",
    role: "Head of Data, Razorpay",
    rating: 5,
  },
  {
    quote:
      "The bento of features combined with the pricing flexibility made this a no-brainer. Real-time anomaly detection alone saved us $200K last quarter.",
    name: "Marcus Chen",
    role: "CTO, DataStack Labs",
    rating: 5,
  },
  {
    quote:
      "I was skeptical about yet another automation platform. Then I saw our pipeline latency drop from 340ms to 9ms. I'm a convert.",
    name: "Léa Dupont",
    role: "Senior Engineer, Doctolib",
    rating: 5,
  },
];

export default function SocialProof() {
  return (
    <section className="social-proof" aria-labelledby="social-proof-heading">
      <div className="container">
        {/* Trusted by */}
        <div className="trusted">
          <p className="trusted__label" id="social-proof-heading">
            Trusted by engineering teams at
          </p>
          <ul className="trusted__logos" aria-label="Company logos" role="list">
            {LOGOS.map(({ name, abbr }) => (
              <li key={name} className="trusted__logo" aria-label={name}>
                <span className="trusted__logo-abbr" aria-hidden="true">{abbr}</span>
                <span className="trusted__logo-name">{name}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Metrics banner */}
        <div className="metrics-banner" role="region" aria-label="Platform metrics">
          {[
            { num: "4,000+", label: "teams worldwide" },
            { num: "99.99%", label: "uptime last 12 months" },
            { num: "10B+", label: "events processed daily" },
            { num: "< 10ms", label: "median pipeline latency" },
          ].map(({ num, label }) => (
            <div key={label} className="metrics-banner__item">
              <strong className="metrics-banner__num">{num}</strong>
              <span className="metrics-banner__label">{label}</span>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="testimonials" role="list" aria-label="Customer testimonials">
          {TESTIMONIALS.map(({ quote, name, role, rating }) => (
            <article key={name} className="testimonial" role="listitem">
              <div className="testimonial__stars" aria-label={`${rating} out of 5 stars`}>
                {Array.from({ length: rating }).map((_, i) => (
                  <IconStar key={i} size={14} />
                ))}
              </div>
              <blockquote className="testimonial__quote">
                <p>"{quote}"</p>
              </blockquote>
              <footer className="testimonial__author">
                <div className="testimonial__avatar" aria-hidden="true">
                  {name.charAt(0)}
                </div>
                <div>
                  <cite className="testimonial__name">{name}</cite>
                  <span className="testimonial__role">{role}</span>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
