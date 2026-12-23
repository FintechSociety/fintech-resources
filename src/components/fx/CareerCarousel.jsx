import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { createCarousel } from './carouselScene.js';
import { TRACKS } from '../../data/tracks.js';
import { byKey } from '../../data/index.js';
import { useFontsReady, useLockScroll, useReducedMotion } from '../../lib/hooks.js';
import { ArrowRight, ArrowLeft, Close } from '../ui/Icons.jsx';

// HTML half of the transition (the WebGL half lives in carouselScene).
const GROW_MS = 520;
const SHRINK_MS = 460;

const px = (n) => `${Math.max(0, n).toFixed(1)}px`;

/* clip-path that crops the full-size panel down to rect r (viewport px). */
function insetFor(r, P) {
  return `inset(${px(r.top - P.top)} ${px(P.right - (r.left + r.width))} ${px(P.bottom - (r.top + r.height))} ${px(r.left - P.left)} round 18px)`;
}

export default function CareerCarousel() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const panelRef = useRef(null);
  const shadeRef = useRef(null);
  const busy = useRef(false);
  // A close asked for mid-open runs as soon as the opening finishes.
  const pendingClose = useRef(false);
  const closeFn = useRef(null);
  const closeRef = useRef(null);
  const sceneRef = useRef(null);
  const fromRef = useRef(null);
  const artUrls = useRef([]);
  const previewUrls = useRef([]);
  const [open, setOpen] = useState(null);
  const [front, setFront] = useState(0);
  const [failed, setFailed] = useState(false);
  const fonts = useFontsReady(['italic 100px "Instrument Serif"', '500 40px "Hanken Grotesk"', '500 24px "JetBrains Mono"']);
  const reduced = useReducedMotion();
  useLockScroll(open !== null);

  /* Opening happens in two halves, like the reference:
     1. In WebGL the card itself glides to the centre, grows to fill the
        carousel, unbends and fades to paper while its neighbours step aside.
     2. The HTML panel (same paper colour) appears exactly over that card and
        grows to full screen while its content fades in.
     Because both are the same flat paper at the handoff, the seam is
     invisible. Closing runs the same two halves backwards. */
  const openCard = useCallback((i) => {
    const scene = sceneRef.current;
    const panel = panelRef.current;
    if (!scene || !panel || busy.current) return;
    busy.current = true;
    pendingClose.current = false;
    // i is a card; two cards share each track.
    const t = scene.cardTrack(i);
    if (!artUrls.current[t]) artUrls.current[t] = scene.arts[t].toDataURL('image/jpeg', 0.86);
    if (!previewUrls.current[t]) previewUrls.current[t] = scene.previews[t].toDataURL('image/jpeg', 0.82);
    setOpen(t);

    scene.open(i, () => {
      // The backdrop waits for the handoff: it sits above the canvas, so
      // showing it earlier would muddy the card while it whitens.
      shadeRef.current?.classList.add('show');
      const from = scene.openRect();
      fromRef.current = from;
      const P = panel.getBoundingClientRect();
      panel.classList.remove('closing');
      panel.style.transition = 'none';
      panel.style.clipPath = insetFor(from, P);
      panel.style.visibility = 'visible';
      void panel.offsetWidth;
      panel.style.transition = '';
      requestAnimationFrame(() => {
        panel.style.clipPath = `inset(0px 0px 0px 0px round ${window.innerWidth <= 760 ? 0 : 20}px)`;
        panel.classList.add('show');
        closeRef.current?.focus({ preventScroll: true });
        setTimeout(() => {
          busy.current = false;
          if (pendingClose.current) {
            pendingClose.current = false;
            closeFn.current?.();
          }
        }, reduced ? 0 : GROW_MS);
      });
    });
  }, [reduced]);

  // Open a track by its index (screen-reader list), via its first card.
  const openTrack = useCallback(
    (t) => {
      const scene = sceneRef.current;
      if (!scene) return;
      for (let i = 0; i < 8; i++) if (scene.cardTrack(i) === t) return openCard(i);
    },
    [openCard]
  );

  const closeCard = useCallback(() => {
    const panel = panelRef.current;
    const scene = sceneRef.current;
    if (!panel || !scene) return;
    if (busy.current) {
      pendingClose.current = true;
      return;
    }
    busy.current = true;
    const P = panel.getBoundingClientRect();
    const to = scene.openRect();
    panel.classList.add('closing');
    panel.classList.remove('show');
    panel.style.clipPath = insetFor(to, P);
    setTimeout(() => {
      // The paper card is waiting underneath at exactly this rect.
      panel.style.visibility = 'hidden';
      panel.classList.remove('closing');
      shadeRef.current?.classList.remove('show');
      scene.close(() => {
        setOpen(null);
        busy.current = false;
        scene.setLocked(false);
        canvasRef.current?.focus({ preventScroll: true });
      });
    }, reduced ? 0 : SHRINK_MS);
  }, [reduced]);

  closeFn.current = closeCard;

  useEffect(() => {
    if (!fonts) return;
    let scene;
    try {
      scene = createCarousel(canvasRef.current, {
        tracks: TRACKS.map((t) => {
          const d = byKey[t.key];
          return {
            label: t.k,
            preview: {
              title: d.title,
              tagline: d.tagline,
              count: d.count,
              ink: d.ink,
              sections: d.sections.map((s) => ({ title: s.title, items: s.items })),
            },
          };
        }),
        onOpen: openCard,
        onNear: setFront,
        reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
    } catch (err) {
      console.warn('Carousel disabled:', err);
      setFailed(true);
      return;
    }
    sceneRef.current = scene;
    const io = new IntersectionObserver(([e]) => scene.setVisible(e.isIntersecting));
    io.observe(wrapRef.current);
    return () => {
      io.disconnect();
      scene.destroy();
      sceneRef.current = null;
    };
  }, [fonts, openCard]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => e.key === 'Escape' && closeCard();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, closeCard]);

  const onKeyDown = (e) => {
    if (open !== null) return;
    if (e.key === 'ArrowRight') sceneRef.current?.step(1);
    else if (e.key === 'ArrowLeft') sceneRef.current?.step(-1);
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCard(sceneRef.current.front());
    } else return;
    e.preventDefault();
  };

  const t = open !== null ? TRACKS[open] : null;
  const div = t ? byKey[t.key] : null;

  return (
    <div className="carousel" ref={wrapRef}>
      {failed ? (
        <ul className="carousel-fallback">
          {TRACKS.map((tr) => (
            <li key={tr.key} style={{ '--deep': tr.bg }}>
              <Link to={byKey[tr.key].to}>
                <em>{tr.k}</em>
                <span>{tr.d}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <canvas
          ref={canvasRef}
          className="carousel-gl"
          tabIndex={0}
          aria-label="Career tracks carousel. Use the arrow keys to move and Enter to open the front card."
          onKeyDown={onKeyDown}
        />
      )}

      <div className="carousel-bar">
        <span className="mono">
          {String(front + 1).padStart(2, '0')} / {String(TRACKS.length).padStart(2, '0')} · {TRACKS[front].k}
        </span>
        <span className="carousel-hint">Drag, swipe or use the arrows</span>
        <div className="carousel-nav">
          <button type="button" className="icon-btn" aria-label="Previous track" onClick={() => sceneRef.current?.step(-1)}>
            <ArrowLeft />
          </button>
          <button type="button" className="icon-btn" aria-label="Next track" onClick={() => sceneRef.current?.step(1)}>
            <ArrowRight />
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => openCard(sceneRef.current?.front() ?? 0)}>
            Open {TRACKS[front].k}
          </button>
        </div>
      </div>

      <ul className="sr-only">
        {TRACKS.map((tr, i) => (
          <li key={tr.key}>
            <button type="button" onClick={() => openTrack(i)}>{tr.k}: {tr.d}</button>
          </li>
        ))}
      </ul>

      {createPortal(<div ref={shadeRef} className="track-shade" onClick={closeCard} aria-hidden="true" />, document.body)}

      {createPortal(
      <div ref={panelRef} className="track-panel" role="dialog" aria-modal="true" aria-label={t ? `${t.k} track` : undefined}>
        <button ref={closeRef} type="button" className="track-close" aria-label="Close" onClick={closeCard}>
          <Close />
        </button>
        {t && (
          <div className="track-in">
            <div className="track-side">
              <p className="eyebrow">Career track · {String(open + 1).padStart(2, '0')}</p>
              <h2>{t.k}</h2>
              <p>{t.d}</p>
              <div className="track-tags">
                {t.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="track-cta">
                <Link className="btn btn-dark" to={div.to}>
                  Open the {t.k} library <ArrowRight />
                </Link>
                <span className="mono">{div.count} resources</span>
              </div>
            </div>
            <div className="track-scroll" data-lenis-prevent>
              <div className="track-blk">
                <img alt="" src={artUrls.current[open]} />
              </div>
              <div className="track-blk track-preview">
                <img alt={`Preview of the ${t.k} library`} src={previewUrls.current[open]} />
              </div>
              <div className="track-blk track-note" style={{ background: t.bg }}>
                <h3>What the work looks like</h3>
                <ul>{t.pts.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              <div className="track-blk track-note" style={{ background: '#111' }}>
                <h3>At a glance</h3>
                <ul>
                  {t.st.map(([k, v]) => (
                    <li key={k}><span>{k}</span>{v}</li>
                  ))}
                </ul>
              </div>
              <div className="track-blk track-note track-start">
                <h3>Where to start</h3>
                <ul>
                  {div.sections.slice(0, 4).map((s) => (
                    <li key={s.id}>
                      <Link to={`${div.to}#${s.id}`}>
                        <span>{s.items.length} entries</span>
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>,
      // Portalled so it escapes the page's stacking context and sits above the nav.
      document.body
      )}
    </div>
  );
}
