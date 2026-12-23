/* Career tracks shown on the home page carousel. Order matters: it matches
   the procedural artwork in components/fx/art.js (frameArt). */
export const TRACKS = [
  {
    key: 'finance',
    k: 'Finance',
    d: 'Corporate finance and capital markets: how companies are valued, funded and sold.',
    tags: ['Valuation', 'Modelling', 'M&A', 'Equity research'],
    bg: '#0b3d2e',
    pts: [
      'Build three-statement models and DCFs',
      'Value companies against comparable deals',
      'Advise on raising debt or equity',
      'Present the numbers to a deal team',
    ],
    st: [
      ['Entry route', 'Investment banking analyst'],
      ['Core skill', 'Financial modelling'],
      ['Typical week', '60 to 80 hours'],
      ['Exit options', 'PE, VC, corporate strategy'],
    ],
  },
  {
    key: 'trade',
    k: 'Trade',
    d: 'Markets in real time: pricing risk, reading flow and executing orders.',
    tags: ['Execution', 'Technical analysis', 'Risk', 'Derivatives'],
    bg: '#2a0b12',
    pts: [
      'Read the order book and the tape',
      'Size every trade against a risk limit',
      'Hedge positions as they move',
      'Keep a journal and review it honestly',
    ],
    st: [
      ['Entry route', 'Sales and trading analyst'],
      ['Core skill', 'Fast, calibrated judgment'],
      ['Typical day', 'Market open to close'],
      ['Exit options', 'Hedge funds, prop firms'],
    ],
  },
  {
    key: 'consulting',
    k: 'Consulting',
    d: 'Structured problem solving for executives: diagnose, recommend, and get it done.',
    tags: ['Strategy', 'Case interviews', 'Guesstimates', 'Slides'],
    bg: '#1f33e0',
    pts: [
      'Break a vague problem into an issue tree',
      'Size markets and test hypotheses',
      'Interview clients and analyse data',
      'Turn findings into a clear recommendation',
    ],
    st: [
      ['Entry route', 'Business analyst'],
      ['Core skill', 'Structured communication'],
      ['Typical week', 'On site with the client'],
      ['Exit options', 'Industry, PE, start-ups'],
    ],
  },
  {
    key: 'quant',
    k: 'Quant',
    d: 'Mathematics and code applied to markets: models, signals and systematic strategies.',
    tags: ['Probability', 'Stochastic calculus', 'Python / C++', 'Backtesting'],
    bg: '#140f30',
    pts: [
      'Research signals from noisy data',
      'Model prices with stochastic processes',
      'Backtest without fooling yourself',
      'Ship low-latency production code',
    ],
    st: [
      ['Entry route', 'Quant trader, researcher or developer'],
      ['Core skill', 'Probability and statistics'],
      ['Typical week', 'Research plus code review'],
      ['Exit options', 'Systematic funds, ML teams'],
    ],
  },
];
