import PageHead from '../components/PageHead.jsx';
import ResSection from '../components/ResSection.jsx';
import Cta from '../components/Cta.jsx';
import { byKey } from '../data/index.js';

const division = byKey.quant;

export default function Quant() {
  return (
    <>
      <PageHead
        badge="Quant division"
        title="Three routes onto a trading floor"
        lede="Quant hiring splits into trading, research, and development, and the three differ more than the shared job title suggests. Each track below lists what it actually tests and what to read for it."
        image="images/div-quant.jpg"
        alt="A trading terminal displaying candlestick charts and an order book"
        stats={[
          { label: 'Entries', value: String(division.count), color: division.color },
          { label: 'Tracks', value: 'Trader, Researcher, Developer' },
          { label: 'Target', value: 'HFT and market making firms' },
        ]}
      />

      <main className="wrap section">
        <p className="credit">
          Adapted from the{' '}
          <a
            href="https://github.com/AnkitGuin/Quant-RoadMap---Fintech-x-Ingenuity"
            target="_blank"
            rel="noopener noreferrer"
          >
            Quant Roadmap repository
          </a>{' '}
          built for Fintech x Ingenuity.
        </p>

        {division.sections.map((s) => (
          <ResSection key={s.title} {...s} />
        ))}
      </main>

      <Cta
        title="Quant work rests on financial intuition"
        text="Knowing why an instrument is priced the way it is will take you further than another library. The Finance division covers that ground."
        to="/finance"
        btnLabel="Open Finance"
      />
    </>
  );
}
