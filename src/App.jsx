import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Quant from './pages/Quant.jsx';
import Consulting from './pages/Consulting.jsx';
import Finance from './pages/Finance.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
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
      </Routes>
      <Footer />
    </HashRouter>
  );
}
