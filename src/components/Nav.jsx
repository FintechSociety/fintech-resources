import { NavLink, Link } from 'react-router-dom';
import Logo from './Logo.jsx';

const LINKS = [
  { to: '/', label: 'Overview', end: true },
  { to: '/quant', label: 'Quant' },
  { to: '/consulting', label: 'Consulting' },
  { to: '/finance', label: 'Finance' },
  { to: '/trade', label: 'Trade' },
];

export default function Nav() {
  // Clicking the link for the page you are already on does not change the
  // route, so ScrollToTop never fires. Reset here as well.
  const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Logo />
        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} onClick={toTop}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link className="btn btn-dark btn-sm" to="/finance" onClick={toTop}>
          Start learning
        </Link>
      </div>
    </nav>
  );
}
