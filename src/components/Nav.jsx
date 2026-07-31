import { NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Logo />
        <ul className="nav-links">
          <li><NavLink to="/" end>Overview</NavLink></li>
          <li><NavLink to="/quant">Quant</NavLink></li>
          <li><NavLink to="/consulting">Consulting</NavLink></li>
          <li><NavLink to="/finance">Finance</NavLink></li>
        </ul>
      </div>
    </nav>
  );
}
