import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { openSearch } from './ui/CommandPalette.jsx';
import { useLockScroll } from '../lib/hooks.js';
import { DIVISIONS, TOTAL, byKey } from '../data/index.js';

/* Header in two parts.

   The bar: tiny uppercase labels in the corners, set with
   mix-blend-mode: difference so they read white over dark sections and
   dark over paper ones without any per-page logic. It hides while you
   scroll down, returns when you scroll up, and a hairline along its bottom
   fills with reading progress.

   The menu: a full-screen index that wipes down from the top. Destinations
   are set huge, one per line; hovering one dims the rest and a photograph
   follows the cursor, tilting with its speed. */

const PLACES = [
  { to: '/', label: 'Index', img: 'images/hero-district.jpg', note: `${TOTAL} resources` },
  ...DIVISIONS.map((d) => ({ to: d.to, label: d.title, img: `images/div-${d.key}.jpg`, note: `${d.count} entries`, color: d.color })),
  { to: '/library', label: 'Reading room', img: 'images/div-finance.jpg', note: 'Every PDF, shelved' },
  { to: '/contact', label: 'Contact', img: 'images/hero-district.jpg', note: 'Write to the society' },
];

function placeFor(pathname) {
  const key = pathname.replace(/^\//, '');
  if (byKey[key]) return { name: byKey[key].title, note: `${byKey[key].count} entries` };
  if (key === 'library') return { name: 'Reading room', note: 'Every PDF, shelved' };
  if (key === 'contact') return { name: 'Contact', note: 'Write to the society' };
  return { name: 'Index', note: `${TOTAL} resources` };
}

/* Label whose letters roll up to a fresh copy on hover. */
function Roll({ children }) {
  return (
    <span className="roll" data-text={children}>
      <span>{children}</span>
    </span>
  );
}

/* NSE equity session: 09:15 to 15:30 IST, Monday to Friday. Holidays are
   not known here, so this only says whether we are inside trading hours. */
function useIndiaClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20000);
    return () => clearInterval(id);
  }, []);
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
      .formatToParts(now)
      .map((p) => [p.type, p.value])
  );
  const mins = Number(parts.hour) * 60 + Number(parts.minute);
  const weekday = !['Sat', 'Sun'].includes(parts.weekday);
  return { time: `${parts.hour}:${parts.minute}`, open: weekday && mins >= 555 && mins < 930 };
}

export default function Nav() {
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState(-1);
  const barRef = useRef(null);
  const followRef = useRef(null);
  const clock = useIndiaClock();
  const place = placeFor(pathname);
  useLockScroll(menu);

  // Hide on scroll down, show on scroll up; progress hairline.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      barRef.current?.style.setProperty('--read', max > 0 ? (y / max).toFixed(4) : 0);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 120);
        last = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenu(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    if (!menu) {
      setHover(-1);
      return;
    }
    const onKey = (e) => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  // Cursor-following preview, eased, tilting with horizontal speed.
  useEffect(() => {
    if (!menu || !window.matchMedia('(hover: hover)').matches) return;
    const el = followRef.current;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf;
    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      const dx = tx - x;
      x += dx * 0.14;
      y += (ty - y) * 0.14;
      const tilt = Math.max(-12, Math.min(12, dx * 0.06));
      if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [menu]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      {/* Outside the blended bar so the gold mark is never colour-inverted. */}
      <Link className={`bar-mark${hidden && !menu ? ' away' : ''}`} to="/" aria-label="FinTech Society, home">
        {/* The contact page keeps the original purple mark; everywhere else uses the gold one. */}
        <img src={pathname === '/contact' ? 'images/logo-purple.png' : 'images/logo.png'} alt="" width="30" height="30" />
      </Link>
      <header ref={barRef} className={`bar${hidden && !menu ? ' away' : ''}${menu ? ' menu-open' : ''}`}>
        <div className="bar-ink">
          <Link className="bar-name" to="/"><Roll>FinTech Society</Roll></Link>
          <p className="bar-place" aria-live="polite">
            <span>{place.name}</span>
            <i>{place.note}</i>
          </p>
          <div className="bar-actions">
            <button type="button" onClick={openSearch}><Roll>Search</Roll></button>
            <button type="button" className="bar-menu" aria-expanded={menu} aria-controls="site-menu" onClick={() => setMenu((v) => !v)}>
              <Roll>{menu ? 'Close' : 'Menu'}</Roll>
              <span className="bar-burger" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
        </div>
        <span className="bar-read" aria-hidden="true" />
      </header>

      <div id="site-menu" className={`menu${menu ? ' open' : ''}`} aria-hidden={!menu} data-lenis-prevent>
        <nav className="menu-list" aria-label="Main" onMouseLeave={() => setHover(-1)}>
          <ol className={hover >= 0 ? 'dim' : ''}>
            {PLACES.map((p, i) => (
              <li key={p.to} style={{ '--i': i }} className={hover === i ? 'on' : ''}>
                <NavLink
                  to={p.to}
                  end={p.to === '/'}
                  tabIndex={menu ? 0 : -1}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onClick={() => setMenu(false)}
                >
                  <span className="menu-n">{String(i).padStart(2, '0')}</span>
                  <span className="menu-word">{p.label}</span>
                  <span className="menu-note">{p.note}</span>
                </NavLink>
              </li>
            ))}
          </ol>
        </nav>

        <aside className="menu-side">
          <div className="menu-block">
            <h2>Find</h2>
            <button type="button" tabIndex={menu ? 0 : -1} onClick={() => { setMenu(false); openSearch(); }}>
              Search everything <kbd>Ctrl K</kbd>
            </button>
          </div>
          <div className="menu-block">
            <h2>India</h2>
            <p className="menu-clock">
              {clock.time} <span>IST</span>
            </p>
            <p className={`menu-market${clock.open ? ' open' : ''}`}>
              <i /> NSE {clock.open ? 'in trading hours' : 'outside trading hours'}
            </p>
          </div>
        </aside>

        <p className="menu-foot">
          <span>FinTech Society · Resource Hub</span>
          <span>Esc to close</span>
        </p>

        <div ref={followRef} className={`menu-follow${hover >= 0 ? ' show' : ''}`} aria-hidden="true">
          {PLACES.map((p, i) => (
            <img key={p.to} src={p.img} alt="" className={hover === i ? 'on' : ''} loading="lazy" />
          ))}
        </div>
      </div>
    </>
  );
}
