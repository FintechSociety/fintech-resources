import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { useReader } from './ui/Reader.jsx';
import { useFontsReady, useInView, useMediaQuery } from '../lib/hooks.js';
import { readerUrl } from '../data/index.js';
import { ArrowRight } from './ui/Icons.jsx';
import Loader from './ui/Loader.jsx';

const Bookshelf = lazy(() => import('./fx/Bookshelf.jsx'));

/* The 3D shelf plus the caption bar under it. Mounts only when scrolled near,
   since building the covers takes a moment. */
export default function ShelfReel({ books, height = 600 }) {
  const ref = useRef(null);
  const near = useInView(ref, { margin: '400px' });
  const fonts = useFontsReady(['400 56px "Instrument Serif"', '500 17px "JetBrains Mono"']);
  const small = useMediaQuery('(max-width: 700px)');
  const read = useReader();
  const [sel, setSel] = useState(null);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  const open = useCallback(
    (book) => read({ ...book, title: book.fullTitle || book.title }),
    [read]
  );

  const h = small ? Math.min(height, 460) : height;

  return (
    <div className="reel" ref={ref}>
      <div className="reel-stage" style={{ height: h }}>
        {near && fonts && (
          <Suspense fallback={null}>
            <Bookshelf items={books} height={h} onSelect={setSel} onOpen={open} onClose={() => setSel(null)} onReady={onReady} />
          </Suspense>
        )}
        {/* Sits over the shelf while the covers are bound, then fades out. */}
        <div className={`reel-loader${ready ? ' done' : ''}`} aria-hidden={ready}>
          <Loader tone="light" label={`Binding ${books.length} books`} />
        </div>
      </div>

      <div className="reel-bar" aria-live="polite">
        {sel ? (
          <>
            <div className="reel-meta">
              <span className="mono" style={{ color: sel.deep }}>{sel.divisionTitle} · {sel.section}</span>
              <strong>{sel.fullTitle || sel.title}</strong>
              {sel.desc && <p>{sel.desc}</p>}
            </div>
            <button type="button" className="btn btn-dark" onClick={() => open(sel)}>
              {readerUrl(sel.href) ? (
                <>Read here <ArrowRight /></>
              ) : (
                <>Open source <ArrowRight /></>
              )}
            </button>
          </>
        ) : (
          <p className="reel-hint">
            <span className="mono">Drag</span> to travel the shelf. Click a book to pull it out,
            click again to open it.
          </p>
        )}
      </div>
    </div>
  );
}
