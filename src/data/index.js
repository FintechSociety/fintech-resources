import quant from './quant.js';
import consulting from './consulting.js';
import finance from './finance.js';
import trade from './trade.js';

/* Counts are derived, never typed by hand, so adding a resource to one of the
   division files updates the hero badge, the check row and the division cards
   without anyone having to remember to. */
export const countOf = (sections) =>
  sections.reduce((n, s) => n + s.items.length, 0);

export const DIVISIONS = [
  {
    key: 'quant',
    to: '/quant',
    title: 'Quant',
    color: '#4f46e5',
    img: 'images/div-quant.jpg',
    alt: 'A trading terminal displaying candlestick charts',
    desc: 'Three separate tracks: trading, research, and development. Probability, machine learning, and low-latency systems, aimed at HFT and market making firms.',
    sections: quant,
  },
  {
    key: 'consulting',
    to: '/consulting',
    title: 'Consulting',
    color: '#d97706',
    img: 'images/div-consulting.jpg',
    alt: 'A team working together around a meeting table',
    desc: 'Frameworks, guesstimates, and a full shelf of casebooks: the preparation expected for strategy and consulting interviews.',
    sections: consulting,
  },
  {
    key: 'finance',
    to: '/finance',
    title: 'Finance',
    color: '#059669',
    img: 'images/div-finance.jpg',
    alt: 'Financial documents and a calculator on a desk',
    desc: 'Markets, corporate finance, and valuation. The foundation the other divisions build on, written for people starting from zero.',
    sections: finance,
  },
  {
    key: 'trade',
    to: '/trade',
    title: 'Trade',
    color: '#0891b2',
    img: 'images/div-trade.jpg',
    alt: 'A market watchlist and price chart on screen',
    desc: 'The Zerodha Varsity syllabus end to end: technical and fundamental analysis, futures, options, risk, and personal finance.',
    sections: trade,
  },
].map((d) => ({ ...d, count: countOf(d.sections) }));

export const byKey = Object.fromEntries(DIVISIONS.map((d) => [d.key, d]));

export const TOTAL = DIVISIONS.reduce((n, d) => n + d.count, 0);

export { quant, consulting, finance, trade };
