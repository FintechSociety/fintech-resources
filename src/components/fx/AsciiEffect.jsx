import { useEffect, useRef } from 'react';

/* Renders an image as a live field of characters on a 2D canvas.
   Ported from @componentry/ascii-effect. Changes from the original: plain
   JSX/CSS instead of Tailwind, and the animation loop sleeps while the canvas
   is scrolled out of view so a long page does not keep burning CPU. */

const IMAGE_COLORS = ['#f4f4f5', '#a1a1aa'];
const FLOW_COLORS = ['#e2e8f0', '#67e8f9', '#818cf8'];
const GLITCH_COLORS = ['#ecfccb', '#a3e635', '#22d3ee'];

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

function parseHex(color) {
  const m = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(color);
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : null;
}

function gradientColor(colors, amount) {
  if (colors.length < 2) return colors[0] ?? '#ffffff';
  const position = clamp(amount) * (colors.length - 1);
  const index = Math.min(Math.floor(position), colors.length - 2);
  const mix = position - index;
  const from = parseHex(colors[index]);
  const to = parseHex(colors[index + 1]);
  if (!from || !to) return colors[Math.round(position)] ?? colors[0];
  return `rgb(${from.map((c, i) => Math.round(c + (to[i] - c) * mix)).join(', ')})`;
}

export default function AsciiEffect({
  imageSrc,
  alt = 'ASCII rendering',
  variant = 'image',
  chars = ' .:-=+*#%@',
  fontSize = 9,
  fontFamily = '"JetBrains Mono", ui-monospace, monospace',
  fontWeight = 400,
  lineHeight = 1,
  characterSpacing = 1,
  brightnessBoost = 2.2,
  contrast = 1.1,
  threshold = 0.06,
  posterize = 32,
  dither = 'floyd-steinberg',
  ditherStrength = 0.8,
  flowSpeed = 0.22,
  flowDirection = 0,
  flowStrength = 12,
  flowFrequency = 0.018,
  mouseRadius = 150,
  mouseStrength = 22,
  mouseWaveSpeed = 1.2,
  scale = 1.15,
  fit = 'cover',
  // Where the image sits when it does not fill the box: 0 = left/top,
  // 0.5 = centred, 1 = right/bottom.
  alignX = 0.5,
  alignY = 0.5,
  colors,
  colorMode = 'gradient',
  backgroundColor = '#07090d',
  invert = false,
  glitchIntensity = 0.65,
  glitchFrequency = 1.4,
  revealDuration = 1400,
  className = '',
  ...props
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, active: false });
  const palette = colors ?? (variant === 'flow' ? FLOW_COLORS : variant === 'glitch' ? GLITCH_COLORS : IMAGE_COLORS);
  const paletteKey = palette.join(',');

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || chars.length === 0) return;

    const context = canvas.getContext('2d');
    const sampleCanvas = document.createElement('canvas');
    const sampleContext = sampleCanvas.getContext('2d', { willReadFrequently: true });
    if (!context || !sampleContext) return;

    const image = new Image();
    let frame = 0;
    let width = 0;
    let height = 0;
    let startedAt = 0;
    let nextGlitchAt = 0;
    let glitchUntil = 0;
    let glitchBands = new Map();
    let loaded = false;
    let visible = true;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animated = !reduceMotion && variant !== 'image';

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (loaded) draw(performance.now());
    };

    const updateGlitch = (now, rows) => {
      if (variant !== 'glitch' || reduceMotion || glitchFrequency <= 0 || now < nextGlitchAt) return;
      glitchBands = new Map();
      const bandCount = Math.max(1, Math.round(clamp(glitchIntensity) * 4));
      for (let band = 0; band < bandCount; band++) {
        const start = Math.floor(Math.random() * rows);
        const size = 1 + Math.floor(Math.random() * 3);
        const offset = (Math.random() - 0.5) * fontSize * 12 * clamp(glitchIntensity);
        for (let row = start; row < Math.min(rows, start + size); row++) glitchBands.set(row, offset);
      }
      glitchUntil = now + 70 + 90 * clamp(glitchIntensity);
      nextGlitchAt = now + 1000 / glitchFrequency;
    };

    const draw = (now) => {
      if (!loaded || width === 0 || height === 0) return;

      pointer.current.x += (pointer.current.targetX - pointer.current.x) * 0.08;
      pointer.current.y += (pointer.current.targetY - pointer.current.y) * 0.08;

      const cellHeight = Math.max(4, fontSize * Math.max(0.5, lineHeight));
      context.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      const cellWidth = Math.max(2, context.measureText('M').width * Math.max(0.5, characterSpacing));
      const columns = Math.ceil(width / cellWidth) + 2;
      const rows = Math.ceil(height / cellHeight) + 2;
      const radians = (flowDirection * Math.PI) / 180;
      const directionX = Math.cos(radians);
      const directionY = Math.sin(radians);
      sampleCanvas.width = columns;
      sampleCanvas.height = rows;

      const imageScale =
        fit === 'stretch'
          ? 1
          : (fit === 'contain'
              ? Math.min(width / image.naturalWidth, height / image.naturalHeight)
              : Math.max(width / image.naturalWidth, height / image.naturalHeight)) * Math.max(0.1, scale);
      const drawWidth = fit === 'stretch' ? columns : (image.naturalWidth * imageScale) / cellWidth;
      const drawHeight = fit === 'stretch' ? rows : (image.naturalHeight * imageScale) / cellHeight;
      sampleContext.clearRect(0, 0, columns, rows);
      sampleContext.drawImage(image, (columns - drawWidth) * alignX, (rows - drawHeight) * alignY, drawWidth, drawHeight);

      const pixels = sampleContext.getImageData(0, 0, columns, rows).data;
      const steps = Math.max(2, Math.round(posterize));
      const field = new Float32Array(columns * rows);
      for (let i = 0; i < field.length; i++) {
        const p = i * 4;
        const alpha = pixels[p + 3] / 255;
        let lum = (pixels[p] * 0.2126 + pixels[p + 1] * 0.7152 + pixels[p + 2] * 0.0722) / 255;
        lum = clamp((lum - 0.5) * Math.max(0, contrast) + 0.5);
        lum = clamp(lum * brightnessBoost * alpha);
        field[i] = lum <= threshold ? 0 : (lum - threshold) / Math.max(0.001, 1 - threshold);
      }

      if (dither === 'floyd-steinberg') {
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < columns; col++) {
            const i = row * columns + col;
            const old = clamp(field[i]);
            const q = Math.round(old * (steps - 1)) / (steps - 1);
            const value = old + (q - old) * clamp(ditherStrength);
            const err = old - value;
            field[i] = value;
            if (col + 1 < columns) field[i + 1] += (err * 7) / 16;
            if (row + 1 < rows) {
              if (col > 0) field[i + columns - 1] += (err * 3) / 16;
              field[i + columns] += (err * 5) / 16;
              if (col + 1 < columns) field[i + columns + 1] += err / 16;
            }
          }
        }
      } else if (dither === 'bayer') {
        const m = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < columns; col++) {
            const i = row * columns + col;
            field[i] = clamp(field[i] + ((m[(row % 4) * 4 + (col % 4)] / 16 - 0.5) * clamp(ditherStrength)) / 4);
          }
        }
      } else {
        for (let i = 0; i < field.length; i++) field[i] = Math.round(clamp(field[i]) * (steps - 1)) / (steps - 1);
      }

      const reveal =
        variant === 'glitch' && !reduceMotion && revealDuration > 0 ? clamp((now - startedAt) / revealDuration) : 1;

      updateGlitch(now, rows);
      if (now > glitchUntil) glitchBands.clear();

      context.fillStyle = backgroundColor;
      context.fillRect(0, 0, width, height);
      context.textBaseline = 'top';

      for (let row = 0; row < rows; row++) {
        const rowOffset = glitchBands.get(row) ?? 0;
        for (let col = 0; col < columns; col++) {
          const dx = col / Math.max(1, columns - 1) - 0.5;
          const dy = row / Math.max(1, rows - 1) - 0.5;
          if (Math.hypot(dx, dy) > reveal * 0.72) continue;

          let srcCol = col;
          let srcRow = row;
          let mouseInfluence = 0;
          if (variant === 'flow' && !reduceMotion) {
            const x = col * cellWidth;
            const y = row * cellHeight;
            const phase = (x * directionX + y * directionY) * flowFrequency + now * flowSpeed * Math.PI * 0.002;
            const cross = (-x * directionY + y * directionX) * flowFrequency * 0.65;
            const drift = (Math.sin(phase) + Math.sin(phase * 0.61 + cross) * 0.45) * flowStrength;

            if (pointer.current.active && mouseRadius > 0) {
              const mx = x - pointer.current.x;
              const my = y - pointer.current.y;
              const dist = Math.hypot(mx, my);
              mouseInfluence = clamp(1 - dist / mouseRadius);
              if (dist > 0 && mouseInfluence > 0) {
                const ripple = Math.sin(dist * 0.055 - now * mouseWaveSpeed * Math.PI * 0.002);
                const disp = mouseInfluence ** 2 * mouseStrength * ripple;
                srcCol -= ((mx / dist) * disp) / cellWidth;
                srcRow -= ((my / dist) * disp) / cellHeight;
              }
            }
            srcCol -= (directionX * drift) / cellWidth;
            srcRow -= (directionY * drift) / cellHeight;
          }

          const sc = Math.round(clamp(srcCol, 0, columns - 1));
          const sr = Math.round(clamp(srcRow, 0, rows - 1));
          const si = sr * columns + sc;
          const p = si * 4;
          let lum = clamp(field[si] + mouseInfluence * 0.08);
          if (invert) lum = 1 - lum;

          const ch = chars[Math.min(chars.length - 1, Math.floor(lum * (chars.length - 1)))];
          if (!ch?.trim()) continue;

          context.fillStyle =
            colorMode === 'source' ? `rgb(${pixels[p]}, ${pixels[p + 1]}, ${pixels[p + 2]})` : gradientColor(palette, lum);
          context.fillText(ch, col * cellWidth - cellWidth + rowOffset, row * cellHeight - cellHeight);
        }
      }
    };

    const animate = (now) => {
      draw(now);
      frame = animated && visible ? requestAnimationFrame(animate) : 0;
    };

    const start = () => {
      if (loaded) return;
      loaded = true;
      startedAt = performance.now();
      resize();
      if (animated) frame = requestAnimationFrame(animate);
    };
    image.onload = start;
    image.src = imageSrc;
    if (image.complete) start();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && animated && loaded && !frame) frame = requestAnimationFrame(animate);
    });
    io.observe(container);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      image.onload = null;
    };
    // palette is tracked through paletteKey so a new array literal per render
    // does not restart the loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alignX, alignY, backgroundColor, brightnessBoost, characterSpacing, chars, colorMode, paletteKey, contrast, dither, ditherStrength, fit, flowDirection, flowFrequency, flowSpeed, flowStrength, fontFamily, fontSize, fontWeight, glitchFrequency, glitchIntensity, imageSrc, invert, lineHeight, mouseRadius, mouseStrength, mouseWaveSpeed, posterize, revealDuration, scale, threshold, variant]);

  const track = (e) => {
    if (variant !== 'flow') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (!pointer.current.active) {
      pointer.current.x = x;
      pointer.current.y = y;
    }
    pointer.current.active = true;
    pointer.current.targetX = x;
    pointer.current.targetY = y;
  };

  return (
    <div
      ref={containerRef}
      className={`ascii ${className}`}
      onPointerMove={track}
      onPointerLeave={() => (pointer.current.active = false)}
      {...props}
    >
      <canvas ref={canvasRef} role="img" aria-label={alt} />
    </div>
  );
}
