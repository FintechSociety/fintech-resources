export default function PageHead({ eyebrow, mark, title, lede, image, alt, meta }) {
  return (
    <header className="page-head">
      <div className="wrap page-head-inner">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <div className={`rule-mark ${mark}`} />
          <p className="lede">{lede}</p>
        </div>
        <figure className="page-figure">
          <img src={image} alt={alt} />
        </figure>
      </div>
      <div className="wrap">
        <div className="meta">
          {meta.map((m) => (
            <span key={m.label}>
              {m.label} <b>{m.value}</b>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
