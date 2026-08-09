import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import ScrollLink from './ScrollLink.jsx';

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-top">
        <div>
          <Logo />
          <p className="about">
            A free, student-run library of learning material for quantitative finance,
            consulting, and the financial markets.
          </p>
        </div>

        <div className="footer-col">
          <h4>Divisions</h4>
          <ul>
            <li><Link to="/quant">Quant</Link></li>
            <li><Link to="/consulting">Consulting</Link></li>
            <li><Link to="/finance">Finance</Link></li>
            <li><Link to="/trade">Trade</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Library</h4>
          <ul>
            <li><Link to="/">Overview</Link></li>
            <li><Link to="/finance">Start here</Link></li>
            <li><ScrollLink id="inside">What is inside</ScrollLink></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contribute</h4>
          <ul>
            <li>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                Suggest a resource
              </a>
            </li>
            <li>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                View on GitHub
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
