import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-top">
        <div>
          <Logo />
          <p className="about">
            A student-run library of vetted learning material for quantitative finance,
            consulting, and the financial markets.
          </p>
        </div>

        <div className="footer-col">
          <h4>Divisions</h4>
          <ul>
            <li><Link to="/quant">Quant</Link></li>
            <li><Link to="/consulting">Consulting</Link></li>
            <li><Link to="/finance">Finance</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>About</h4>
          <ul>
            <li><Link to="/">Resource index</Link></li>
            <li>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                Contribute on GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} FinTech Society. Maintained by society members.</span>
        <span>All linked material belongs to its respective authors.</span>
      </div>
    </footer>
  );
}
