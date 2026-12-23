import { ALL } from './index.js';

/* Book covers for the 3D shelf: every PDF and book in the library, bound in
   cloth from its division's palette. */
const CLOTH = {
  quant: ['#140f30', '#241b5c', '#0f2a3d', '#e9e4f5'],
  consulting: ['#1f33e0', '#16277a', '#0b1e4b', '#efe8d4'],
  finance: ['#0b3d2e', '#14523d', '#1d2a24', '#f1ece0'],
  trade: ['#3a0f17', '#5c1622', '#25252a', '#faf7ee'],
};

const FOIL_ON_LIGHT = {
  quant: '#241b5c',
  consulting: '#1f33e0',
  finance: '#0b3d2e',
  trade: '#5c1622',
};

function pick(list, key) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return list[h % list.length];
}

// "Module 4: Futures Trading" reads better on a spine as "Futures Trading".
const tidy = (t) => t.replace(/^(Module|Series)\s+[\w-]+:\s*/i, '');

export const SHELF = ALL.filter((r) => r.tag === 'pdf' || r.tag === 'book').map((r, i) => {
  const color = pick(CLOTH[r.division], r.id);
  const light = color.startsWith('#e') || color.startsWith('#f');
  return {
    ...r,
    title: tidy(r.title),
    fullTitle: r.title,
    date: `${r.divisionTitle.toUpperCase()} · NO. ${String(i + 1).padStart(2, '0')}`,
    color,
    foil: light ? FOIL_ON_LIGHT[r.division] : '#f2ead8',
  };
});

/* A shorter, mixed selection for the home page: alternate divisions so the
   first screen of the shelf is not all one colour. */
export const SHELF_FEATURED = (() => {
  const groups = ['trade', 'consulting', 'finance', 'quant'].map((k) => SHELF.filter((b) => b.division === k));
  const out = [];
  for (let i = 0; out.length < 28 && i < 40; i++) {
    for (const g of groups) if (g[i] && out.length < 28) out.push(g[i]);
  }
  return out;
})();
