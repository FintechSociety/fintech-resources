import { Link } from 'react-router-dom';
import HeroMock from '../components/HeroMock.jsx';
import Props from '../components/Props.jsx';
import ScrollLink from '../components/ScrollLink.jsx';
import Cta from '../components/Cta.jsx';
import { Arrow, Check, Tick, Book, Cap, Chart, Tool, Play, News } from '../components/Icons.jsx';

const DIVISIONS = [
  {
    to: '/quant',
    color: '#4f46e5',
    title: 'Quant',
    img: 'images/div-quant.jpg',
    alt: 'A trading terminal displaying candlestick charts',
    desc: 'Probability, statistics, and the programming needed to price instruments, backtest strategies, and clear quantitative interviews.',
  },
  {
    to: '/consulting',
    color: '#d97706',
    title: 'Consulting',
    img: 'images/div-consulting.jpg',
    alt: 'A team working together around a meeting table',
    desc: 'Case frameworks, market sizing, and structured communication: the preparation expected for strategy and consulting interviews.',
  },
  {
    to: '/finance',
    color: '#059669',
    title: 'Finance',
    img: 'images/div-finance.jpg',
    alt: 'Financial documents and a calculator on a desk',
    desc: 'Markets, corporate finance, and valuation. The foundation the other two divisions build on, written for people starting from zero.',
  },
];

const INSIDE = [
  { icon: <Book />, cls: 'i-amber', title: 'Books', desc: 'The handful worth your money, with a note on what each one is actually good for.' },
  { icon: <Cap />, cls: 'i-blue', title: 'Courses', desc: 'University lectures and structured programmes, nearly all of them free to audit.' },
  { icon: <Chart />, cls: 'i-indigo', title: 'Practice', desc: 'Problem sets, puzzles, and live case partners, because reading alone does not stick.' },
  { icon: <Tool />, cls: 'i-emerald', title: 'Tools', desc: 'Backtesters, charting platforms, and the data libraries every desk expects you to know.' },
  { icon: <Play />, cls: 'i-rose', title: 'Video', desc: 'Channels that explain properly instead of selling you a trading course.' },
  { icon: <News />, cls: 'i-slate', title: 'Reading', desc: 'References and short newsletters that build market context a few minutes at a time.' },
];

const PROBLEMS = [
  { color: '#e11d48', title: 'Scattered', desc: 'The good material exists, but it is spread across forums, syllabi, and half-remembered recommendations from a senior.' },
  { color: '#d97706', title: 'Untested', desc: 'Most reading lists get copied, never used. Nobody who wrote them will tell you which book they gave up on halfway.' },
  { color: '#4f46e5', title: 'Overwhelming', desc: 'Starting is the hardest part. Without an order to work in, the sensible move looks like reading everything at once.' },
];

const CHECKS = [
  'Someone in the society worked through it before it was listed.',
  'Where two resources overlap, only the better one stays.',
  'Anything marked Free needs no payment, licence, or college login.',
  'Every entry links to the original source. Nothing is mirrored here.',
];

export default function Home() {
  return (
    <>
      <header className="hero">
        <Props />

        <div className="wrap">
          <span className="badge">
            <span className="dot" />
            Student-run resource library
          </span>

          <h1>
            Finance resources, sorted.
            <br />
            <span className="soft">
              Books, courses, and tools worth
              <br />
              your time, read by us first.
            </span>
          </h1>

          <p className="lede">
            Three divisions, thirty-six entries, no paywalls and no logins. Start today
            instead of spending a week assembling a reading list.
          </p>

          <div className="hero-actions">
            <ScrollLink className="btn btn-dark" id="divisions">Browse the library <Arrow /></ScrollLink>
            <Link className="btn btn-light" to="/finance">New here? Start with Finance</Link>
          </div>

          <div className="checkrow">
            <Link to="/quant" style={{ '--c': '#4f46e5' }}>
              <span className="cc"><Tick /></span>Quant <b>12</b>
            </Link>
            <Link to="/consulting" style={{ '--c': '#d97706' }}>
              <span className="cc"><Tick /></span>Consulting <b>12</b>
            </Link>
            <Link to="/finance" style={{ '--c': '#059669' }}>
              <span className="cc"><Tick /></span>Finance <b>12</b>
            </Link>
          </div>

          <HeroMock />
        </div>
      </header>

      <main>
        {/* What's inside */}
        <section className="section" id="inside">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">What is inside</p>
              <h2>Six kinds of resource, one shelf</h2>
              <p>
                Each division is sorted into the same categories, so you always know what
                you are looking at and where it fits.
              </p>
            </div>

            <div className="grid-3">
              {INSIDE.map((c) => (
                <article className="fcard" key={c.title}>
                  <div className="fcard-head">
                    <span className={`ico ${c.cls}`}>{c.icon}</span>
                    <h3>{c.title}</h3>
                  </div>
                  <p>{c.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Divisions */}
        <section className="section" id="divisions">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">Pick a track</p>
              <h2>Three divisions, one library</h2>
              <p>
                Each keeps its own reading list of books, courses, practice material, and tools.
                Twelve entries apiece, no filler.
              </p>
            </div>

            <div className="grid-3">
              {DIVISIONS.map((d) => (
                <Link className="dcard" to={d.to} key={d.title}>
                  <div className="dcard-img">
                    <img src={d.img} alt={d.alt} />
                    <span className="chip" style={{ '--c': d.color }}><i />12 entries</span>
                  </div>
                  <div className="dcard-body">
                    <h3>{d.title}</h3>
                    <p>{d.desc}</p>
                    <span className="go">View resources <Arrow /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="section">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">Why this exists</p>
              <h2>Teaching yourself finance is mostly a search problem</h2>
              <p>
                The material is out there and much of it is free. Finding the right piece at
                the right time is the part nobody helps with.
              </p>
            </div>

            <div className="grid-3">
              {PROBLEMS.map((p) => (
                <div className="prob" key={p.title}>
                  <h3><i style={{ background: p.color }} />{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How we choose */}
        <section className="section">
          <div className="wrap split">
            <div className="split-media">
              <img
                src="images/hero-district.jpg"
                alt="Office towers in a financial district photographed from street level"
              />
            </div>
            <div>
              <p className="eyebrow" style={{ color: 'var(--blue)', fontWeight: 600, marginBottom: 14 }}>
                How entries get in
              </p>
              <h2>Read first, listed second</h2>
              <p className="lede">
                This is not a scrape of the top search results. The list is short on purpose,
                and it stays short.
              </p>
              <ul className="checks">
                {CHECKS.map((c) => (
                  <li key={c}><Check />{c}</li>
                ))}
              </ul>
              <div style={{ marginTop: 26 }}>
                <Link className="btn btn-dark" to="/quant">See it applied in Quant <Arrow /></Link>
              </div>
            </div>
          </div>
        </section>

        <Cta
          title="Start with the fundamentals"
          text="The Finance division assumes no background at all. It covers markets, valuation, and investing from first principles, which is the shortest path into everything else here."
          to="/finance"
          btnLabel="Open Finance"
        />
      </main>
    </>
  );
}
