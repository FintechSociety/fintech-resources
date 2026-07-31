import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link className="logo" to="/">
      <span className="logo-mark">FT</span>
      <span className="logo-word">FinTech Society</span>
    </Link>
  );
}
