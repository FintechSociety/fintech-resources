/* Decorative desk objects that float around the hero.
   Drawn as SVG so they stay self-contained and license-clean. */

const Shadow = ({ id, dy = 10, blur = 12, o = 0.18 }) => (
  <filter id={id} x="-40%" y="-40%" width="190%" height="190%">
    <feDropShadow dx="2" dy={dy} stdDeviation={blur} floodColor="#0d111b" floodOpacity={o} />
  </filter>
);

export const Book = () => (
  <svg viewBox="0 0 200 150" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="bkA" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3b5bdb" /><stop offset="1" stopColor="#1e3a8a" />
      </linearGradient>
      <linearGradient id="bkB" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dbe3ec" />
      </linearGradient>
      <Shadow id="bkS" dy={12} blur={14} o={0.22} />
    </defs>
    <g filter="url(#bkS)">
      <path d="M28 44 100 16l72 28-72 28z" fill="url(#bkA)" />
      <path d="M28 44v26l72 28V72z" fill="#16307a" />
      <path d="M172 44v26l-72 28V72z" fill="#254ec4" />
      <path d="M34 70v8l66 26v-8z" fill="url(#bkB)" opacity="0.95" />
      <path d="M166 70v8l-66 26v-8z" fill="#eef2f7" opacity="0.9" />
      <path d="M60 36 100 21l16 6-40 15z" fill="#ffffff" opacity="0.22" />
    </g>
  </svg>
);

export const Calculator = () => (
  <svg viewBox="0 0 150 190" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="cbA" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f8fafc" /><stop offset="1" stopColor="#d9e1ea" />
      </linearGradient>
      <Shadow id="cS" dy={12} blur={14} o={0.2} />
    </defs>
    <g filter="url(#cS)">
      <rect x="10" y="8" width="130" height="174" rx="16" fill="url(#cbA)" stroke="#c6d1dd" strokeWidth="1.5" />
      <rect x="24" y="24" width="102" height="34" rx="7" fill="#20303f" />
      <rect x="94" y="36" width="24" height="6" rx="3" fill="#6ee7b7" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={26 + c * 34} y={72 + r * 25}
            width="26" height="18" rx="6"
            fill={c === 2 && r > 1 ? '#2563eb' : '#ffffff'}
            stroke="#cbd6e2" strokeWidth="1"
          />
        ))
      )}
    </g>
  </svg>
);

export const Clip = () => (
  <svg viewBox="0 0 120 170" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="clA" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#e8eef5" /><stop offset="0.45" stopColor="#ffffff" />
        <stop offset="1" stopColor="#aebccb" />
      </linearGradient>
      <Shadow id="clS" dy={9} blur={10} o={0.22} />
    </defs>
    <g filter="url(#clS)">
      <path
        d="M40 148V44a22 22 0 0 1 44 0v92a13 13 0 0 1-26 0V56a5 5 0 0 1 10 0v88"
        stroke="url(#clA)" strokeWidth="13" strokeLinecap="round" fill="none"
      />
    </g>
  </svg>
);

export const Pencil = () => (
  <svg viewBox="0 0 90 250" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="pcA" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#f0b429" /><stop offset="0.5" stopColor="#fbd15b" />
        <stop offset="1" stopColor="#d69408" />
      </linearGradient>
      <Shadow id="pS" dy={10} blur={12} o={0.2} />
    </defs>
    <g filter="url(#pS)">
      <rect x="26" y="42" width="38" height="176" fill="url(#pcA)" />
      <rect x="26" y="22" width="38" height="22" rx="3" fill="#e35d6a" />
      <rect x="26" y="40" width="38" height="7" fill="#c0c8d2" />
      <path d="M26 218h38l-19 26z" fill="#f2ddc0" />
      <path d="M38 234h14l-7 10z" fill="#2b2b2b" />
      <rect x="45" y="42" width="9" height="176" fill="#ffffff" opacity="0.25" />
    </g>
  </svg>
);

export const Coins = () => (
  <svg viewBox="0 0 190 130" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="cnA" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fcd34d" /><stop offset="1" stopColor="#d99e09" />
      </linearGradient>
      <Shadow id="cnS" dy={10} blur={12} o={0.2} />
    </defs>
    <g filter="url(#cnS)">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(0 ${-i * 17})`}>
          <ellipse cx="95" cy="98" rx="56" ry="19" fill="#b8830a" />
          <ellipse cx="95" cy="93" rx="56" ry="19" fill="url(#cnA)" />
        </g>
      ))}
      <ellipse cx="95" cy="42" rx="38" ry="12" fill="#fde68a" opacity="0.55" />
    </g>
  </svg>
);

export const Note = () => (
  <svg viewBox="0 0 170 170" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="ntA" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff8b8" /><stop offset="1" stopColor="#fbe96b" />
      </linearGradient>
      <Shadow id="ntS" dy={10} blur={12} o={0.18} />
    </defs>
    <g filter="url(#ntS)">
      <path d="M14 14h142v122l-30 20H14z" fill="url(#ntA)" />
      <path d="M126 156v-20h30z" fill="#e0cf4a" />
      <g stroke="#c9b53f" strokeWidth="5" strokeLinecap="round" opacity="0.65">
        <path d="M36 52h98M36 76h98M36 100h64" />
      </g>
    </g>
  </svg>
);

export default function Props() {
  return (
    <div className="props" aria-hidden="true">
      <span className="prop prop-book"><Book /></span>
      <span className="prop prop-clip"><Clip /></span>
      <span className="prop prop-pencil"><Pencil /></span>
      <span className="prop prop-calc"><Calculator /></span>
      <span className="prop prop-coins"><Coins /></span>
      <span className="prop prop-note"><Note /></span>
    </div>
  );
}
