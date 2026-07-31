import Arrow from './Arrow.jsx';

const TAG = {
  free:   { cls: 't-free',   label: 'Free' },
  book:   { cls: 't-book',   label: 'Book' },
  course: { cls: 't-course', label: 'Course' },
  video:  { cls: 't-video',  label: 'Video' },
  tool:   { cls: 't-tool',   label: 'Tool' },
};

function ResCard({ tag, title, desc, href, linkText }) {
  const t = TAG[tag];
  return (
    <article className="res-card">
      <span className={`tag ${t.cls}`}>{t.label}</span>
      <h3>{title}</h3>
      <p>{desc}</p>
      <a className="link" href={href} target="_blank" rel="noopener noreferrer">
        {linkText} <Arrow />
      </a>
    </article>
  );
}

export default function ResSection({ num, title, subtitle, items }) {
  return (
    <section className="res-block">
      <header className="res-head">
        <span className="num">{num}</span>
        <h2>{title}</h2>
        <span className="sub">{subtitle}</span>
      </header>
      <div className="res-grid">
        {items.map((item) => (
          <ResCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}
