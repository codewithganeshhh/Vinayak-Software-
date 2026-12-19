import { Link } from 'react-router-dom';
import { logoImage } from '../logoImage.js';

/** Lord Ganesh mark — Vinayak Software logo. */
export function LogoMark({ size = 44 }) {
  return (
    <img
      src={logoImage}
      width={size}
      height={size}
      alt="Vinayak Software logo"
      className="logo-mark"
    />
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
