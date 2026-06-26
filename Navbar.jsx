import React, { useState, useEffect } from "react";
import { IconLogo } from "./Icons";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar${scrolled ? " navbar--scrolled" : ""}`} role="banner">
      <nav className="navbar__inner container" aria-label="Main navigation">
        <a href="/" aria-label="Synapse AI home" className="navbar__logo">
          <IconLogo height={26} />
        </a>

        <ul className={`navbar__links${menuOpen ? " navbar__links--open" : ""}`} role="list">
          {["Features", "Pricing", "Integrations", "Docs"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="navbar__link"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <a href="#pricing" className="btn btn--ghost">Sign in</a>
          <a href="#pricing" className="btn btn--primary">Get Started</a>
        </div>

        <button
          className={`navbar__burger${menuOpen ? " open" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </nav>
    </header>
  );
}
