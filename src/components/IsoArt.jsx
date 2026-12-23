import { useEffect, useRef } from 'react';

/* Isometric line-art scene for the contact section: a classical bank
   standing on a phone, coins, a bar-chart tower, floating message tiles and
   a paper plane. Everything is drawn from a tiny isometric projection, so
   it stays crisp at any size and needs no image assets.

   World axes: x runs down-right, y runs down-left, z runs up. */

const C = 0.866;
const S = 0.5;
const P = (x, y, z) => [(x - y) * C, (x + y) * S - z];
const pts = (...list) => list.map((p) => P(...p).map((n) => n.toFixed(1)).join(',')).join(' ');

/* Matrices that map flat 2D drawing onto a plane in the scene. */
const onFloor = (x, y, z) => {
  const [X, Y] = P(x, y, z);
  return `matrix(${C},${S},${-C},${S},${X.toFixed(1)},${Y.toFixed(1)})`;
};
const onFront = (x, y, z) => {
  // A plane of constant y (the bank's facade): u runs along +x, v runs down.
  const [X, Y] = P(x, y, z);
  return `matrix(${C},${S},0,1,${X.toFixed(1)},${Y.toFixed(1)})`;
};

function Box({ x, y, z, w, d, h, className = '' }) {
  return (
    <g className={className}>
      <polygon className="f-top" points={pts([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} />
      <polygon className="f-x" points={pts([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} />
      <polygon className="f-y" points={pts([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} />
    </g>
  );
}

/* Upright cylinder: a front band plus a top ellipse. */
function Cylinder({ x, y, z0, z1, r, cap = true, className = '' }) {
  const rx = r * 1.2247;
  const ry = r * 0.7071;
  const [bx, by] = P(x, y, z0);
  const [tx, ty] = P(x, y, z1);
  const band = `M${bx - rx},${by} A${rx},${ry} 0 0 0 ${bx + rx},${by} L${tx + rx},${ty} L${tx - rx},${ty} Z`;
  return (
    <g className={className}>
      <path className="f-x" d={band} />
      <line className="hl" x1={bx - rx * 0.35} y1={by + ry * 0.9} x2={tx - rx * 0.35} y2={ty + ry * 0.9} />
      {cap && <ellipse className="f-top" cx={tx} cy={ty} rx={rx} ry={ry} />}
    </g>
  );
}

function Coin({ x, y, z, r = 11, t = 4 }) {
  return (
    <g className="coin">
      <Cylinder x={x} y={y} z0={z} z1={z + t} r={r} />
      <g transform={onFloor(x, y, z + t)}>
        <circle r={r * 0.72} className="coin-ring" />
        <text className="coin-mark" textAnchor="middle" dominantBaseline="central" fontSize={r * 1.05}>₹</text>
      </g>
    </g>
  );
}

/* A message tile standing upright, its face toward the viewer's left. */
function Tile({ x, y, z, size = 38, children }) {
  const [dx, dy] = [4.3, -2.5];
  return (
    <g className="tile">
      <g transform={`translate(${dx},${dy})`}>
        <g transform={onFront(x, y, z + size)}>
          <rect width={size} height={size} rx={9} className="f-x" />
        </g>
      </g>
      <g transform={onFront(x, y, z + size)}>
        <path className="f-y" d={`M9,0 H${size - 9} A9,9 0 0 1 ${size},9 V${size - 9} A9,9 0 0 1 ${size - 9},${size} H18 L9,${size + 9} V${size} A9,9 0 0 1 0,${size - 9} V9 A9,9 0 0 1 9,0 Z`} />
        <g transform={`translate(${size / 2},${size / 2})`}>{children}</g>
      </g>
    </g>
  );
}

export default function IsoArt() {
  const ref = useRef(null);

  // Gentle parallax: floating pieces drift a few pixels with the pointer.
  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onMove = (e) => {
      const r = svg.getBoundingClientRect();
      const mx = (e.clientX - r.left) / r.width - 0.5;
      const my = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        svg.style.setProperty('--mx', mx.toFixed(3));
        svg.style.setProperty('--my', my.toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  const cols = [92, 116, 140, 164, 188, 212];

  return (
    <svg ref={ref} className="iso" viewBox="-240 -222 545 480" role="img" aria-label="Line drawing of a classical bank standing on a phone, with coins, a chart and message tiles floating around it">
      {/* Phone: a rounded slab, its side shown by a lower copy of the top. */}
      <g className="phone">
        <g transform={onFloor(0, 0, 0)}>
          <rect width="300" height="170" rx="24" className="f-x" />
        </g>
        <g transform={onFloor(0, 0, 12)}>
          <rect width="300" height="170" rx="24" className="f-top" />
          <rect x="12" y="12" width="276" height="146" rx="14" className="screen" />
          <circle cx="150" cy="164" r="2.5" className="ink-fill" />
        </g>
        {/* Side buttons along the front edge */}
        <polyline className="ink" points={pts([300, 60, 4], [300, 82, 4])} />
        <polyline className="ink" points={pts([300, 92, 4], [300, 104, 4])} />
        <polyline className="dots" points={pts([60, 170, 5], [110, 170, 5])} />
      </g>

      {/* Coins lying on the screen */}
      <Coin x={36} y={46} z={12} />
      <Coin x={62} y={150} z={12} />
      <Coin x={36} y={150} z={12} />
      <Coin x={36} y={150} z={16} />
      <Coin x={36} y={150} z={20} />

      {/* Bar-chart tower */}
      <Box x={252} y={132} z={12} w={12} d={14} h={22} />
      <Box x={268} y={132} z={12} w={12} d={14} h={38} />
      <Box x={284} y={132} z={12} w={12} d={14} h={58} className="accent" />

      {/* The bank */}
      <g className="bank">
        <Box x={60} y={30} z={12} w={180} d={112} h={6} />
        <Box x={66} y={36} z={18} w={168} d={100} h={6} />
        <Box x={72} y={42} z={24} w={156} d={90} h={6} />
        <Box x={84} y={48} z={30} w={132} d={64} h={78} />

        {/* Windows and door on the wall behind the columns */}
        <g transform={onFront(84, 112, 108)}>
          {[16, 40, 88, 112].map((u) => (
            <g key={u}>
              <rect x={u} y="12" width="12" height="18" rx="6" className="ink-fill" />
              <rect x={u} y="40" width="12" height="18" className="ink-fill" />
            </g>
          ))}
          <path d="M56,78 V48 A10,10 0 0 1 76,48 V78 Z" className="ink-fill" />
          <line x1="66" y1="40" x2="66" y2="78" className="hl" />
        </g>

        {/* Columns with bases and capitals */}
        {cols.map((cx) => (
          <g key={cx}>
            <Box x={cx - 6} y={118} z={30} w={12} d={12} h={3} />
            <Cylinder x={cx} y={124} z0={33} z1={104} r={5} />
            <Box x={cx - 7} y={117} z={104} w={14} d={14} h={4} />
          </g>
        ))}

        {/* Entablature with the frieze lettering */}
        <Box x={76} y={44} z={108} w={148} d={88} h={15} />
        <g transform={onFront(76, 132, 123)}>
          <text x="74" y="10.5" textAnchor="middle" className="frieze">FINTECH SOCIETY</text>
          {Array.from({ length: 18 }, (_, i) => (
            <rect key={i} x={6 + i * 8} y="12.5" width="3" height="2" className="ink-fill" />
          ))}
        </g>

        {/* Pediment: two roof slopes and the front triangle */}
        <polygon className="f-top" points={pts([76, 44, 123], [150, 44, 152], [150, 132, 152], [76, 132, 123])} />
        <polygon className="f-x" points={pts([150, 44, 152], [224, 44, 123], [224, 132, 123], [150, 132, 152])} />
        <polygon className="f-y" points={pts([76, 132, 123], [224, 132, 123], [150, 132, 152])} />
        <polygon className="ink-line" points={pts([92, 132, 126], [208, 132, 126], [150, 132, 147])} />
        <circle className="ink-line" transform={onFront(150, 132, 136)} r="5" />
      </g>

      {/* Floating pieces: each bobs on its own rhythm and drifts with the pointer */}
      <g className="float f1">
        <Tile x={-40} y={150} z={70}>
          {/* Envelope */}
          <rect x="-11" y="-8" width="22" height="16" rx="2" className="ink-line" />
          <polyline points="-11,-7 0,2 11,-7" className="ink-line" />
        </Tile>
      </g>
      <g className="float f2">
        <Tile x={250} y={40} z={150}>
          {/* Bar chart */}
          <rect x="-10" y="2" width="5" height="8" className="ink-fill" />
          <rect x="-2.5" y="-4" width="5" height="14" className="ink-fill" />
          <rect x="5" y="-10" width="5" height="20" className="ink-fill" />
        </Tile>
      </g>
      <g className="float f3">
        <Tile x={110} y={20} z={200}>
          <text textAnchor="middle" dominantBaseline="central" className="tile-at">@</text>
        </Tile>
      </g>
      <g className="float f4">
        <Coin x={-60} y={60} z={150} r={13} t={5} />
      </g>
      <g className="float f5">
        <Coin x={300} y={-30} z={95} r={10} />
      </g>

      {/* Paper plane on its flight path */}
      <g className="plane-wrap">
        <path className="trail" d="M-235,-40 C-200,-140 -110,-190 -40,-205" />
        <g className="plane" transform="translate(-40,-205) rotate(-12)">
          <polygon points="0,0 -34,10 -22,14" className="f-top" />
          <polygon points="0,0 -22,14 -18,24" className="f-x" />
          <polyline points="0,0 -22,14" className="ink" />
        </g>
      </g>
    </svg>
  );
}
