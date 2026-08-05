import PageHead from '../components/PageHead.jsx';
import ResSection from '../components/ResSection.jsx';
import Cta from '../components/Cta.jsx';
import { byKey } from '../data/index.js';

const division = byKey.finance;

export default function Finance() {
  return (
    <>
      <PageHead
        badge="Finance division"
        title="How capital is priced and allocated"
        lede="Markets, corporate finance, and valuation, beginning at what a share actually represents and ending at a discounted cash flow model you have built yourself."
        image="images/div-finance.jpg"
        alt="Financial documents, a calculator, and a pen arranged on a desk"
        stats={[
          { label: 'Entries', value: String(division.count), color: division.color },
          { label: 'Level', value: 'Beginner' },
          { label: 'Assumes', value: 'No prior background' },
        ]}
      />

      <main className="wrap section">
        {division.sections.map((s) => (
          <ResSection key={s.title} {...s} />
        ))}
      </main>

      <Cta
        title="Fundamentals covered? Go deeper"
        text="Quant applies the mathematics to price these instruments; Consulting applies the reasoning to business problems. Both build on this division."
        to="/quant"
        btnLabel="Open Quant"
      />
    </>
  );
}
