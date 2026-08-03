import Props from './Props.jsx';

export default function PageHead({ badge, title, lede, image, alt, stats }) {
  return (
    <header className="phead">
      <Props variant="page" />
      <div className="wrap">
        <span className="badge"><span className="dot" />{badge}</span>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>

        <div className="stat-row">
          {stats.map((s) => (
            <span className="pill" key={s.label} style={{ '--c': s.color }}>
              {s.color && <i />}
              {s.label} <b>{s.value}</b>
            </span>
          ))}
        </div>

        <figure className="phead-media">
          <img src={image} alt={alt} />
        </figure>
      </div>
    </header>
  );
}
