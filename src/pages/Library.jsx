import { useMemo, useState } from 'react';
import ShelfReel from '../components/ShelfReel.jsx';
import { useReader } from '../components/ui/Reader.jsx';
import { DIVISIONS, readerUrl } from '../data/index.js';
import { SHELF } from '../data/shelf.js';

export default function Library() {
  const [div, setDiv] = useState('all');
  const read = useReader();
  const books = useMemo(() => (div === 'all' ? SHELF : SHELF.filter((b) => b.division === div)), [div]);
  const inSite = SHELF.filter((b) => readerUrl(b.href)).length;

  return (
    <main id="main" className="library">
      <section className="paper lib-hero">
        <div className="wrap">
          <p className="eyebrow">The reading room</p>
          <h1 className="display">
            Every book on <em>one shelf.</em>
          </h1>
          <p className="lede">
            {SHELF.length} casebooks, workbooks and books from all four divisions. {inSite} of them open right here
            in the reader; the rest link to the publisher.
          </p>
          <div className="lib-tabs" role="tablist" aria-label="Show books from">
            <button type="button" role="tab" aria-selected={div === 'all'} onClick={() => setDiv('all')}>
              All <span>{SHELF.length}</span>
            </button>
            {DIVISIONS.map((d) => {
              const n = SHELF.filter((b) => b.division === d.key).length;
              return (
                <button key={d.key} type="button" role="tab" aria-selected={div === d.key} onClick={() => setDiv(d.key)} style={{ '--deep': d.deep }}>
                  <i /> {d.title} <span>{n}</span>
                </button>
              );
            })}
          </div>
        </div>
        <ShelfReel key={div} books={books} height={620} />
      </section>

      <section className="paper lib-list">
        <div className="wrap">
          <div className="sec-head split-head">
            <div>
              <p className="eyebrow">Index</p>
              <h2>The same shelf, <em>as a list.</em></h2>
            </div>
            <p className="sec-lede">For when you already know what you are looking for.</p>
          </div>
          <ol className="lib-index">
            {books.map((b) => {
              const here = readerUrl(b.href);
              return (
                <li key={b.id}>
                  <span className="lib-spine" style={{ background: b.color }} />
                  <span className="lib-title">
                    <b>{b.fullTitle}</b>
                    <i>{b.divisionTitle} · {b.section}</i>
                  </span>
                  <span className="lib-kind mono">{b.tag === 'book' ? 'Book' : 'PDF'}</span>
                  {here ? (
                    <button type="button" className="lib-link" onClick={() => read({ ...b, title: b.fullTitle })}>
                      Read
                    </button>
                  ) : (
                    <a className="lib-link" href={b.href} target="_blank" rel="noopener noreferrer">
                      Open ↗
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </main>
  );
}
