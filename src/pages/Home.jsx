import { Link } from 'react-router-dom';
import Arrow from '../components/Arrow.jsx';
import Cta from '../components/Cta.jsx';

const DIVISIONS = [
  {
    idx: '01',
    to: '/quant',
    mark: 'm-quant',
    title: 'Quant',
    desc: 'Probability, statistics, and the programming needed to price instruments, backtest strategies, and clear quantitative interviews.',
  },
  {
    idx: '02',
    to: '/consulting',
    mark: 'm-consult',
    title: 'Consulting',
    desc: 'Case frameworks, market sizing, and structured communication: the preparation expected for strategy and consulting interviews.',
  },
  {
    idx: '03',
    to: '/finance',
    mark: 'm-finance',
    title: 'Finance',
    desc: 'Markets, corporate finance, and valuation. The foundation the other two divisions build on, written for people starting from zero.',
  },
];

const RAIL = [
  { n: '36', l: 'Resources indexed' },
  { n: '3', l: 'Divisions' },
  { n: '12', l: 'Per division' },
  { n: 'Free', l: 'Cost to access' },
];

const NOTES = [
  { n: '01', t: 'New to the subject? Begin with the Finance division, which assumes no prior background.' },
  { n: '02', t: 'Every entry links out to its original source. Nothing is mirrored or hosted here.' },
  { n: '03', t: 'Items marked Free need no payment, licence, or institutional login.' },
  { n: '04', t: 'Society members can add an entry by editing the division file and opening a pull request.' },
];

export default function Home() {
  return (
    <>
      <header className="wrap hero">
        <div>
          <p className="eyebrow">FinTech Society · Resource Library</p>
          <h1>
            A curated library for students entering <em>finance</em>.
          </h1>
          <p className="lede">
            Books, courses, and tools selected by society members and organised by division,
            so you can find the right starting point instead of guessing at a reading list.
          </p>
          <a className="btn btn-primary" href="#divisions">Browse divisions</a>
          <Link className="btn btn-quiet" to="/finance">Start with fundamentals</Link>
        </div>

        <figure className="hero-figure">
          <img src="images/hero-district.jpg" alt="Office towers in a financial district photographed from street level" />
          <figcaption>Quant · Consulting · Finance</figcaption>
        </figure>
      </header>

      <div className="wrap">
        <div className="rail">
          {RAIL.map((r) => (
            <div className="rail-item" key={r.l}>
              <div className="n">{r.n}</div>
              <div className="l">{r.l}</div>
            </div>
          ))}
        </div>
      </div>

      <main>
        <section className="wrap section" id="divisions">
          <div className="section-head">
            <div>
              <p className="eyebrow">The index</p>
              <h2>Three divisions, one library.</h2>
            </div>
            <p className="sub">
              Each division keeps its own reading list of books, courses, practice material, and tools.
            </p>
          </div>

          <div className="divisions">
            {DIVISIONS.map((d) => (
              <Link className={`division ${d.mark}`} to={d.to} key={d.title}>
                <span className="idx">{d.idx}</span>
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
                <span className="go">View resources <Arrow /></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section section-sand">
          <div className="wrap band">
            <div>
              <p className="eyebrow">Using the index</p>
              <h2>Built to be read, not just collected.</h2>
              <p>
                Every entry was chosen because someone in the society actually worked through it.
                Where two resources cover the same ground, we kept the one that teaches it better.
              </p>
            </div>
            <ul className="notes">
              {NOTES.map((note) => (
                <li key={note.n}>
                  <span>{note.n}</span>
                  {note.t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Cta
          title="Not sure where to begin?"
          text="The Finance division covers markets, valuation, and investing from first principles, the shortest path into everything else here."
          to="/finance"
          btnLabel="Open Finance"
        />
      </main>
    </>
  );
}
