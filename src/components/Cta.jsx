import { Link } from 'react-router-dom';

export default function Cta({ title, text, to, btnLabel }) {
  return (
    <section className="wrap section-callout">
      <div className="callout">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link className="btn" to={to}>{btnLabel}</Link>
      </div>
    </section>
  );
}
