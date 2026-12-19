/**
 * Hand-drawn inline SVG icons — plain strokes, no icon font, no emoji.
 * Each takes a className so pages can size/colour it.
 */

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

function makeIcon(paths) {
  return function Icon({ className }) {
    return (
      <svg {...base} className={className}>
        {paths}
      </svg>
    );
  };
}

export const ArrowRight = makeIcon(
  <>
    <path d="M4 12h15" />
    <path d="M13 6l6 6-6 6" />
  </>,
);

export const ArrowUpRight = makeIcon(
  <>
    <path d="M6 18L18 6" />
    <path d="M9 6h9v9" />
  </>,
);

export const ChevronDown = makeIcon(<path d="M5 9l7 7 7-7" />);

export const CheckIcon = makeIcon(<path d="M4.5 12.5l5 5L19.5 7" />);

export const BrowserIcon = makeIcon(
  <>
    <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
    <path d="M3 9h18" />
    <circle cx="6.2" cy="6.8" r="0.5" fill="currentColor" />
    <circle cx="9" cy="6.8" r="0.5" fill="currentColor" />
    <path d="M6.5 13h7M6.5 16h10" />
  </>,
);

export const AppIcon = makeIcon(
  <>
    <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
  </>,
);

export const DashboardIcon = makeIcon(
  <>
    <path d="M4 20V10M10 20V4.5M16 20v-8M21 20H3" />
  </>,
);

export const CareIcon = makeIcon(
  <>
    <path d="M20.5 12a8.5 8.5 0 1 1-2.5-6" />
    <path d="M20.8 3.8v4.4h-4.4" />
    <path d="M12 8.5V12l2.5 1.6" />
  </>,
);

export const CodeIcon = makeIcon(
  <>
    <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
  </>,
);

export const CartIcon = makeIcon(
  <>
    <circle cx="9.5" cy="20" r="1.4" />
    <circle cx="17.5" cy="20" r="1.4" />
    <path d="M2.5 3.5h2.2l2.6 12h10.4l2-8.5H6" />
  </>,
);

export const ShieldIcon = makeIcon(
  <>
    <path d="M12 3l7 2.6v5.2c0 4.6-3 8.3-7 10.2-4-1.9-7-5.6-7-10.2V5.6z" />
    <path d="M9 11.8l2.2 2.2L15.4 9.6" />
  </>,
);

export const UsersIcon = makeIcon(
  <>
    <circle cx="9" cy="8.5" r="3.5" />
    <path d="M3 20c.6-3.4 3-5 6-5s5.4 1.6 6 5" />
    <path d="M15.5 5.6a3.5 3.5 0 0 1 0 5.8M17.8 15.3c1.8.6 2.9 2 3.2 4.2" />
  </>,
);

export const ClockIcon = makeIcon(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </>,
);

export const RocketIcon = makeIcon(
  <>
    <path d="M12 15c5-3.2 7.5-8.3 7.5-12.5C15.3 2.5 10.2 5 7 10l-3.5 1L5 12.5 3.5 14 7 15.5z" />
    <circle cx="13.5" cy="8.5" r="1.8" />
    <path d="M5 15c-1 1.8-1.3 4.5-1.3 6 1.5 0 4.2-.3 6-1.3" />
  </>,
);

export const GlobeIcon = makeIcon(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5s1.2-6.2 3.6-8.5z" />
  </>,
);

export const SearchIcon = makeIcon(
  <>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5L21 21" />
  </>,
);

export const MessageIcon = makeIcon(
  <>
    <path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z" />
    <path d="M8.5 11h7M8.5 14.5h4" />
  </>,
);

export const HeartIcon = makeIcon(
  <path d="M12 20.5S3.5 15.4 3.5 9.6A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.5 2.9c0 5.8-8.5 10.9-8.5 10.9z" />,
);

export const TargetIcon = makeIcon(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.8" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" />
  </>,
);

export const EyeIcon = makeIcon(
  <>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="3" />
  </>,
);

export const SparkIcon = makeIcon(
  <path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4zM19 16.5l.8 2.2 2.2.8-2.2.8L19 22.5l-.8-2.2-2.2-.8 2.2-.8z" />,
);

export const MailIcon = makeIcon(
  <>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </>,
);

export const PhoneIcon = makeIcon(
  <path d="M5.5 3.5h3l1.8 4.6-2.3 1.8a13.5 13.5 0 0 0 5.6 5.6l1.8-2.3 4.6 1.8v3a2 2 0 0 1-2.1 2A17.5 17.5 0 0 1 3.5 5.6a2 2 0 0 1 2-2.1z" />,
);

export const PinIcon = makeIcon(
  <>
    <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 12 3.5 6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.3" />
  </>,
);

export const GithubIcon = makeIcon(
  <path d="M9 19.5c-4.5 1.4-4.5-2.2-4.5-2.2-.6-1.5-1.5-1.9-1.5-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 .9 2 .9 1.2 2 3.1 1.4 3.9 1.1.1-.9.5-1.4.8-1.8-3-.3-6.1-1.5-6.1-6.6 0-1.5.5-2.7 1.4-3.6-.1-.3-.6-1.7.1-3.5 0 0 1.1-.4 3.7 1.4a12.6 12.6 0 0 1 6.6 0c2.6-1.8 3.7-1.4 3.7-1.4.7 1.8.2 3.2.1 3.5.9.9 1.4 2.1 1.4 3.6 0 5.1-3.1 6.3-6.1 6.6.5.4.9 1.2.9 2.5v3.7c0 .4.3.7.7.5A12 12 0 0 0 21 12a12 12 0 0 0-12-12 12 12 0 0 0-12 12c0 5.3 3.4 9.8 8.1 11.4.6.1.8-.3.8-.6v-3.3z" transform="scale(0.92) translate(1 0)" />,
);

export const LinkedinIcon = makeIcon(
  <>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
    <path d="M8 10.5V17M8 7.2v.1M11.5 17v-3.4a2.4 2.4 0 0 1 4.8 0V17" />
  </>,
);

export const InstagramIcon = makeIcon(
  <>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="3.8" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </>,
);
