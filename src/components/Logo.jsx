import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link className="logo" to="/">
      <span className="logo-mark">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 18v-6M12 18V7M18 18v-4" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </span>
      <span className="logo-word">FinTech Society</span>
    </Link>
  );
}
