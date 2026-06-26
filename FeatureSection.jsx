import React, { useState, useRef, useCallback, useEffect } from "react";
import { FEATURES } from "../data/features";
import { ICON_MAP, IconChevron } from "./Icons";
import "./FeatureSection.css";

// MOBILE BREAKPOINT — must match CSS
const MOBILE_BP = 768;

export default function FeatureSection() {
  // Shared active index — the "Context Lock" state
  const activeIndexRef = useRef(-1);
  const [bentoHover, setBentoHover] = useState(-1);
  const [accordionOpen, setAccordionOpen] = useState(-1);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= MOBILE_BP);

  // -------------------------------------------------------
  // CONTEXT LOCK: on resize past breakpoint, transfer index
  // -------------------------------------------------------
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${MOBILE_BP}px)`);

    const onBreakpoint = (e) => {
      const nowMobile = e.matches;
      setIsMobile(nowMobile);

      if (nowMobile && activeIndexRef.current >= 0) {
        // Transfer desktop hover index → accordion open index
        setAccordionOpen(activeIndexRef.current);
      }
    };

    mq.addEventListener("change", onBreakpoint);
    return () => mq.removeEventListener("change", onBreakpoint);
  }, []);

  // Bento hover handlers
  const handleBentoEnter = useCallback((id) => {
    activeIndexRef.current = id;
    setBentoHover(id);
  }, []);

  const handleBentoLeave = useCallback(() => {
    activeIndexRef.current = -1;
    setBentoHover(-1);
  }, []);

  // Accordion toggle
  const handleAccordionToggle = useCallback((id) => {
    setAccordionOpen((prev) => {
      const next = prev === id ? -1 : id;
      activeIndexRef.current = next;
      return next;
    });
  }, []);

  return (
    <section className="features" id="features" aria-labelledby="features-heading">
      <div className="container">
        <header className="section-header">
          <p className="tag-pill">Platform Features</p>
          <h2 id="features-heading" className="section-title">
            Every tool your data team<br />
            <span className="gradient-text">has always wanted</span>
          </h2>
          <p className="section-sub">
            Six core capabilities. One unified platform. Zero pipeline boilerplate.
          </p>
        </header>

        {/* ---- DESKTOP: Bento Grid ---- */}
        {!isMobile && (
          <div className="bento-grid" role="list" aria-label="Feature highlights">
            {FEATURES.map((feat) => {
              const IconComp = ICON_MAP[feat.icon];
              const isActive = bentoHover === feat.id;

              return (
                <article
                  key={feat.id}
                  className={`bento-card bento-card--${feat.size}${isActive ? " bento-card--active" : ""}`}
                  role="listitem"
                  onMouseEnter={() => handleBentoEnter(feat.id)}
                  onMouseLeave={handleBentoLeave}
                  style={{ "--accent": feat.accent }}
                  tabIndex={0}
                  onFocus={() => handleBentoEnter(feat.id)}
                  onBlur={handleBentoLeave}
                  aria-label={feat.title}
                >
                  <div className="bento-card__glow" aria-hidden="true" />
                  <header className="bento-card__header">
                    <div className="bento-card__icon" aria-hidden="true">
                      <IconComp size={24} color={feat.accent} />
                    </div>
                    <span className="tag-pill" style={{ color: feat.accent, borderColor: `${feat.accent}33`, background: `${feat.accent}11` }}>
                      {feat.tag}
                    </span>
                  </header>
                  <h3 className="bento-card__title">{feat.title}</h3>
                  <p className="bento-card__desc">{feat.description}</p>
                  <div className="bento-card__indicator" aria-hidden="true" />
                </article>
              );
            })}
          </div>
        )}

        {/* ---- MOBILE: Accordion ---- */}
        {isMobile && (
          <div className="accordion" role="list" aria-label="Feature highlights">
            {FEATURES.map((feat) => {
              const IconComp = ICON_MAP[feat.icon];
              const isOpen = accordionOpen === feat.id;

              return (
                <article
                  key={feat.id}
                  className={`accordion-item${isOpen ? " accordion-item--open" : ""}`}
                  role="listitem"
                  style={{ "--accent": feat.accent }}
                >
                  <button
                    className="accordion-item__trigger"
                    aria-expanded={isOpen}
                    aria-controls={`accordion-panel-${feat.id}`}
                    id={`accordion-btn-${feat.id}`}
                    onClick={() => handleAccordionToggle(feat.id)}
                  >
                    <span className="accordion-item__icon" aria-hidden="true">
                      <IconComp size={20} color={feat.accent} />
                    </span>
                    <span className="accordion-item__title">{feat.title}</span>
                    <span className="accordion-item__chevron">
                      <IconChevron size={18} color="var(--clr-text-muted)" up={isOpen} />
                    </span>
                  </button>

                  <div
                    id={`accordion-panel-${feat.id}`}
                    role="region"
                    aria-labelledby={`accordion-btn-${feat.id}`}
                    className="accordion-item__panel"
                    hidden={!isOpen}
                  >
                    <div className="accordion-item__body">
                      <span
                        className="tag-pill"
                        style={{ color: feat.accent, borderColor: `${feat.accent}33`, background: `${feat.accent}11` }}
                      >
                        {feat.tag}
                      </span>
                      <p>{feat.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
