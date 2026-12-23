import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ALL, DIVISIONS } from '../../data/index.js';
import { useLockScroll } from '../../lib/hooks.js';
import { ArrowRight, Search } from './Icons.jsx';

/* Site-wide search over every resource. Opens with Ctrl/Cmd+K, "/", or
   openSearch() from anywhere. Results jump to the card on its division page. */

export const openSearch = () => window.dispatchEvent(new Event('fs:search'));

const PAGES = [
  ...DIVISIONS.map((d) => ({ id: `page-${d.key}`, page: true, title: d.title, desc: d.tagline, to: d.to, color: d.color })),
  { id: 'page-library', page: true, title: 'Reading room', desc: 'Every PDF on one 3D shelf.', to: '/library', color: '#c4f7e0' },
];

function score(item, terms) {
  const title = item.title.toLowerCase();
  const hay = `${title} ${item.desc || ''} ${item.section || ''} ${item.divisionTitle || ''} ${item.tag || ''}`.toLowerCase();
  let s = 0;
  for (const t of terms) {
    if (!hay.includes(t)) return 0;
    s += title.startsWith(t) ? 6 : title.includes(t) ? 3 : 1;
  }
  return s;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const navigate = useNavigate();
  useLockScroll(open);

  useEffect(() => {
    const show = () => setOpen(true);
    const onKey = (e) => {
      const typing = /input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener('fs:search', show);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('fs:search', show);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ('');
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const results = useMemo(() => {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return PAGES;
    const pages = PAGES.filter((p) => terms.every((t) => p.title.toLowerCase().includes(t)));
    const hits = ALL.map((r) => [score(r, terms), r])
      .filter(([s]) => s > 0)
      .sort((a, b) => b[0] - a[0])
      .slice(0, 40)
      .map(([, r]) => r);
    return [...pages, ...hits];
  }, [q]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const go = (r) => {
    setOpen(false);
    if (!r) return;
    navigate(r.page ? r.to : `/${r.division}?r=${encodeURIComponent(r.id)}`);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') setOpen(false);
    else if (e.key === 'ArrowDown') setActive((a) => Math.min(results.length - 1, a + 1));
    else if (e.key === 'ArrowUp') setActive((a) => Math.max(0, a - 1));
    else if (e.key === 'Enter') go(results[active]);
    else return;
    e.preventDefault();
  };

  if (!open) return null;

  return (
    <div className="palette-backdrop" onClick={() => setOpen(false)}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Search the library" onClick={(e) => e.stopPropagation()}>
        <div className="palette-input">
          <Search size={18} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={`Search ${ALL.length} resources…`}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[active] ? `pal-${results[active].id}` : undefined}
          />
          <kbd>esc</kbd>
        </div>
        <ul id="palette-list" ref={listRef} className="palette-list" role="listbox" data-lenis-prevent>
          {!q && <li className="palette-label">Jump to</li>}
          {results.map((r, i) => (
            <li
              key={r.id}
              id={`pal-${r.id}`}
              role="option"
              aria-selected={i === active}
              className="palette-item"
              onMouseMove={() => setActive(i)}
              onClick={() => go(r)}
            >
              <span className="palette-dot" style={{ background: r.color }} />
              <span className="palette-text">
                <b>{r.title}</b>
                <i>{r.page ? r.desc : `${r.divisionTitle} · ${r.section}`}</i>
              </span>
              {!r.page && <span className="palette-tag">{r.tag}</span>}
              <ArrowRight />
            </li>
          ))}
          {results.length === 0 && <li className="palette-empty">Nothing matches “{q}”. Try a topic, like options or guesstimates.</li>}
        </ul>
        <div className="palette-foot mono">
          <span>↑↓ to move</span>
          <span>↵ to open</span>
        </div>
      </div>
    </div>
  );
}
