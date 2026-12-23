/* Procedural artwork drawn to offscreen canvases. Nothing here is a bitmap
   asset: the career carousel textures and the ASCII division
   headers are all painted at runtime from a fixed seed, so they look
   identical on every load. */

const SERIF = '"Instrument Serif", Georgia, serif';
const SANS = '"Hanken Grotesk", system-ui, sans-serif';

function seeded(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function lg(x, a, b, c, d, stops) {
  const g = x.createLinearGradient(a, b, c, d);
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
  return g;
}

function glow(x, color, blur) {
  x.shadowColor = color;
  x.shadowBlur = blur;
}

/* ------------------------------------------------------------------------
   Career carousel frames (2048 x 1024). Order matches TRACKS:
   0 Finance, 1 Trade, 2 Consulting, 3 Quant.
   ------------------------------------------------------------------------ */
export const FRAME_W = 2048;
export const FRAME_H = 1024;

export function frameArt(i) {
  const TW = FRAME_W;
  const TH = FRAME_H;
  const c = document.createElement('canvas');
  c.width = TW;
  c.height = TH;
  const x = c.getContext('2d');
  const rnd = seeded(11 + i * 7);

  if (i === 0) {
    x.fillStyle = lg(x, 0, 0, TW, TH, ['#0f5a43', '#062a20']);
    x.fillRect(0, 0, TW, TH);
    const n = 11;
    for (let k = 0; k < n; k++) {
      const bx = 760 + k * 115;
      const h = 120 + Math.pow(1.3, k) * 38;
      const y = TH - 150 - h;
      x.fillStyle = lg(x, bx, y, bx + 80, y + h, [`rgba(190,255,215,${0.35 + k * 0.06})`, 'rgba(60,200,140,.08)']);
      x.save();
      glow(x, 'rgba(0,0,0,.4)', 40);
      x.fillRect(bx, y, 84, h);
      x.restore();
      x.fillStyle = 'rgba(255,255,255,.55)';
      x.fillRect(bx, y, 84, 3);
    }
    x.strokeStyle = '#d9ffe9';
    x.lineWidth = 5;
    glow(x, '#7dffc0', 30);
    x.beginPath();
    for (let k = 0; k <= n; k++) {
      const px = 800 + k * 115;
      const py = TH - 190 - Math.pow(1.3, k) * 38 - k * 8;
      k ? x.lineTo(px, py) : x.moveTo(px, py);
    }
    x.stroke();
    x.shadowBlur = 0;
  }

  if (i === 1) {
    x.fillStyle = lg(x, 0, 0, 0, TH, ['#240c12', '#070304']);
    x.fillRect(0, 0, TW, TH);
    x.strokeStyle = 'rgba(255,255,255,.05)';
    x.lineWidth = 2;
    for (let k = 0; k < 12; k++) {
      x.beginPath();
      x.moveTo(0, k * 90);
      x.lineTo(TW, k * 90);
      x.stroke();
    }
    let y = 520;
    for (let k = 0; k < 44; k++) {
      const o = y;
      y += (rnd() - 0.52) * 90;
      const up = y < o;
      const col = up ? '#2fe08a' : '#ff4d5a';
      const bx = 640 + k * 30;
      x.strokeStyle = col;
      x.fillStyle = col;
      x.lineWidth = 3;
      glow(x, col, 18);
      x.beginPath();
      x.moveTo(bx + 9, Math.min(o, y) - 30);
      x.lineTo(bx + 9, Math.max(o, y) + 30);
      x.stroke();
      x.fillRect(bx, Math.min(o, y), 18, Math.abs(y - o) + 6);
    }
    x.shadowBlur = 0;
    for (let k = 0; k < 9; k++) {
      const w = 60 + rnd() * 200;
      x.fillStyle = 'rgba(47,224,138,.22)';
      x.fillRect(1900 - w, 230 + k * 30, w, 22);
      x.fillStyle = 'rgba(255,77,90,.22)';
      x.fillRect(1900 - w * 0.8, 560 + k * 30, w * 0.8, 22);
    }
    x.fillStyle = 'rgba(0,0,0,.45)';
    x.fillRect(0, TH - 90, TW, 90);
    x.fillStyle = '#2fe08a';
    x.font = `500 30px ${SANS}`;
    x.fillText('NIFTY 50     SENSEX     BANK NIFTY     USDINR     GOLD     CRUDE     10Y G-SEC', 70, TH - 34);
  }

  if (i === 2) {
    x.fillStyle = lg(x, 0, 0, TW, TH, ['#3a4cff', '#1626c9']);
    x.fillRect(0, 0, TW, TH);
    x.strokeStyle = 'rgba(255,255,255,.9)';
    x.lineWidth = 5;
    x.strokeRect(1020, 150, 860, 680);
    x.beginPath();
    x.moveTo(1450, 150);
    x.lineTo(1450, 830);
    x.moveTo(1020, 490);
    x.lineTo(1880, 490);
    x.stroke();
    [[1700, 300, 70], [1580, 230, 34], [1260, 640, 52], [1700, 690, 90], [1180, 300, 40], [1560, 420, 26], [1290, 420, 60]].forEach((b) => {
      x.save();
      glow(x, 'rgba(0,10,90,.55)', 50);
      x.shadowOffsetY = 18;
      x.fillStyle = 'rgba(255,255,255,.93)';
      x.beginPath();
      x.arc(b[0], b[1], b[2], 0, 7);
      x.fill();
      x.restore();
    });
    x.fillStyle = 'rgba(255,255,255,.85)';
    x.font = `italic 42px ${SERIF}`;
    x.fillText('Impact', 1020, 900);
    x.save();
    x.translate(985, 830);
    x.rotate(-Math.PI / 2);
    x.fillText('Effort', 0, 0);
    x.restore();
  }

  if (i === 3) {
    x.fillStyle = lg(x, 0, 0, TW, TH, ['#1b1450', '#07041a']);
    x.fillRect(0, 0, TW, TH);
    for (let k = 0; k < 420; k++) {
      x.fillStyle = `rgba(255,255,255,${rnd() * 0.7})`;
      x.fillRect(rnd() * TW, rnd() * TH, 1 + rnd() * 2.4, 1 + rnd() * 2.4);
    }
    for (let k = 0; k < 14; k++) {
      let y = 520;
      x.beginPath();
      x.moveTo(0, y);
      for (let n = 1; n <= 64; n++) {
        y += (rnd() - 0.5) * 46;
        x.lineTo(n * 32, y);
      }
      x.strokeStyle = `rgba(142,231,255,${0.12 + k * 0.05})`;
      x.lineWidth = k === 13 ? 5 : 2.5;
      if (k === 13) glow(x, '#8ee7ff', 30);
      x.stroke();
      x.shadowBlur = 0;
    }
    x.fillStyle = 'rgba(255,255,255,.78)';
    x.font = `italic 52px ${SERIF}`;
    x.fillText('dS = μS dt + σS dW', 1240, 880);
  }

  // Shared finish: a slight darkening and film grain.
  x.fillStyle = 'rgba(0,0,0,.18)';
  x.fillRect(0, 0, TW, TH);
  for (let k = 0; k < 9000; k++) {
    x.fillStyle = `rgba(255,255,255,${rnd() * 0.045})`;
    x.fillRect(rnd() * TW, rnd() * TH, 2, 2);
  }
  return c;
}

/* ------------------------------------------------------------------------
   ASCII sources. The sampler turns dark pixels into blank space, so these
   are deliberately bright and dense: large luminous masses, bold strokes.
   ------------------------------------------------------------------------ */
const ASCII_W = 1000;
const ASCII_H = 560;

function asciiCanvas(bg) {
  const c = document.createElement('canvas');
  c.width = ASCII_W;
  c.height = ASCII_H;
  const x = c.getContext('2d');
  x.fillStyle = bg;
  x.fillRect(0, 0, ASCII_W, ASCII_H);
  return [c, x];
}

function grid(x, alpha = 0.35, step = 80) {
  x.strokeStyle = `rgba(200,210,205,${alpha})`;
  x.lineWidth = 1.5;
  for (let gx = 0; gx <= ASCII_W; gx += step) {
    x.beginPath();
    x.moveTo(gx, 0);
    x.lineTo(gx, ASCII_H);
    x.stroke();
  }
  for (let gy = 0; gy <= ASCII_H; gy += step) {
    x.beginPath();
    x.moveTo(0, gy);
    x.lineTo(ASCII_W, gy);
    x.stroke();
  }
}

const ASCII_ART = {
  // Revenue growing year on year: compounding bars with a trend line.
  finance(x) {
    grid(x, 0.18, 70);
    const n = 12;
    const step = 72;
    const x0 = 100;
    const top = (k) => ASCII_H - 40 - (50 + Math.pow(1.27, k) * 28);
    for (let k = 0; k < n; k++) {
      const bx = x0 + k * step;
      const g = x.createLinearGradient(0, top(k), 0, ASCII_H - 40);
      g.addColorStop(0, 'rgba(230,255,240,0.95)');
      g.addColorStop(1, 'rgba(120,230,170,0.25)');
      x.fillStyle = g;
      x.fillRect(bx, top(k), step - 18, ASCII_H - 40 - top(k));
    }
    x.strokeStyle = '#fff';
    x.lineWidth = 8;
    x.beginPath();
    for (let k = 0; k < n; k++) {
      const px = x0 + k * step + (step - 18) / 2;
      const py = top(k) - 26;
      k ? x.lineTo(px, py) : x.moveTo(px, py);
    }
    x.stroke();
  },

  // A plain candlestick chart: bold bodies and wicks, a moving average, and
  // volume along the bottom. Up candles are solid white, down candles a
  // dimmer red, so the two read as different densities in characters.
  trade(x) {
    grid(x, 0.16, 70);
    const r = seeded(42);
    const N = 26;
    const step = 35;
    const x0 = 60;
    const candles = [];
    let price = 100;
    for (let i = 0; i < N; i++) {
      const o = price;
      const c = o + (r() - 0.42) * 14;
      const h = Math.max(o, c) + r() * 7;
      const l = Math.min(o, c) - r() * 7;
      candles.push({ o, c, h, l, v: 0.3 + r() * 0.7 });
      price = c;
    }
    const hi = Math.max(...candles.map((k) => k.h));
    const lo = Math.min(...candles.map((k) => k.l));
    const ys = (v) => 50 + ((hi - v) / (hi - lo)) * 380;
    const cx = (i) => x0 + i * step;

    candles.forEach((k, i) => {
      x.fillStyle = k.c >= k.o ? 'rgba(255,255,255,0.32)' : 'rgba(255,160,160,0.22)';
      const vh = k.v * 70;
      x.fillRect(cx(i) - 10, 545 - vh, 20, vh);
    });

    candles.forEach((k, i) => {
      const col = k.c >= k.o ? '#ffffff' : 'rgba(255,165,165,0.78)';
      x.strokeStyle = col;
      x.fillStyle = col;
      x.lineWidth = 4;
      x.beginPath();
      x.moveTo(cx(i), ys(k.h));
      x.lineTo(cx(i), ys(k.l));
      x.stroke();
      const top = ys(Math.max(k.o, k.c));
      x.fillRect(cx(i) - 11, top, 22, Math.max(8, Math.abs(ys(k.o) - ys(k.c))));
    });

    x.strokeStyle = 'rgba(255,230,200,0.7)';
    x.lineWidth = 3;
    x.beginPath();
    candles.forEach((_, i) => {
      const win = candles.slice(Math.max(0, i - 4), i + 1);
      const ma = win.reduce((sum, k) => sum + k.c, 0) / win.length;
      i ? x.lineTo(cx(i), ys(ma)) : x.moveTo(cx(i), ys(ma));
    });
    x.stroke();
  },

  // The whole 2x2 prioritisation matrix, axes and all, with bubbles of
  // different sizes in each quadrant.
  consulting(x) {
    const L = 150;
    const T = 40;
    const R = 960;
    const B = 470;
    const mx = (L + R) / 2;
    const my = (T + B) / 2;
    x.strokeStyle = 'rgba(235,240,255,0.95)';
    x.lineWidth = 9;
    x.strokeRect(L, T, R - L, B - T);
    x.lineWidth = 6;
    x.beginPath();
    x.moveTo(mx, T);
    x.lineTo(mx, B);
    x.moveTo(L, my);
    x.lineTo(R, my);
    x.stroke();

    // Axis arrows below and left of the box.
    x.beginPath();
    x.moveTo(L, B + 50);
    x.lineTo(R - 20, B + 50);
    x.moveTo(R - 40, B + 34);
    x.lineTo(R - 18, B + 50);
    x.lineTo(R - 40, B + 66);
    x.moveTo(L - 60, B);
    x.lineTo(L - 60, T + 20);
    x.moveTo(L - 76, T + 40);
    x.lineTo(L - 60, T + 18);
    x.lineTo(L - 44, T + 40);
    x.stroke();

    [
      [770, 120, 58], [870, 190, 30], [690, 175, 24],
      [330, 130, 34], [250, 190, 18],
      [800, 370, 46], [880, 420, 20],
      [300, 370, 64], [440, 410, 22],
    ].forEach(([bx, by, br]) => {
      x.fillStyle = 'rgba(245,247,255,0.96)';
      x.beginPath();
      x.arc(bx, by, br, 0, Math.PI * 2);
      x.fill();
    });
  },

  // The normal distribution: a histogram of returns with its bell-shaped
  // density drawn over it, and the mean and ±1σ, ±2σ marked underneath.
  quant(x) {
    const L = 80;
    const R = 960;
    const base = 470;
    const mid = (L + R) / 2;
    const sigma = (R - L) / 7;
    const peak = 400;
    const pdf = (px) => Math.exp(-((px - mid) ** 2) / (2 * sigma * sigma));
    const r = seeded(9);

    // Histogram bars, jittered a little so it reads as sampled data.
    const bw = 30;
    for (let bx = L; bx < R; bx += bw + 6) {
      const h = peak * pdf(bx + bw / 2) * (0.9 + r() * 0.16);
      if (h < 4) continue;
      x.fillStyle = 'rgba(225,240,248,0.55)';
      x.fillRect(bx, base - h, bw, h);
    }

    // Density curve.
    x.strokeStyle = '#ffffff';
    x.lineWidth = 8;
    x.beginPath();
    for (let px = L - 40; px <= R + 40; px += 4) {
      const py = base - peak * 1.02 * pdf(px);
      px === L - 40 ? x.moveTo(px, py) : x.lineTo(px, py);
    }
    x.stroke();

    // Baseline and sigma ticks.
    x.lineWidth = 5;
    x.beginPath();
    x.moveTo(L - 40, base);
    x.lineTo(R + 40, base);
    x.stroke();
    x.lineWidth = 4;
    [-2, -1, 0, 1, 2].forEach((k) => {
      const tx = mid + k * sigma;
      x.beginPath();
      x.moveTo(tx, base);
      x.lineTo(tx, k === 0 ? base - peak - 20 : base + 24);
      x.stroke();
    });
    x.font = `italic 400 54px ${SERIF}`;
    x.fillStyle = 'rgba(240,248,255,0.9)';
    x.textAlign = 'center';
    x.fillText('μ', mid, base + 70);
    x.fillText('σ', mid + sigma, base + 70);
    x.fillText('2σ', mid + 2 * sigma, base + 70);
    x.textAlign = 'left';
  },
};

const ASCII_BG = {
  finance: '#06140f',
  trade: '#12060a',
  consulting: '#070a24',
  quant: '#06051a',
};

const cache = new Map();

export function asciiArt(key) {
  if (cache.has(key)) return cache.get(key);
  const [c, x] = asciiCanvas(ASCII_BG[key] || '#070907');
  ASCII_ART[key]?.(x);
  const url = c.toDataURL('image/png');
  cache.set(key, url);
  return url;
}

export const asciiBackground = (key) => ASCII_BG[key] || '#070907';

/* ------------------------------------------------------------------------
   Library preview pages for the career carousel: a tall, paper-coloured
   mock of a division's catalogue (header, hero, numbered resource rows).
   The card shows a window onto it and slowly scrolls, like someone browsing.
   ------------------------------------------------------------------------ */
export const PREVIEW_W = 1600;
export const PREVIEW_H = 2600;

const MONO = '"JetBrains Mono", ui-monospace, monospace';
const TAG_NAME = { free: 'FREE', book: 'BOOK', course: 'COURSE', video: 'VIDEO', tool: 'TOOL', pdf: 'PDF', audio: 'AUDIO', topic: 'TOPIC' };

function clip(x, text, max) {
  if (x.measureText(text).width <= max) return text;
  let t = text;
  while (t.length > 3 && x.measureText(`${t}…`).width > max) t = t.slice(0, -1);
  return `${t}…`;
}

export function previewArt({ title, tagline, count, ink, sections }) {
  const c = document.createElement('canvas');
  c.width = PREVIEW_W;
  c.height = PREVIEW_H;
  const x = c.getContext('2d');
  const W = PREVIEW_W;
  const M = 110;
  const paper = '#f2efe7';
  const text = '#151614';
  const mute = '#6b695f';
  const rule = 'rgba(21,22,20,0.16)';

  x.fillStyle = paper;
  x.fillRect(0, 0, W, PREVIEW_H);

  // Mock site bar.
  x.fillStyle = '#070907';
  x.fillRect(0, 0, W, 96);
  x.fillStyle = '#eceee8';
  x.font = `600 30px ${SANS}`;
  x.fillText('FinTech', M, 60);
  x.font = `italic 36px ${SERIF}`;
  x.fillText('Society', M + 122, 60);
  x.font = `500 24px ${MONO}`;
  x.fillStyle = 'rgba(236,238,232,0.6)';
  x.textAlign = 'right';
  x.fillText(`LIBRARY / ${title.toUpperCase()}`, W - M, 58);
  x.textAlign = 'left';

  // Hero.
  let y = 230;
  x.fillStyle = ink;
  x.font = `500 26px ${MONO}`;
  x.fillText(`${title.toUpperCase()} DIVISION · ${count} ENTRIES`, M, y);
  y += 120;
  x.fillStyle = text;
  x.font = `400 128px ${SERIF}`;
  const words = tagline.replace(/\.$/, '').split(' ');
  let line = '';
  const lines = [];
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (x.measureText(next).width > W - M * 2 && line) {
      lines.push(line);
      line = w;
    } else line = next;
  }
  lines.push(line);
  lines.slice(0, 3).forEach((l, i) => {
    x.font = i === lines.length - 1 ? `italic 400 128px ${SERIF}` : `400 128px ${SERIF}`;
    x.fillStyle = i === lines.length - 1 ? ink : text;
    x.fillText(l, M, y + i * 124);
  });
  y += Math.min(lines.length, 3) * 124 + 60;

  // Chapters with ruled entries, two columns.
  const colW = (W - M * 2 - 70) / 2;
  sections.forEach((s, si) => {
    if (y > PREVIEW_H - 200) return;
    x.fillStyle = text;
    x.fillRect(M, y, W - M * 2, 4);
    y += 70;
    x.fillStyle = ink;
    x.font = `italic 400 64px ${SERIF}`;
    x.fillText(String(si + 1).padStart(2, '0'), M, y);
    x.fillStyle = text;
    x.font = `400 64px ${SERIF}`;
    x.fillText(clip(x, s.title, W - M * 2 - 260), M + 120, y);
    x.fillStyle = mute;
    x.font = `500 22px ${MONO}`;
    x.textAlign = 'right';
    x.fillText(`${s.items.length} ${s.items.length === 1 ? 'ENTRY' : 'ENTRIES'}`, W - M, y - 8);
    x.textAlign = 'left';
    y += 50;
    s.items.slice(0, 6).forEach((it, ii) => {
      const col = ii % 2;
      const cx = M + 120 + col * (colW + 35) - (col ? 60 : 0);
      const cw = colW - 60;
      const cy = y + Math.floor(ii / 2) * 150;
      x.fillStyle = rule;
      x.fillRect(cx, cy, cw, 2);
      x.font = `500 20px ${MONO}`;
      x.fillStyle = ink;
      x.fillText(`${si + 1}.${String(ii + 1).padStart(2, '0')}`, cx, cy + 40);
      x.fillStyle = mute;
      x.fillText(TAG_NAME[it.tag] || 'ENTRY', cx + 90, cy + 40);
      x.fillStyle = text;
      x.font = `400 44px ${SERIF}`;
      x.fillText(clip(x, it.title, cw), cx, cy + 95);
      x.fillStyle = ink;
      x.font = `600 22px ${SANS}`;
      x.fillText('Open ↗', cx, cy + 132);
    });
    y += Math.ceil(Math.min(s.items.length, 6) / 2) * 150 + 50;
  });

  // Fine paper grain.
  const r = seeded(31);
  for (let k = 0; k < 6000; k++) {
    x.fillStyle = `rgba(0,0,0,${r() * 0.035})`;
    x.fillRect(r() * W, r() * PREVIEW_H, 2, 2);
  }
  return c;
}
