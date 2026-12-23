import { useEffect, useRef, useState } from 'react';
import { useInView } from '../../lib/hooks.js';

/* Endless horizontal tape. Content is rendered twice and the track slides by
   exactly half its width, so the loop has no visible seam. */
export function Marquee({ children, speed = 40, className = '' }) {
  return (
    <div className={`marquee ${className}`} style={{ '--speed': `${speed}s` }}>
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}

/* Counts up to `value` the first time it scrolls into view. */
export function Counter({ value, duration = 1400, pad = 0 }) {
  const ref = useRef(null);
  const seen = useInView(ref, { margin: '0px' });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(value);
      return;
    }
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, value, duration]);
  return <span ref={ref} className="counter">{String(n).padStart(pad, '0')}</span>;
}

/* Fades and lifts its children in once, when they enter the viewport. */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null);
  const seen = useInView(ref, { margin: '-8% 0px' });
  return (
    <Tag ref={ref} className={`reveal${seen ? ' in' : ''} ${className}`} style={{ '--d': `${delay}ms` }}>
      {children}
    </Tag>
  );
}
