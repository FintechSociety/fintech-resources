import { Arrow } from './Icons.jsx';

const TAG = {
  free:   { cls: 't-free',   label: 'Free' },
  book:   { cls: 't-book',   label: 'Book' },
  course: { cls: 't-course', label: 'Course' },
  video:  { cls: 't-video',  label: 'Video' },
  tool:   { cls: 't-tool',   label: 'Tool' },
  pdf:    { cls: 't-pdf',    label: 'PDF' },
  audio:  { cls: 't-audio',  label: 'Audio' },
};

function ResCard({ tag, title, desc, href, linkText }) {
  const t = TAG[tag];
  return (
    <article className="rcard">
      <span className={`tag ${t.cls}`}><i />{t.label}</span>
      <h3>{title}</h3>
      <p>{desc}</p>
      <a className="link" href={href} target="_blank" rel="noopener noreferrer">
        {linkText} <Arrow />
      </a>
    </article>
  );
}

export default function ResSection({ id, title, subtitle, items }) {
  return (
    <section className="res-block" id={id}>
      <header className="res-head">
        <h2>{title}</h2>
        <span className="count">{items.length}</span>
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
