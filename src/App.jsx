import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Quant from './pages/Quant.jsx';
import Consulting from './pages/Consulting.jsx';
import Finance from './pages/Finance.jsx';
import Trade from './pages/Trade.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  // useLayoutEffect + "instant" resets scroll before the browser paints the new
  // route. A plain scrollTo(0, 0) inherits `scroll-behavior: smooth` from the
  // stylesheet and animates for over a second, leaving the viewport parked in an
  // unpainted part of the incoming page.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quant" element={<Quant />} />
        <Route path="/consulting" element={<Consulting />} />
        <Route path="/finance" element={<Finance />} />
        <Route path="/trade" element={<Trade />} />
        {/* Any unrecognised hash falls back to the home page instead of
            rendering an empty document. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </HashRouter>
  );
}
