import React from "react";
import { IconLogo } from "./Icons";
import "./Footer.css";

const LINKS = {
  Product: ["Features", "Pricing", "Integrations", "Changelog", "Roadmap"],
  Developers: ["Docs", "API Reference", "SDKs", "Status", "GitHub"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Legal: ["Privacy", "Terms", "Security", "Cookies"],
};

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        <div className="footer__brand">
          <IconLogo height={24} />
          <p className="footer__tagline">
            The AI-native data automation platform for modern engineering teams.
          </p>
          <p className="footer__copy">© {new Date().getFullYear()} Synapse AI, Inc.</p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {Object.entries(LINKS).map(([group, links]) => (
            <div key={group} className="footer__group">
              <h4 className="footer__group-label">{group}</h4>
              <ul role="list">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="footer__link">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
