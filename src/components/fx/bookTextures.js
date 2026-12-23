import * as THREE from 'three';

/* Cloth-bound cover, spine and page-edge textures for the 3D bookshelf.
   Ported from @componentry/newsletter-bookshelf; type is set in Instrument
   Serif and JetBrains Mono to match the site. */

export function hash(input) {
  let value = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    value ^= input.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

export function seeded(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let next = value;
    next = Math.imul(next ^ (next >>> 15), next | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

export function luminance(hex) {
  const color = parseInt(hex.slice(1), 16);
  const ch = (v) => {
    const n = v / 255;
    return n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  };
  return ch((color >> 16) & 255) * 0.2126 + ch((color >> 8) & 255) * 0.7152 + ch(color & 255) * 0.0722;
}

const SERIF = '"Instrument Serif", Georgia, serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

function drawMotif(ctx, motif, x, y, size, color) {
  ctx.save();
  ctx.translate(x + size / 2, y + size / 2);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.035);
  if (motif === 0) {
    for (let i = -2; i <= 2; i += 1) {
      ctx.beginPath();
      ctx.arc(0, 0, size * (0.12 + i * 0.035), 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (motif === 1) {
    ctx.rotate(Math.PI / 4);
    for (let i = -1; i <= 1; i += 1) {
      const s = size * (0.24 + i * 0.055);
      ctx.strokeRect(-s, -s, s * 2, s * 2);
    }
  } else if (motif === 2) {
    for (let i = 0; i < 6; i += 1) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.roundRect(-size * 0.045, -size * 0.36, size * 0.09, size * 0.28, size * 0.04);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.11, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === 3) {
    ctx.beginPath();
    for (let i = 0; i < 12; i += 1) {
      const r = i % 2 ? size * 0.17 : size * 0.35;
      const a = -Math.PI / 2 + (i * Math.PI) / 6;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.stroke();
  } else if (motif === 4) {
    for (let row = -2; row <= 2; row += 1) {
      for (let col = -2; col <= 2; col += 1) {
        if ((row + col) % 2 === 0) {
          ctx.beginPath();
          ctx.arc(col * size * 0.13, row * size * 0.13, size * 0.035, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  } else if (motif === 5) {
    for (let i = -2; i <= 2; i += 1) {
      ctx.beginPath();
      ctx.moveTo(-size * 0.34, i * size * 0.12);
      ctx.bezierCurveTo(-size * 0.12, i * size * 0.12 - size * 0.11, size * 0.12, i * size * 0.12 + size * 0.11, size * 0.34, i * size * 0.12);
      ctx.stroke();
    }
  } else if (motif === 6) {
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.37);
    ctx.lineTo(size * 0.34, size * 0.28);
    ctx.lineTo(-size * 0.34, size * 0.28);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, size * 0.02, size * 0.11, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-size * 0.035, -size * 0.36, size * 0.07, size * 0.72);
    ctx.fillRect(-size * 0.36, -size * 0.035, size * 0.72, size * 0.07);
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.25, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function addNoise(ctx, w, h, seed) {
  const image = ctx.getImageData(0, 0, w, h);
  const r = seeded(seed);
  const d = image.data;
  for (let o = 0; o < d.length; o += 4) {
    const n = (r() - 0.5) * 5;
    d[o] = Math.max(0, Math.min(255, d[o] + n));
    d[o + 1] = Math.max(0, Math.min(255, d[o + 1] + n));
    d[o + 2] = Math.max(0, Math.min(255, d[o + 2] + n));
  }
  ctx.putImageData(image, 0, 0);
}

function clothWeave(ctx, w, h, seed) {
  const r = seeded(seed);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.globalCompositeOperation = 'multiply';
  for (let x = 0.5; x < w; x += 3) {
    ctx.strokeStyle = `rgba(18, 16, 14, ${0.03 + r() * 0.035})`;
    ctx.lineWidth = 0.35 + r() * 0.3;
    ctx.beginPath();
    ctx.moveTo(x + (r() - 0.5) * 0.5, 0);
    ctx.lineTo(x + (r() - 0.5) * 0.5, h);
    ctx.stroke();
  }
  ctx.globalCompositeOperation = 'screen';
  for (let y = 0.5; y < h; y += 3) {
    ctx.strokeStyle = `rgba(255, 248, 232, ${0.035 + r() * 0.03})`;
    ctx.lineWidth = 0.3 + r() * 0.25;
    ctx.beginPath();
    ctx.moveTo(0, y + (r() - 0.5) * 0.5);
    ctx.lineTo(w, y + (r() - 0.5) * 0.5);
    ctx.stroke();
  }
  ctx.globalCompositeOperation = 'source-over';
  const edge = ctx.createLinearGradient(0, 0, w, 0);
  edge.addColorStop(0, 'rgba(0,0,0,.16)');
  edge.addColorStop(0.045, 'rgba(0,0,0,.025)');
  edge.addColorStop(0.5, 'rgba(255,255,255,.025)');
  edge.addColorStop(0.955, 'rgba(0,0,0,.025)');
  edge.addColorStop(1, 'rgba(0,0,0,.18)');
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

function toTexture(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

/* One paper texture is shared by every book: it is the slowest to paint and
   the page edges are barely visible. */
let sharedPaper = null;
export function paperTexture() {
  if (sharedPaper) return sharedPaper;
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');
  const r = seeded(hash('paper'));
  ctx.fillStyle = '#eee9dc';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  addNoise(ctx, canvas.width, canvas.height, hash('paper-noise'));
  for (let y = 0.5; y < canvas.height; y += 2) {
    const warm = Math.floor(116 + r() * 35);
    ctx.strokeStyle = `rgba(${warm}, ${warm - 6}, ${warm - 17}, ${0.09 + r() * 0.1})`;
    ctx.lineWidth = r() > 0.94 ? 1 : 0.42;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y + (r() - 0.5) * 0.8);
    ctx.stroke();
  }
  const edge = ctx.createLinearGradient(0, 0, canvas.width, 0);
  edge.addColorStop(0, 'rgba(96,72,42,.2)');
  edge.addColorStop(0.5, 'rgba(255,255,255,.16)');
  edge.addColorStop(1, 'rgba(96,72,42,.18)');
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  sharedPaper = toTexture(canvas);
  return sharedPaper;
}

function wrapLines(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width < maxWidth || !line) line = next;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function coverTexture(book, brand, face) {
  const canvas = document.createElement('canvas');
  canvas.width = face === 'cover' ? 448 : 104;
  canvas.height = 672;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;

  ctx.fillStyle = book.color;
  ctx.fillRect(0, 0, W, canvas.height);
  addNoise(ctx, W, canvas.height, hash(`${book.id}-${face}-noise`));
  clothWeave(ctx, W, canvas.height, hash(`${book.id}-${face}-weave`));
  ctx.fillStyle = book.foil;
  ctx.strokeStyle = book.foil;
  ctx.textBaseline = 'top';
  ctx.shadowColor = 'rgba(0, 0, 0, .3)';
  ctx.shadowBlur = 1.4;
  ctx.shadowOffsetX = 0.8;
  ctx.shadowOffsetY = 1.1;

  if (face === 'cover') {
    const margin = 48;
    ctx.font = `500 17px ${MONO}`;
    ctx.fillText(book.date, margin, 50);
    ctx.font = `400 56px ${SERIF}`;
    const lines = wrapLines(ctx, book.title, W - margin * 2).slice(0, 5);
    lines.forEach((t, i) => ctx.fillText(t, margin, 150 + i * 56));
    ctx.fillRect(margin, 150 + lines.length * 56 + 22, 80, 4);
    drawMotif(ctx, book.motif, 276, 450, 112, book.foil);
    ctx.font = `500 15px ${MONO}`;
    ctx.fillText(brand.toUpperCase(), margin, 610);
  } else {
    const g = ctx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, 'rgba(0,0,0,.28)');
    g.addColorStop(0.18, 'rgba(0,0,0,0)');
    g.addColorStop(0.82, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(0,0,0,.28)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, canvas.height);
    ctx.fillStyle = book.foil;
    ctx.fillRect(20, 24, W - 40, 3);
    ctx.fillRect(20, 616, W - 40, 3);
    ctx.save();
    ctx.translate(W / 2, 50);
    ctx.rotate(Math.PI / 2);
    ctx.font = `400 38px ${SERIF}`;
    const title = book.title.length > 30 ? `${book.title.slice(0, 28)}…` : book.title;
    ctx.fillText(title, 0, 14);
    ctx.restore();
    drawMotif(ctx, book.motif, 27, 545, 50, book.foil);
  }
  return toTexture(canvas);
}
