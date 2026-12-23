import { lazy, Suspense, useRef } from 'react';
import { Link } from 'react-router-dom';
import LayoutTextFlip from '../components/ui/LayoutTextFlip.jsx';
import HalftoneField from '../components/fx/HalftoneField.jsx';
import { Reveal } from '../components/ui/Motion.jsx';
import { openSearch } from '../components/ui/CommandPalette.jsx';
import { ArrowRight, ArrowDown, Search } from '../components/ui/Icons.jsx';
import ShelfReel from '../components/ShelfReel.jsx';
import { useInView, useSheetLift } from '../lib/hooks.js';
import { TOTAL } from '../data/index.js';
import { SHELF, SHELF_FEATURED } from '../data/shelf.js';

const MoneyParallax = lazy(() => import('../components/fx/MoneyParallax.jsx'));
const CareerCarousel = lazy(() => import('../components/fx/CareerCarousel.jsx'));

/* The copy is on the page from the first paint; the 3D scene loads behind it
   and fades itself in when it is ready. */
function Hero() {
  return (
    <section className="money">
      <div className="money-stage">
        <Suspense fallback={null}>
          <MoneyParallax />
        </Suspense>
        <div className="money-vig" aria-hidden="true" />
        <HeroCopy />
        <div className="money-cover" aria-hidden="true" />
      </div>
    </section>
  );
}

function HeroCopy() {
  return (
    <>
      <div className="hero-copy wrap">
        <p className="eyebrow">FinTech Society · Resource Hub</p>
        <h1 className="display">
          Finance resources, <em>sorted.</em>
        </h1>
        <p className="hero-flip">
          <LayoutTextFlip text="Read first, then listed for" words={['quant', 'consulting', 'finance', 'trading']} />
        </p>
        <p className="lede">
          {TOTAL} books, casebooks, courses and tools, gathered by club members and open to everyone.
        </p>
        <div className="hero-actions">
          <a className="btn btn-light" href="#tracks" onClick={(e) => {
            e.preventDefault();
            document.getElementById('tracks')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            Choose a track <ArrowDown />
          </a>
          <button type="button" className="btn btn-ghost" onClick={openSearch}>
            <Search /> Search the library
          </button>
        </div>
      </div>
      <div className="hero-after wrap" aria-hidden="true">
        <p className="display">
          The material is free.<br />
          <em>Finding it</em> was the hard part.
        </p>
      </div>
      <div className="hero-foot wrap">
        <span className="mono hero-cue">Scroll to burn the noise</span>
      </div>
    </>
  );
}

function Tracks() {
  const ref = useRef(null);
  const near = useInView(ref, { margin: '600px' });
  useSheetLift(ref, 0.85);
  return (
    <section className="tracks sheet" id="tracks" ref={ref}>
      <Reveal className="wrap sec-head split-head">
        <div>
          <p className="eyebrow"><span className="idx">01</span> Career tracks</p>
          <h2>Four ways into <em>the industry.</em></h2>
        </div>
        <p className="sec-lede">
          Each track is a division of the library with its own reading order. Open a card to see what the
          work looks like, then jump straight to its shelf.
        </p>
      </Reveal>
      <div className="tracks-stage">
        {near && (
          <Suspense fallback={null}>
            <CareerCarousel />
          </Suspense>
        )}
      </div>
    </section>
  );
}

function ReadingRoom() {
  const ref = useRef(null);
  // Dark-to-light handover: the paper section slides up as a sheet.
  useSheetLift(ref);
  return (
    <section className="section paper reading sheet" ref={ref}>
      <div className="wrap sec-head split-head">
        <div>
          <p className="eyebrow"><span className="idx">02</span> The reading room</p>
          <h2>{SHELF.length} books, <em>bound and shelved.</em></h2>
        </div>
        <p className="sec-lede">
          Every PDF and book in the library, on one shelf. Open any of them in the reader without leaving
          the site.{' '}
          <Link className="inline-link" to="/library">Walk the full shelf <ArrowRight /></Link>
        </p>
      </div>
      <ShelfReel books={SHELF_FEATURED} height={560} />
    </section>
  );
}

export default function Home() {
  return (
    <main id="main">
      <Hero />

      <Tracks />

      <ReadingRoom />

      <section className="cta-ripple">
        <HalftoneField />
        <div className="wrap cta-inner">
          <p className="eyebrow">Start here</p>
          <h2 className="display-sm">
            New to all of it? <em>Start with Finance.</em>
          </h2>
          <p className="lede">
            It assumes no background at all and covers markets, valuation and investing from first principles,
            the shortest path into everything else here.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-light" to="/finance">Open Finance <ArrowRight /></Link>
            <Link className="btn btn-ghost" to="/library">Visit the reading room</Link>
          </div>
        </div>
      </section>

    </main>
  );
}
