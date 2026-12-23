import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLockScroll } from '../../lib/hooks.js';
import { readerUrl } from '../../data/index.js';
import { Close, External } from './Icons.jsx';

/* One PDF reader for the whole site. Anything can call open(resource); if the
   link cannot be framed (most third-party sites refuse) it opens in a new tab
   instead, so callers never have to check first. */

const ReaderCtx = createContext(null);

export function ReaderProvider({ children }) {
  const [doc, setDoc] = useState(null);
  const closeRef = useRef(null);
  useLockScroll(!!doc);

  const open = useCallback((item) => {
    const src = readerUrl(item.href);
    if (!src) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }
    setDoc({ ...item, src });
  }, []);

  const close = useCallback(() => setDoc(null), []);

  useEffect(() => {
    if (!doc) return;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doc, close]);

  return (
    <ReaderCtx.Provider value={open}>
      {children}
      {doc && (
        <div className="reader-backdrop" role="dialog" aria-modal="true" aria-label={`Reading ${doc.title}`} onClick={close}>
          <div className="reader" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
            <div className="reader-bar">
              <div className="reader-title">
                <span className="mono" style={{ color: doc.color }}>{doc.divisionTitle}</span>
                <strong>{doc.title}</strong>
              </div>
              <div className="reader-actions">
                <a className="btn btn-ghost btn-sm" href={doc.href} target="_blank" rel="noopener noreferrer">
                  New tab <External />
                </a>
                <button ref={closeRef} type="button" className="icon-btn" aria-label="Close reader" onClick={close}>
                  <Close />
                </button>
              </div>
            </div>
            <iframe title={doc.title} src={doc.src} className="reader-frame" />
          </div>
        </div>
      )}
    </ReaderCtx.Provider>
  );
}

export const useReader = () => useContext(ReaderCtx);
