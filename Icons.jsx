// All SVGs are inline — no external resources used

export const IconNeural = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <circle cx="14" cy="14" r="3.5" fill={color} opacity="0.9"/>
    <circle cx="14" cy="4" r="2" stroke={color} strokeWidth="1.5" fill="none"/>
    <circle cx="14" cy="24" r="2" stroke={color} strokeWidth="1.5" fill="none"/>
    <circle cx="4" cy="14" r="2" stroke={color} strokeWidth="1.5" fill="none"/>
    <circle cx="24" cy="14" r="2" stroke={color} strokeWidth="1.5" fill="none"/>
    <circle cx="5.5" cy="5.5" r="1.5" stroke={color} strokeWidth="1.5" fill="none"/>
    <circle cx="22.5" cy="5.5" r="1.5" stroke={color} strokeWidth="1.5" fill="none"/>
    <circle cx="5.5" cy="22.5" r="1.5" stroke={color} strokeWidth="1.5" fill="none"/>
    <circle cx="22.5" cy="22.5" r="1.5" stroke={color} strokeWidth="1.5" fill="none"/>
    <line x1="14" y1="10.5" x2="14" y2="6" stroke={color} strokeWidth="1.2" strokeOpacity="0.6"/>
    <line x1="14" y1="17.5" x2="14" y2="22" stroke={color} strokeWidth="1.2" strokeOpacity="0.6"/>
    <line x1="10.5" y1="14" x2="6" y2="14" stroke={color} strokeWidth="1.2" strokeOpacity="0.6"/>
    <line x1="17.5" y1="14" x2="22" y2="14" stroke={color} strokeWidth="1.2" strokeOpacity="0.6"/>
    <line x1="11.5" y1="11.5" x2="7" y2="7" stroke={color} strokeWidth="1.2" strokeOpacity="0.4"/>
    <line x1="16.5" y1="11.5" x2="21" y2="7" stroke={color} strokeWidth="1.2" strokeOpacity="0.4"/>
    <line x1="11.5" y1="16.5" x2="7" y2="21" stroke={color} strokeWidth="1.2" strokeOpacity="0.4"/>
    <line x1="16.5" y1="16.5" x2="21" y2="21" stroke={color} strokeWidth="1.2" strokeOpacity="0.4"/>
  </svg>
);

export const IconRealtime = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <path d="M3 14 Q8 6 14 14 Q20 22 25 14" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none"/>
    <circle cx="14" cy="14" r="2" fill={color}/>
    <path d="M21 8 L25 14 L21 20" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.6"/>
  </svg>
);

export const IconSecurity = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <path d="M14 3 L24 7 L24 14 C24 19.5 19.5 24 14 25 C8.5 24 4 19.5 4 14 L4 7 Z" stroke={color} strokeWidth="1.8" fill="none" strokeLinejoin="round"/>
    <path d="M10 14 L13 17 L18 11" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const IconIntegrations = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <rect x="3" y="3" width="8" height="8" rx="2" stroke={color} strokeWidth="1.8" fill="none"/>
    <rect x="17" y="3" width="8" height="8" rx="2" stroke={color} strokeWidth="1.8" fill="none"/>
    <rect x="3" y="17" width="8" height="8" rx="2" stroke={color} strokeWidth="1.8" fill="none"/>
    <rect x="17" y="17" width="8" height="8" rx="2" stroke={color} strokeWidth="1.8" fill="none"/>
    <line x1="11" y1="7" x2="17" y2="7" stroke={color} strokeWidth="1.5" strokeOpacity="0.6"/>
    <line x1="11" y1="21" x2="17" y2="21" stroke={color} strokeWidth="1.5" strokeOpacity="0.6"/>
    <line x1="7" y1="11" x2="7" y2="17" stroke={color} strokeWidth="1.5" strokeOpacity="0.6"/>
    <line x1="21" y1="11" x2="21" y2="17" stroke={color} strokeWidth="1.5" strokeOpacity="0.6"/>
    <circle cx="14" cy="14" r="2" fill={color} opacity="0.7"/>
  </svg>
);

export const IconAnalytics = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <polyline points="4,22 10,14 15,18 22,8" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <circle cx="22" cy="8" r="2.5" fill={color}/>
    <line x1="4" y1="24" x2="24" y2="24" stroke={color} strokeWidth="1.5" strokeOpacity="0.4"/>
    <line x1="4" y1="4" x2="4" y2="24" stroke={color} strokeWidth="1.5" strokeOpacity="0.4"/>
  </svg>
);

export const IconCollab = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <circle cx="9" cy="10" r="4" stroke={color} strokeWidth="1.8" fill="none"/>
    <circle cx="19" cy="10" r="4" stroke={color} strokeWidth="1.8" fill="none"/>
    <path d="M3 24 C3 20 5.5 17 9 17 C11 17 12.8 17.9 14 19.3 C15.2 17.9 17 17 19 17 C22.5 17 25 20 25 24" stroke={color} strokeWidth="1.8" strokeLinecap="round" fill="none"/>
  </svg>
);

export const IconCheck = ({ size = 16, color = "#00F5C4" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="7" fill={color} fillOpacity="0.15"/>
    <path d="M5 8 L7 10 L11 6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const IconChevron = ({ size = 18, color = "currentColor", up = false }) => (
  <svg
    width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true"
    style={{ transform: up ? "rotate(180deg)" : "rotate(0deg)", transition: "transform var(--ease-layout)" }}
  >
    <path d="M4.5 6.75 L9 11.25 L13.5 6.75" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const IconLogo = ({ height = 28 }) => (
  <svg height={height} viewBox="0 0 120 28" fill="none" aria-label="Synapse AI logo">
    <circle cx="14" cy="14" r="5" fill="#6C47FF"/>
    <circle cx="14" cy="3" r="2.5" fill="#00F5C4"/>
    <circle cx="14" cy="25" r="2.5" fill="#00F5C4" opacity="0.6"/>
    <circle cx="3" cy="14" r="2.5" fill="#00F5C4" opacity="0.6"/>
    <circle cx="25" cy="14" r="2.5" fill="#00F5C4" opacity="0.8"/>
    <line x1="14" y1="8" x2="14" y2="5.5" stroke="#00F5C4" strokeWidth="1.5"/>
    <line x1="14" y1="20" x2="14" y2="22.5" stroke="#00F5C4" strokeWidth="1.5" opacity="0.6"/>
    <line x1="8" y1="14" x2="5.5" y2="14" stroke="#00F5C4" strokeWidth="1.5" opacity="0.6"/>
    <line x1="20" y1="14" x2="22.5" y2="14" stroke="#00F5C4" strokeWidth="1.5" opacity="0.8"/>
    <text x="34" y="19" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="16" fill="#FFFFFF" letterSpacing="-0.5">Synapse</text>
    <text x="101" y="19" fontFamily="Space Grotesk, sans-serif" fontWeight="400" fontSize="16" fill="#6C47FF">AI</text>
  </svg>
);

export const IconStar = ({ size = 16, color = "#FFB84D" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill={color} aria-hidden="true">
    <path d="M8 1 L9.8 6H15L10.6 9.2 L12.4 14.2 L8 11 L3.6 14.2 L5.4 9.2 L1 6 H6.2Z"/>
  </svg>
);

export const IconArrow = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8 H13 M9 4 L13 8 L9 12" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Map feature icon key → component
export const ICON_MAP = {
  neural:       IconNeural,
  realtime:     IconRealtime,
  security:     IconSecurity,
  integrations: IconIntegrations,
  analytics:    IconAnalytics,
  collab:       IconCollab,
};
