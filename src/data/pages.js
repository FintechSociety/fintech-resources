/* Header copy for each division page. title is split so the second half can
   be set in italic. */
export const PAGE_COPY = {
  quant: {
    title: ['Three routes onto', 'a trading floor.'],
    lede: 'Quant hiring splits into trading, research, and development, and the three differ more than the shared job title suggests. Each track below lists what it actually tests and what to read for it.',
    stats: [['Tracks', 'Trader, Researcher, Developer'], ['Target', 'HFT and market making firms']],
    credit: {
      before: 'Adapted from the',
      label: 'Quant Roadmap repository',
      href: 'https://github.com/AnkitGuin/Quant-RoadMap---Fintech-x-Ingenuity',
      after: 'built for Fintech x Ingenuity.',
    },
  },
  consulting: {
    title: ['Structure the problem', 'before solving it.'],
    lede: 'Frameworks, guesstimates, and a full shelf of casebooks, plus the communication habits that consulting interviews are actually assessing.',
    stats: [['Level', 'Beginner to advanced'], ['Assumes', 'No prior background']],
    credit: {
      before: 'Case material in the frameworks, guesstimate, casebook, HR and product sections was collected by',
      label: '180 Degrees Consulting, IIT Kharagpur',
      href: 'https://www.180dciitkgp.in/resources',
      after: '',
    },
  },
  finance: {
    title: ['How capital is priced', 'and allocated.'],
    lede: 'Markets, corporate finance, and valuation, beginning at what a share actually represents and ending at a discounted cash flow model you have built yourself.',
    stats: [['Level', 'Beginner'], ['Assumes', 'No prior background']],
    credit: null,
  },
  trade: {
    title: ['Learn the market before', 'you risk anything in it.'],
    lede: 'The full Zerodha Varsity syllabus, mirrored here as PDFs and ordered the way it is meant to be read: markets and analysis first, derivatives second, risk and psychology throughout.',
    stats: [['Level', 'Beginner to intermediate'], ['Assumes', 'No prior background']],
    credit: {
      before: 'The Varsity modules are published free by',
      label: 'Zerodha Varsity',
      href: 'https://zerodha.com/varsity/',
      after: '. Copies here mirror the official PDFs so you can read them offline.',
    },
  },
};

/* Where each division points next. */
export const NEXT = {
  quant: ['finance', 'trade', 'consulting'],
  consulting: ['finance', 'quant', 'trade'],
  finance: ['trade', 'quant', 'consulting'],
  trade: ['finance', 'quant', 'consulting'],
};
