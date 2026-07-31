import { Link } from 'react-router-dom';
import { Arrow } from './Icons.jsx';

export default function Cta({ title, text, to, btnLabel }) {
  return (
    <section className="wrap section">
      <div className="cta">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className="btn btn-light" to={to}>
          {btnLabel} <Arrow />
        </Link>
      </div>
    </section>
  );
}
