import { Link } from 'react-router-dom';
import { logoImage, logoNavbar, logoFooter } from '../logoImage.js';

/** Lord Ganesh mark only — used where a square icon fits. */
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

/** Full logo: Ganesh mark + "Vinayak Software" name + tagline, as one image. */
export default function Logo({ onNavigate, light = false }) {
  return (
    <Link
      to="/"
      className={`logo${light ? ' logo-light' : ''}`}
      onClick={onNavigate}
      aria-label="Vinayak Software — home"
    >
      <img
        src={light ? logoFooter : logoNavbar}
        alt="Vinayak Software — Websites & Business Software"
        className="logo-lockup"
      />
    </Link>
  );
}
