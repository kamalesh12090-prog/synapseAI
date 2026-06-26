import React, { useState, useRef, useCallback, useEffect } from "react";
import { PRICING_MATRIX, computePrice } from "../data/pricingMatrix";
import { IconCheck } from "./Icons";
import "./PricingSection.css";

const CURRENCIES = ["USD", "INR", "EUR"];
const TIERS = Object.keys(PRICING_MATRIX.tiers);

export default function PricingSection() {
  // Local state only — controls the switcher UI
  const [billing, setBilling] = useState("monthly");
  const [currency, setCurrency] = useState("USD");

  // Refs to each price DOM text node — for isolated updates
  // { "starter-USD": ref, "pro-USD": ref, ... }
  const priceRefs = useRef({});

  // -------------------------------------------------------
  // PERFORMANCE ISOLATION: update ONLY text nodes
  // No parent re-render triggered for billing/currency switch
  // -------------------------------------------------------
  const updatePriceNodes = useCallback((nextCurrency, nextBilling) => {
    TIERS.forEach((tier) => {
      const key = `${tier}`;
      const el = priceRefs.current[key];
      if (el) {
        el.textContent = computePrice(tier, nextCurrency, nextBilling);
      }
    });
  }, []);

  // Initial render: set prices once
  useEffect(() => {
    updatePriceNodes(currency, billing);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleBillingToggle = useCallback((value) => {
    setBilling(value);
    updatePriceNodes(currency, value);
  }, [currency, updatePriceNodes]);

  const handleCurrencyChange = useCallback((value) => {
    setCurrency(value);
    updatePriceNodes(value, billing);
  }, [billing, updatePriceNodes]);

  return (
    <section className="pricing" id="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        <header className="section-header">
          <p className="tag-pill">Pricing</p>
          <h2 id="pricing-heading" className="section-title">
            Scale on your terms,<br />
            <span className="gradient-text">pay as you grow</span>
          </h2>
          <p className="section-sub">
            No hidden fees. No lock-in. Downgrade or cancel anytime.
          </p>
        </header>

        {/* ---- Controls row ---- */}
        <div className="pricing__controls" role="group" aria-label="Pricing options">
          {/* Billing toggle */}
          <div className="billing-toggle" role="group" aria-label="Billing cycle">
            <button
              className={`billing-toggle__btn${billing === "monthly" ? " billing-toggle__btn--active" : ""}`}
              onClick={() => handleBillingToggle("monthly")}
              aria-pressed={billing === "monthly"}
            >
              Monthly
            </button>
            <button
              className={`billing-toggle__btn${billing === "annual" ? " billing-toggle__btn--active" : ""}`}
              onClick={() => handleBillingToggle("annual")}
              aria-pressed={billing === "annual"}
            >
              Annual
              <span className="billing-toggle__badge">−20%</span>
            </button>
          </div>

          {/* Currency selector */}
          <div className="currency-select" role="group" aria-label="Currency">
            <label htmlFor="currency-dropdown" className="sr-only">Select currency</label>
            <select
              id="currency-dropdown"
              className="currency-select__dropdown"
              value={currency}
              onChange={(e) => handleCurrencyChange(e.target.value)}
              aria-label="Currency"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {PRICING_MATRIX.currencyConfig[c].symbol} {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ---- Pricing cards ---- */}
        <div className="pricing__grid" role="list">
          {TIERS.map((tierKey) => {
            const tier = PRICING_MATRIX.tiers[tierKey];
            return (
              <article
                key={tierKey}
                className={`price-card${tier.highlight ? " price-card--highlight" : ""}`}
                role="listitem"
                aria-label={`${tier.name} plan`}
              >
                {tier.highlight && (
                  <div className="price-card__badge" aria-label="Most popular plan">
                    {tier.badge}
                  </div>
                )}

                <header className="price-card__header">
                  <h3 className="price-card__name">{tier.name}</h3>
                  <p className="price-card__desc">{tier.description}</p>
                </header>

                <div className="price-card__price-row">
                  {/* This span's textContent is updated directly — isolated DOM update */}
                  <span
                    className="price-card__amount"
                    ref={(el) => { priceRefs.current[tierKey] = el; }}
                    aria-live="polite"
                    aria-label={`Price for ${tier.name}`}
                  >
                    {/* Initial value set by useEffect */}
                  </span>
                  <span className="price-card__period">/ mo</span>
                </div>

                <a
                  href={tierKey === "enterprise" ? "#contact" : "#signup"}
                  className={`btn btn--large price-card__cta${tier.highlight ? " btn--accent" : " btn--ghost"}`}
                  aria-label={`${tier.cta} for ${tier.name} plan`}
                >
                  {tier.cta}
                </a>

                <ul className="price-card__features" aria-label={`${tier.name} features`}>
                  {tier.features.map((feat) => (
                    <li key={feat} className="price-card__feature">
                      <IconCheck size={16} color={tier.highlight ? "var(--clr-accent)" : "#6C47FF"} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Enterprise footnote */}
        <p className="pricing__footnote">
          Need a custom volume deal?{" "}
          <a href="#contact" className="pricing__footnote-link">Talk to sales →</a>
        </p>
      </div>
    </section>
  );
}
