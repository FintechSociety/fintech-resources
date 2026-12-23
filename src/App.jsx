import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect, useLayoutEffect } from 'react';
import Lenis from 'lenis';
import { ReaderProvider } from './components/ui/Reader.jsx';
import CommandPalette from './components/ui/CommandPalette.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';

// Everything past the landing page is split out so the first visit only
// downloads what the home page needs.
const Division = lazy(() => import('./pages/Division.jsx'));
const Library = lazy(() => import('./pages/Library.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));

function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    window.__lenis = lenis;
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);
  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  // Layout effect so the reset happens before paint and the new page never
  // flashes at the previous page's scroll offset. Pages that deep-link to a
  // section or resource scroll there themselves after this runs.
  useLayoutEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function PageFallback() {
  return <div className="page-loading" aria-hidden="true" />;
}

function Page({ children }) {
  const { pathname } = useLocation();
  return (
    <div className="page" key={pathname}>
      {children}
    </div>
  );
}

const DIVISION_KEYS = ['quant', 'consulting', 'finance', 'trade'];

export default function App() {
  return (
    <HashRouter>
      <ReaderProvider>
        <SmoothScroll />
        <ScrollToTop />
        <Nav />
        <CommandPalette />
        <Page>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/contact" element={<ContactPage />} />
              {DIVISION_KEYS.map((k) => (
                <Route key={k} path={`/${k}`} element={<Division divisionKey={k} />} />
              ))}
              <Route path="/library" element={<Library />} />

              {/* Any unrecognised hash falls back to the home page instead of
                  rendering an empty document. */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Page>
        <Footer />
      </ReaderProvider>
    </HashRouter>
  );
}
