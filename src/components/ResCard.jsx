import { readerUrl } from '../data/index.js';
import { useReader } from './ui/Reader.jsx';

export const TAGS = {
  free: 'Free',
  book: 'Book',
  course: 'Course',
  video: 'Video',
  tool: 'Tool',
  pdf: 'PDF',
  audio: 'Audio',
  topic: 'Topic',
};

/* One catalogue entry: a ruled row set like a printed reading list, not a
   card. `no` is its catalogue number, e.g. "2.03". */
export default function ResCard({ item, no, flash }) {
  const read = useReader();
  const { tag, title, desc, href, linkText, links, list, listLabel = 'Books' } = item;
  const inSite = readerUrl(href);

  return (
    <article className={`entry${flash ? ' flash' : ''}`} id={item.id}>
      <p className="entry-meta">
        <span className="entry-no">{no}</span>
        <span>{TAGS[tag] || 'Entry'}</span>
        {tag === 'free' || inSite ? <span className="entry-flag">{inSite ? 'Reads here' : 'No paywall'}</span> : null}
      </p>

      <h3 className="entry-title">
        {href ? (
          inSite ? (
            <button type="button" onClick={() => read(item)}>{title}</button>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer">{title}</a>
          )
        ) : (
          title
        )}
      </h3>

      {desc && <p className="entry-desc">{desc}</p>}

      {links?.length > 0 && (
        <p className="entry-refs">
          <span>Read</span>{' '}
          {links.map((l, i) => (
            <span key={l.label}>
              {l.href ? (
                <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
              ) : (
                <cite>{l.label}</cite>
              )}
              {i < links.length - 1 ? '; ' : ''}
            </span>
          ))}
        </p>
      )}

      {list?.length > 0 && (
        <div className="entry-list">
          <h4>{listLabel}</h4>
          <ul>{list.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
      )}

      {href && (
        <p className="entry-actions">
          {inSite ? (
            <>
              <button type="button" onClick={() => read(item)}>Open in the reader</button>
              <a href={href} target="_blank" rel="noopener noreferrer">Download</a>
            </>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {linkText || 'Open'}
              <span className="ext" aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </p>
      )}
    </article>
  );
}
