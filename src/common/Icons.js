import React from "react";

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const Social = ({ children }) => (
  <g transform="translate(12 12) scale(1.25) translate(-12 -12)">{children}</g>
);

const paths = {
  home: (
    <g {...line}>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10v10h5v-6h4v6h5V10" />
    </g>
  ),
  user: (
    <g {...line}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </g>
  ),
  code: (
    <g {...line}>
      <rect x="3" y="4" width="18" height="16" rx="1" />
      <path d="M3 8h18M10 12l-2 2 2 2M14 12l2 2-2 2" />
    </g>
  ),
  work: (
    <g {...line}>
      <rect x="3" y="7" width="18" height="13" rx="1" />
      <path d="M9 7V4h6v3M3 12h18M11 12v2h2v-2" />
    </g>
  ),
  edu: (
    <g {...line}>
      <path d="M2 9l10-5 10 5-10 5z" />
      <path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6" />
    </g>
  ),
  projects: (
    <g {...line}>
      <rect x="3" y="4" width="18" height="12" rx="1" />
      <path d="M10 8l4 2-4 2zM8 20h8M12 16v4" />
    </g>
  ),
  portfolio: (
    <g {...line}>
      <rect x="3" y="5" width="18" height="15" rx="1" />
      <path d="M3 9h18M7 13h6M7 16h10" />
    </g>
  ),
  /* the four social icons are solid and share one height: each one is
     drawn from y=4 to y=20, then <Social> scales it to y=2..22 so all four
     are the same height and line up evenly in a row */
  mail: (
    <Social>
      <path
        fill="currentColor"
        d="M2.5 7a3 3 0 013-3h13a3 3 0 013 3v.3L12 13.5 2.5 7.3zM2.5 9.4l9.5 6.2 9.5-6.2V17a3 3 0 01-3 3h-13a3 3 0 01-3-3z"
      />
    </Social>
  ),
  /* outline envelope for the Contact link in the nav, to match the
     other nav icons */
  contact: (
    <g {...line}>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M3 7l9 6 9-6" />
    </g>
  ),
  menu: (
    <g {...line} strokeWidth="2">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </g>
  ),
  close: (
    <g {...line} strokeWidth="2">
      <path d="M6 6l12 12M18 6L6 18" />
    </g>
  ),
  linkedin: (
    <Social>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M7 4h10a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3zM9.15 8a1.15 1.15 0 11-2.3 0 1.15 1.15 0 012.3 0zM7 10.5h2V17H7zM10.5 10.5h2v.9c.4-.6 1.2-1.1 2.2-1.1 1.7 0 2.8 1.1 2.8 3.1V17h-2v-3.4c0-1-.4-1.6-1.3-1.6-.9 0-1.7.6-1.7 1.8V17h-2z"
      />
    </Social>
  ),
  github: (
    <Social>
      <path
        fill="currentColor"
        transform="translate(12 12) scale(0.684) translate(-12 -12)"
        d="M12 .3a12 12 0 00-3.8 23.38c.6.12.83-.26.83-.57v-2.04c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 016 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 011.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.69.82.57A12 12 0 0012 .3"
      />
    </Social>
  ),
  instagram: (
    <Social>
      <g fill="currentColor">
        <path
          fillRule="evenodd"
          d="M8.5 4h7A4.5 4.5 0 0120 8.5v7a4.5 4.5 0 01-4.5 4.5h-7A4.5 4.5 0 014 15.5v-7A4.5 4.5 0 018.5 4zM16.2 12a4.2 4.2 0 11-8.4 0 4.2 4.2 0 018.4 0zM17.4 7.6a1 1 0 11-2 0 1 1 0 012 0z"
        />
        <circle cx="12" cy="12" r="2.6" />
      </g>
    </Social>
  ),
  /* small icons on the project folders */
  database: (
    <g {...line}>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </g>
  ),
  react: (
    <g fill="none" stroke="currentColor" strokeWidth="1.4">
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </g>
  ),
  chart: (
    <g {...line}>
      <rect x="3" y="4" width="18" height="14" rx="1" />
      <path d="M7 14l3-3 3 2 4-5" />
    </g>
  ),
  brackets: (
    <g {...line} strokeWidth="1.8">
      <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
    </g>
  ),
  briefcase: (
    <g {...line}>
      <rect x="3" y="7" width="18" height="13" rx="1" />
      <path d="M9 7V4h6v3M3 12h18" />
    </g>
  ),
  globe: (
    <g {...line}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
    </g>
  ),
  pen: (
    <g {...line}>
      <path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3" />
    </g>
  ),
  swatch: (
    <g {...line}>
      <circle cx="8" cy="9" r="3.2" />
      <circle cx="16" cy="9" r="3.2" />
      <circle cx="12" cy="16" r="3.2" />
    </g>
  ),
};

export const Icon = ({ name, className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    {paths[name]}
  </svg>
);

/* larger outline drawings for the "What I do" cards */
const service = {
  web: (
    <>
      <rect x="6" y="10" width="52" height="36" rx="2" />
      <path d="M24 56h16M32 46v10M6 18h52M26 26l-6 6 6 6M38 26l6 6-6 6M34 24l-4 16" />
    </>
  ),
  live: (
    <>
      <rect x="6" y="12" width="52" height="34" rx="2" />
      <path d="M12 38l10-10 8 6 10-14 12 12M24 56h16M32 46v10" />
      <circle cx="52" cy="12" r="6" fill="currentColor" stroke="none" />
    </>
  ),
  test: (
    <>
      <rect x="12" y="8" width="40" height="50" rx="2" />
      <path d="M24 8V6h16v2M20 22l4 4 8-8M36 22h10M20 36l4 4 8-8M36 36h10M20 50h26" />
    </>
  ),
  design: (
    <>
      <rect x="6" y="8" width="52" height="38" rx="2" />
      <rect x="12" y="14" width="16" height="12" />
      <path d="M24 56h16M32 46v10M34 16h18M34 22h12M12 34h40M12 40h26" />
    </>
  ),
};

export const ServiceIcon = ({ name }) => (
  <svg
    viewBox="0 0 64 64"
    className="mx-auto mb-4 mt-1 block h-12 w-12 sm:mb-6 sm:mt-1.5 sm:h-16 sm:w-16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {service[name]}
  </svg>
);
