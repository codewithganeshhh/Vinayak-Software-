import { Link } from 'react-router-dom';

/** Simple "V" monogram: two strokes and a marigold point. */
export function LogoMark({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Vinayak Software logo"
      className="logo-mark"
    >
      <rect width="64" height="64" rx="10" fill="currentColor" className="logo-mark-bg" />
      <path
        d="M16 16 L32 48 L48 16"
        fill="none"
        stroke="#faf6ef"
        strokeWidth="6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <circle cx="48" cy="48" r="4" fill="#c67b2e" />
    </svg>
  );
}

export default function Logo({ onNavigate }) {
  return (
    <Link to="/" className="logo" onClick={onNavigate} aria-label="Vinayak Software — home">
      <LogoMark />
      <span className="logo-text">
        Vinayak <span className="logo-text-light">Software</span>
      </span>
    </Link>
  );
}
