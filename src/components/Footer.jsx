import { Link } from 'react-router-dom';
import { DIVISIONS, TOTAL } from '../data/index.js';
import { openSearch } from './ui/CommandPalette.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-about">
            <p className="eyebrow">FinTech Society · Resource Hub</p>
            <p>
              A student-run library of {TOTAL} resources for quantitative finance, consulting,
              finance and the markets. Every entry was read by a member before it was listed.
            </p>
          </div>

          <div className="footer-col">
            <h4>Divisions</h4>
            <ul>
              {DIVISIONS.map((d) => (
                <li key={d.key}>
                  <Link to={d.to}>{d.title} <span className="mono">{d.count}</span></Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Library</h4>
            <ul>
              <li><Link to="/">Overview</Link></li>
              <li><Link to="/library">Reading room</Link></li>
              <li><button type="button" className="linklike" onClick={openSearch}>Search everything</button></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>

        <p className="footer-mark" aria-hidden="true">
          FinTech <em>Society</em>
        </p>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} FinTech Society. Maintained by society members.</span>
        </div>
      </div>
    </footer>
  );
}
