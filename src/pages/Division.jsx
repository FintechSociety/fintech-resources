import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AsciiEffect from '../components/fx/AsciiEffect.jsx';
import { asciiArt, asciiBackground } from '../components/fx/art.js';
import ResCard, { TAGS } from '../components/ResCard.jsx';
import { Counter } from '../components/ui/Motion.jsx';
import { useMediaQuery } from '../lib/hooks.js';
import { ALL, byKey, readerUrl } from '../data/index.js';
import { NEXT, PAGE_COPY } from '../data/pages.js';

function scrollToEl(el, offset = -96) {
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' });
}

/* How each division's ASCII figure sits in the header. They are diagrams
   that only make sense when seen whole, so on wide screens each is zoomed out
   and parked to the right of the title. */
const FRAMING = {
  finance: { fit: 'contain', scale: 0.7, alignX: 0.97, flowStrength: 6 },
  quant: { fit: 'contain', scale: 0.68, alignX: 0.97, flowStrength: 6 },
  consulting: { fit: 'contain', scale: 0.66, alignX: 0.97, flowStrength: 5 },
  trade: { fit: 'contain', scale: 0.78, alignX: 0.98, flowStrength: 5 },
};

function DivisionHead({ d, copy }) {
  const small = useMediaQuery('(max-width: 700px)');
  const frame = small ? { fit: 'cover', scale: 1, flowStrength: 10 } : FRAMING[d.key];
  const src = useMemo(() => asciiArt(d.key), [d.key]);
  const pdfs = d.sections.reduce((n, s) => n + s.items.filter((i) => readerUrl(i.href)).length, 0);
  return (
    <header className="dhead">
      <AsciiEffect
        className="dhead-ascii"
        imageSrc={src}
        variant="flow"
        alt=""
        aria-hidden="true"
        fontSize={small ? 7 : 9}
        brightnessBoost={2.4}
        threshold={0.05}
        backgroundColor={asciiBackground(d.key)}
        colors={['#2b302c', '#6f766f', d.color]}
        mouseRadius={180}
        mouseStrength={24}
        {...frame}
      />
      <div className="dhead-shade" aria-hidden="true" />
      <div className="wrap dhead-inner">
        <p className="eyebrow">{d.title} division</p>
        <h1 className="display">
          {copy.title[0]} <em>{copy.title[1]}</em>
        </h1>
        <p className="lede">{copy.lede}</p>
        <dl className="dstats">
          <div>
            <dt>Entries</dt>
            <dd className="dstats-n"><Counter value={d.count} /></dd>
          </div>
          {pdfs > 0 && (
            <div>
              <dt>Read in the site</dt>
              <dd className="dstats-n"><Counter value={pdfs} /></dd>
            </div>
          )}
          {copy.stats.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

export default function Division({ divisionKey }) {
  const d = byKey[divisionKey];
  const copy = PAGE_COPY[divisionKey];
  const location = useLocation();
  const [q, setQ] = useState('');
  const [tag, setTag] = useState('all');
  const [active, setActive] = useState(d.sections[0]?.id);
  const [flash, setFlash] = useState(null);

  const items = useMemo(() => ALL.filter((r) => r.division === divisionKey), [divisionKey]);
  const tagsHere = useMemo(() => {
    const c = {};
    items.forEach((r) => (c[r.tag] = (c[r.tag] || 0) + 1));
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }, [items]);

  // Section numbers stay fixed while filtering, so "2.03" always means the
  // same entry.
  const sections = useMemo(() => {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return d.sections
      .map((s, si) => ({
        ...s,
        n: si + 1,
        shown: items
          .filter((r) => r.sectionId === s.id)
          .map((r, i) => ({ ...r, no: `${si + 1}.${String(i + 1).padStart(2, '0')}` }))
          .filter((r) => {
            if (tag !== 'all' && r.tag !== tag) return false;
            if (!terms.length) return true;
            const hay = `${r.title} ${r.desc || ''} ${(r.list || []).join(' ')} ${(r.links || []).map((l) => l.label).join(' ')}`.toLowerCase();
            return terms.every((t) => hay.includes(t));
          }),
      }))
      .filter((s) => s.shown.length);
  }, [d.sections, items, q, tag]);

  const shownCount = sections.reduce((n, s) => n + s.shown.length, 0);
  const filtered = q || tag !== 'all';
  const clear = () => {
    setQ('');
    setTag('all');
  };

  // Deep links: ?r=<resource id> from search, #<section id> from elsewhere.
  useEffect(() => {
    const rid = new URLSearchParams(location.search).get('r');
    const target = rid || location.hash.slice(1);
    if (!target) return;
    clear();
    const t = setTimeout(() => {
      scrollToEl(document.getElementById(target), rid ? -160 : -96);
      if (rid) {
        setFlash(rid);
        setTimeout(() => setFlash(null), 2600);
      }
    }, 120);
    return () => clearTimeout(t);
  }, [location.search, location.hash]);

  // Scroll spy for the contents list.
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  return (
    <main id="main" className="division" style={{ '--c': d.color, '--ink': d.ink }}>
      <DivisionHead d={d} copy={copy} />

      <div className="paper catalog">
        <div className="wrap cat">
          <aside className="cat-side">
            <div className="cat-side-inner">
              <label className="cat-search">
                <span className="sr-only">Search {d.title}</span>
                <input
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={`Search ${d.title}`}
                />
              </label>

              <div className="cat-types" role="group" aria-label="Filter by type">
                <button type="button" aria-pressed={tag === 'all'} onClick={() => setTag('all')}>
                  Everything <span>{items.length}</span>
                </button>
                {tagsHere.map(([t, n]) => (
                  <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)}>
                    {TAGS[t] || t} <span>{n}</span>
                  </button>
                ))}
              </div>

              <nav className="cat-toc" aria-label="Sections">
                <h2>Contents</h2>
                <ol>
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        aria-current={active === s.id ? 'true' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToEl(document.getElementById(s.id));
                        }}
                      >
                        <span className="cat-toc-n">{s.n}</span>
                        <span className="cat-toc-t">{s.title}</span>
                        <span className="cat-toc-c">{s.shown.length}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          <div className="cat-main">
            {filtered && (
              <p className="cat-note">
                {shownCount} of {items.length} entries
                {q && <> matching <q>{q}</q></>}
                {tag !== 'all' && <> in {TAGS[tag]}</>}.{' '}
                <button type="button" onClick={clear}>Show everything</button>
              </p>
            )}

            {sections.map((s) => (
              <section className="chapter" id={s.id} key={s.id}>
                <header className="chapter-head">
                  <span className="chapter-n">{String(s.n).padStart(2, '0')}</span>
                  <div>
                    <h2>{s.title}</h2>
                    {s.subtitle && <p className="chapter-sub">{s.subtitle}</p>}
                  </div>
                  <span className="chapter-count">
                    {s.shown.length} {s.shown.length === 1 ? 'entry' : 'entries'}
                  </span>
                </header>
                {s.intro && <p className="chapter-intro">{s.intro}</p>}
                <div className="entries">
                  {s.shown.map((item) => (
                    <ResCard key={item.id} item={item} no={item.no} flash={flash === item.id} />
                  ))}
                </div>
              </section>
            ))}

            {sections.length === 0 && (
              <div className="cat-empty">
                <p>
                  Nothing in {d.title} matches <q>{q}</q>.
                </p>
                <button type="button" onClick={clear}>Show everything</button>
              </div>
            )}

            {copy.credit && (
              <p className="cat-credit">
                <span>Source note.</span> {copy.credit.before}{' '}
                <a href={copy.credit.href} target="_blank" rel="noopener noreferrer">{copy.credit.label}</a>
                {copy.credit.after.startsWith('.') ? '' : ' '}
                {copy.credit.after}
              </p>
            )}
          </div>
        </div>

        <nav className="wrap cat-next" aria-label="Other divisions">
          <h2>Continue reading</h2>
          <ul>
            {NEXT[divisionKey].map((k) => {
              const n = byKey[k];
              return (
                <li key={k} style={{ '--ink': n.ink }}>
                  <Link to={n.to}>
                    <span className="cat-next-k">{n.title}</span>
                    <span className="cat-next-d">{n.tagline}</span>
                    <span className="cat-next-c">{n.count} entries →</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </main>
  );
}
