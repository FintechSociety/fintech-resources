import { useEffect, useState } from 'react';

const REDUCED = '(prefers-reduced-motion: reduce)';

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(REDUCED).matches;
}

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export const useReducedMotion = () => useMediaQuery(REDUCED);

/* True once the element comes within `margin` of the viewport. With
   once=false it also turns false again, which the WebGL scenes use to stop
   rendering while scrolled away. */
export function useInView(ref, { margin = '200px', once = true } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) io.disconnect();
      },
      { rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, once]);
  return inView;
}

/* Stop the page behind a modal from scrolling, including under Lenis. */
export function useLockScroll(active) {
  useEffect(() => {
    if (!active) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    window.__lenis?.stop();
    return () => {
      html.style.overflow = prev;
      window.__lenis?.start();
    };
  }, [active]);
}

/* Wait for the display faces before drawing them onto canvases, otherwise
   the first paint of a texture bakes in the fallback font. */
export function useFontsReady(specs) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    const loads = specs.map((s) => document.fonts?.load(s) ?? Promise.resolve());
    Promise.all(loads)
      .catch(() => {})
      .then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
    // specs is a literal at every call site
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ready;
}

/* Drives the "sheet sliding up" handover between sections: sets --lift on
   the element from 0, when its top is at the bottom of the screen, to 1 once
   the top has travelled `travel` of the screen height (smoothstepped). The
   .sheet class turns --lift into the narrowing and rounded corners. */
export function useSheetLift(ref, travel = 0.65) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const t = Math.min(1, Math.max(0, (vh - el.getBoundingClientRect().top) / (vh * travel)));
      el.style.setProperty('--lift', (t * t * (3 - 2 * t)).toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, travel]);
}
