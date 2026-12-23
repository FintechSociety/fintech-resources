import quant from './quant.js';
import consulting from './consulting.js';
import finance from './finance.js';
import trade from './trade.js';

/* Counts are derived, never typed by hand, so adding a resource to one of the
   division files updates every badge, ticker and card without anyone having
   to remember to. */
export const countOf = (sections) =>
  sections.reduce((n, s) => n + s.items.length, 0);

export const slugify = (s) =>
  String(s)
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/* A restrained print palette, one hue per division.
   color: the accent on dark surfaces (muted, never neon).
   ink:   the same hue dark enough to print on paper.
   deep:  the saturated ground used by the carousel and book covers. */
export const DIVISIONS = [
  {
    key: 'quant',
    to: '/quant',
    title: 'Quant',
    color: '#9db8c4',
    ink: '#2c5566',
    deep: '#140f30',
    tagline: 'Mathematics and code applied to markets.',
    desc: 'Three separate tracks: trading, research, and development. Probability, machine learning, and low-latency systems, aimed at HFT and market making firms.',
    sections: quant,
  },
  {
    key: 'consulting',
    to: '/consulting',
    title: 'Consulting',
    color: '#a3acd8',
    ink: '#2b3a96',
    deep: '#1f33e0',
    tagline: 'Structured problem solving for executives.',
    desc: 'Frameworks, guesstimates, and a full shelf of casebooks: the preparation expected for strategy and consulting interviews.',
    sections: consulting,
  },
  {
    key: 'finance',
    to: '/finance',
    title: 'Finance',
    color: '#9cc3a6',
    ink: '#25573f',
    deep: '#0b3d2e',
    tagline: 'How companies are valued, funded and sold.',
    desc: 'Markets, corporate finance, and valuation. The foundation the other divisions build on, written for people starting from zero.',
    sections: finance,
  },
  {
    key: 'trade',
    to: '/trade',
    title: 'Trade',
    color: '#d39a8c',
    ink: '#9a3a2c',
    deep: '#3a0f17',
    tagline: 'Markets in real time.',
    desc: 'The Zerodha Varsity syllabus end to end: technical and fundamental analysis, futures, options, risk, and personal finance.',
    sections: trade,
  },
].map((d) => ({
  ...d,
  count: countOf(d.sections),
  sections: d.sections.map((s) => ({ ...s, id: s.id || slugify(s.title) })),
}));

export const byKey = Object.fromEntries(DIVISIONS.map((d) => [d.key, d]));

export const TOTAL = DIVISIONS.reduce((n, d) => n + d.count, 0);

/* Every resource, flattened, with a stable id. Drives search, the shelf and
   the bookshelf. The section is part of the id because a title can repeat
   across sections (Quant lists Market Microstructure under two tracks). */
export const ALL = DIVISIONS.flatMap((d) =>
  d.sections.flatMap((s) =>
    s.items.map((item) => ({
      ...item,
      id: `${d.key}-${s.id}-${slugify(item.title)}`,
      division: d.key,
      divisionTitle: d.title,
      color: d.color,
      ink: d.ink,
      deep: d.deep,
      section: s.title,
      sectionId: s.id,
    }))
  )
);

export const countByTag = ALL.reduce((acc, r) => {
  acc[r.tag] = (acc[r.tag] || 0) + 1;
  return acc;
}, {});

/* Links a reader can show inside the site: our own mirrored PDFs, and Google
   Drive files (whose /view page refuses to be framed but /preview does not). */
export function readerUrl(href) {
  if (!href) return null;
  if (/^resources\/.+\.pdf$/i.test(href)) return href;
  const drive = href.match(/^https:\/\/drive\.google\.com\/file\/d\/([^/]+)/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
  return null;
}

export { quant, consulting, finance, trade };
