import PageHead from '../components/PageHead.jsx';
import ResSection from '../components/ResSection.jsx';
import Cta from '../components/Cta.jsx';
import { byKey } from '../data/index.js';

const division = byKey.trade;

export default function Trade() {
  return (
    <>
      <PageHead
        badge="Trade division"
        title="Learn the market before you risk anything in it"
        lede="The full Zerodha Varsity syllabus, mirrored here as PDFs and ordered the way it is meant to be read: markets and analysis first, derivatives second, risk and psychology throughout."
        image="images/div-trade.jpg"
        alt="A market watchlist showing index prices alongside a price chart"
        stats={[
          { label: 'Entries', value: String(division.count), color: division.color },
          { label: 'Level', value: 'Beginner to intermediate' },
          { label: 'Assumes', value: 'No prior background' },
        ]}
      />

      <main className="wrap section">
        <p className="credit">
          The Varsity modules are published free by{' '}
          <a href="https://zerodha.com/varsity/" target="_blank" rel="noopener noreferrer">
            Zerodha Varsity
          </a>
          . Copies here mirror the official PDFs so you can read them offline.
        </p>

        {division.sections.map((s) => (
          <ResSection key={s.title} {...s} />
        ))}
      </main>

      <Cta
        title="Ready to value a business, not just chart it?"
        text="Module 3 and Module 13 both lead straight into the Finance division, where valuation and corporate finance are covered properly."
        to="/finance"
        btnLabel="Open Finance"
      />
    </>
  );
}
