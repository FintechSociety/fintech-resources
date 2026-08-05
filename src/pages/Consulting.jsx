import PageHead from '../components/PageHead.jsx';
import ResSection from '../components/ResSection.jsx';
import Cta from '../components/Cta.jsx';
import { byKey } from '../data/index.js';

const division = byKey.consulting;

export default function Consulting() {
  return (
    <>
      <PageHead
        badge="Consulting division"
        title="Structure the problem before solving it"
        lede="Frameworks, guesstimates, and a full shelf of casebooks, plus the communication habits that consulting interviews are actually assessing."
        image="images/div-consulting.jpg"
        alt="A team working together with laptops around a long meeting table"
        stats={[
          { label: 'Entries', value: String(division.count), color: division.color },
          { label: 'Level', value: 'Beginner to advanced' },
          { label: 'Assumes', value: 'No prior background' },
        ]}
      />

      <main className="wrap section">
        <p className="credit">
          Case material in the frameworks, guesstimate, casebook, HR, and product sections was
          collected by{' '}
          <a href="https://www.180dciitkgp.in/resources" target="_blank" rel="noopener noreferrer">
            180 Degrees Consulting, IIT Kharagpur
          </a>
          .
        </p>

        {division.sections.map((s) => (
          <ResSection key={s.title} {...s} />
        ))}
      </main>

      <Cta
        title="Most cases are finance questions in disguise"
        text="Profitability, valuation, and market entry all rest on the fundamentals. Cover them once and every case gets easier."
        to="/finance"
        btnLabel="Open Finance"
      />
    </>
  );
}
