import { Arrow } from './Icons.jsx';

const TAG = {
  free:   { cls: 't-free',   label: 'Free' },
  book:   { cls: 't-book',   label: 'Book' },
  course: { cls: 't-course', label: 'Course' },
  video:  { cls: 't-video',  label: 'Video' },
  tool:   { cls: 't-tool',   label: 'Tool' },
  pdf:    { cls: 't-pdf',    label: 'PDF' },
  audio:  { cls: 't-audio',  label: 'Audio' },
  topic:  { cls: 't-topic',  label: 'Topic' },
};

function ResCard({ tag, title, desc, href, linkText, links, list, listLabel = 'Books' }) {
  const t = TAG[tag] || TAG.topic;
  return (
    <article className="rcard">
      <span className={`tag ${t.cls}`}><i />{t.label}</span>

      <div className="rcard-body">
        <h3>{title}</h3>
        {desc && <p>{desc}</p>}

        {links?.length > 0 && (
          <ul className="chiplist">
            {links.map((l) => (
              <li key={l.label}>
                {l.href ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                ) : (
                  <span>{l.label}</span>
                )}
              </li>
            ))}
          </ul>
        )}

        {list?.length > 0 && (
          <div className="readlist">
            <h4>{listLabel}</h4>
            <ul>{list.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        )}
      </div>

      {href && (
        <a className="link" href={href} target="_blank" rel="noopener noreferrer">
          {linkText} <Arrow />
        </a>
      )}
    </article>
  );
}

export default function ResSection({ id, title, subtitle, intro, items }) {
  return (
    <section className="res-block" id={id}>
      <header className="res-head">
        <h2>{title}</h2>
        <span className="count">{items.length}</span>
        <span className="sub">{subtitle}</span>
      </header>
      {intro && <p className="res-intro">{intro}</p>}
      <div className="res-grid">
        {items.map((item) => (
          <ResCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}
