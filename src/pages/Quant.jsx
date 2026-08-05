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
        title="The mathematics behind the trade"
        lede="Probability, stochastic processes, and programming, from foundations through to backtesting a strategy and sitting a quantitative interview."
        image="images/div-quant.jpg"
        alt="A trading terminal displaying candlestick charts and an order book"
        stats={[
          { label: 'Entries', value: String(division.count), color: division.color },
          { label: 'Level', value: 'Intermediate to advanced' },
          { label: 'Assumes', value: 'Calculus, basic Python' },
        ]}
      />

      <main className="wrap section">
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
