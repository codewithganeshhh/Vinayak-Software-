import { useId } from 'react';
import { Link } from 'react-router-dom';

/** "V" monogram on an orange-to-green gradient rounded square. */
export function LogoMark({ size = 40 }) {
  const gradientId = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Vinayak Software logo"
      className="logo-mark"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f97316" />
          <stop offset="0.55" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#${gradientId})`} />
      <path
        d="M15 15 L32 49 L49 15"
        fill="none"
        stroke="#ffffff"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ onNavigate, light = false }) {
  return (
    <Link
      to="/"
      className={`logo${light ? ' logo-light' : ''}`}
      onClick={onNavigate}
      aria-label="Vinayak Software — home"
    >
      <LogoMark />
      <span className="logo-text">
        <span className="logo-name">
          Vinayak <span className="logo-text-accent">Software</span>
        </span>
        <span className="logo-tagline">Websites &amp; Business Software</span>
      </span>
    </Link>
  );
}
