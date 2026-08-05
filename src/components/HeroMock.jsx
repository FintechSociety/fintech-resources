import { Squiggle } from './Icons.jsx';
import { TOTAL } from '../data/index.js';

const CARDS = [
  {
    tag: 'Free',
    color: '#059669',
    title: 'Zerodha Varsity',
    desc: 'The clearest free introduction to how markets actually work.',
  },
  {
    tag: 'Book',
    color: '#d97706',
    title: 'The Psychology of Money',
    desc: 'Why behaviour, not arithmetic, decides most outcomes.',
  },
  {
    tag: 'Course',
    color: '#2563eb',
    title: 'MIT 18.S096',
    desc: 'Stochastic processes and portfolio theory, lectures included.',
  },
];

export default function HeroMock() {
  return (
    <div className="mock-stage">
      <div className="mock-note">
        <span className="hand">every link, checked by a person</span>
        <Squiggle />
      </div>

      <div className="mock-stack s2" />
      <div className="mock-stack s1" />

      <div className="mock">
        <div className="mock-bar">
          <span /><span /><span />
          <span className="mock-title">Resource library · {TOTAL} entries</span>
        </div>

        <div className="mock-grid">
          {CARDS.map((c) => (
            <div className="mock-card" key={c.title}>
              <span className="tag" style={{ '--c': c.color }}><i />{c.tag}</span>
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
              <div className="ln" />
              <div className="ln short" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
