/* Real photographed desk objects scattered around the hero.
   Each is cropped from a white-background photo and composited with
   mix-blend-mode: multiply, so the paper-white surround drops out and the
   object keeps its own shadow. */

const HERO = [
  { cls: 'p-glasses', src: 'images/obj-glasses.webp' },
  { cls: 'p-ethcoin', src: 'images/obj-ethcoin.webp' },
  { cls: 'p-cup',     src: 'images/obj-cup.webp' },
  { cls: 'p-macbook', src: 'images/obj-macbook.webp' },
  { cls: 'p-coins',   src: 'images/obj-coins.webp' },
];

const PAGE = [
  { cls: 'p-pg-clip',  src: 'images/obj-glasses.webp' },
  { cls: 'p-pg-coins', src: 'images/obj-coins.webp' },
];

export default function Props({ variant = 'hero' }) {
  const items = variant === 'page' ? PAGE : HERO;
  return (
    <div className="props" aria-hidden="true">
      {items.map((p) => (
        <span className={`prop ${p.cls}`} key={p.cls}>
          {/* eager: these sit above the fold, so lazy loading only delays them */}
          <img src={p.src} alt="" decoding="async" />
        </span>
      ))}
    </div>
  );
}
