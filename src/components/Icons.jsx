const base = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export const Arrow = ({ size = 14 }) => (
  <svg className="arw" width={size} height={size * 0.72} viewBox="0 0 14 10" fill="none" aria-hidden="true">
    <path d="M1 5h11M8.5 1.5 12 5 8.5 8.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Tick = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="m2.5 6.3 2.4 2.4L9.6 3.9" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Check = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.14" />
    <path d="m8 12.4 2.6 2.6L16 9.6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Book = () => (
  <svg {...base} aria-hidden="true">
    <path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H19v16H5.5A1.5 1.5 0 0 0 4 20.5z" />
    <path d="M4 17.5A1.5 1.5 0 0 1 5.5 16H19" />
  </svg>
);

export const Play = () => (
  <svg {...base} aria-hidden="true">
    <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
    <path d="m10.5 9.5 4.5 2.5-4.5 2.5z" fill="currentColor" stroke="none" />
  </svg>
);

export const Cap = () => (
  <svg {...base} aria-hidden="true">
    <path d="m12 4 9 4.5-9 4.5-9-4.5z" />
    <path d="M6.5 10.8V15c0 1.5 2.5 2.8 5.5 2.8s5.5-1.3 5.5-2.8v-4.2" />
  </svg>
);

export const Tool = () => (
  <svg {...base} aria-hidden="true">
    <path d="M14.5 6.5a3.5 3.5 0 0 0 4.6 4.6l-8 8a2.3 2.3 0 0 1-3.2-3.2z" />
    <path d="m6 6 2.5 2.5" />
  </svg>
);

export const Chart = () => (
  <svg {...base} aria-hidden="true">
    <path d="M4 20V10M10 20V5M16 20v-7M21 20H3" />
  </svg>
);

export const News = () => (
  <svg {...base} aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M7 9.5h6M7 13.5h10M7 16.5h7" />
  </svg>
);

export const Squiggle = () => (
  <svg width="58" height="34" viewBox="0 0 58 34" fill="none" aria-hidden="true">
    <path
      d="M52 2c-6 12-16 20-30 22M22 24l-2-7M22 24l7-3"
      stroke="#2563eb"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
