/**
 * Hand-drawn inline SVG icons — plain strokes, no icon font, no emoji.
 * Each takes a className so pages can size/colour it.
 */

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

export function ArrowRight({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M6 18L18 6" />
      <path d="M9 6h9v9" />
    </svg>
  );
}

export function BrowserIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M3 9h18" />
      <circle cx="6.2" cy="6.8" r="0.4" fill="currentColor" />
      <circle cx="9" cy="6.8" r="0.4" fill="currentColor" />
      <path d="M6.5 13h7M6.5 16h10" />
    </svg>
  );
}

export function AppIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function DashboardIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M4 20V9.5M10 20V4.5M16 20v-8M21 20H3" />
      <path d="M4 9.5h0M10 4.5h0M16 12h0" />
    </svg>
  );
}

export function CareIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M20.5 12a8.5 8.5 0 1 1-2.5-6" />
      <path d="M20.8 3.8v4.4h-4.4" />
      <path d="M12 8.5V12l2.5 1.6" />
    </svg>
  );
}

export function CheckIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M4.5 12.5l5 5L19.5 7" />
    </svg>
  );
}

export function MailIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </svg>
  );
}

export function PhoneIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M5.5 3.5h3l1.8 4.6-2.3 1.8a13.5 13.5 0 0 0 5.6 5.6l1.8-2.3 4.6 1.8v3a2 2 0 0 1-2.1 2A17.5 17.5 0 0 1 3.5 5.6a2 2 0 0 1 2-2.1z" />
    </svg>
  );
}

export function PinIcon({ className }) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 12 3.5 6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}
