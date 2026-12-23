import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { coverTexture, hash, luminance, paperTexture, seeded } from './bookTextures.js';

/* A shelf of cloth-bound books in 3D. Drag to travel along it,
   click a book to pull it into focus (drag to turn it), click it again to
   open it.

   Ported from @componentry/newsletter-bookshelf (R3F). Changes: plain JSX and
   CSS, site typography on the covers, a shared page-edge texture, and no
   wheel handling at all: scrolling always scrolls the page, and the shelf
   moves only by dragging (or the arrow keys when it has focus). */

const PALETTE = ['#0b1e4b', '#16277a', '#25252a', '#3a3a40', '#efe8d4', '#faf7ee'];
const ENTER = 520;
const EXIT = 400;

function deriveLayout(items) {
  let cursor = 0;
  return items.map((item) => {
    const r = seeded(hash(item.id));
    const fallback = PALETTE[Math.floor(r() * PALETTE.length)];
    const width = 0.34 + r() * 0.3;
    const bookHeight = 3.65 + (r() * 2 - 1) * 0.22;
    const color = item.color ?? fallback;
    const foil = item.foil ?? (luminance(color) < 0.5 ? '#f2ead8' : '#1b2a6b');
    if (r() < 0.14) cursor += 0.2;
    const x = cursor + width / 2;
    cursor += width + 0.065;
    return { ...item, x, width, bookHeight, depth: bookHeight * 0.67, motif: Math.floor(r() * 8), color, foil };
  });
}

const damp = (cur, target, speed, delta) => THREE.MathUtils.lerp(cur, target, 1 - Math.exp(-speed * delta));

function bez(t, p1, p2) {
  const i = 1 - t;
  return 3 * i * i * t * p1 + 3 * i * t * t * p2 + t * t * t;
}
function easeSmoothOut(progress) {
  let t = progress;
  for (let k = 0; k < 5; k += 1) {
    const x = bez(t, 0.22, 0.36);
    const i = 1 - t;
    const slope = 3 * i * i * 0.22 + 6 * i * t * (0.36 - 0.22) + 3 * t * t * (1 - 0.36);
    if (Math.abs(slope) < 0.0001) break;
    t = THREE.MathUtils.clamp(t - (x - progress) / slope, 0, 1);
  }
  return bez(t, 1, 1);
}
const easeInOutCubic = (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2);

function Book({ book, index, hovered, selected, reducedMotion, cameraX, orbit, brand, onHover, onSelect }) {
  const group = useRef(null);
  const focusFlight = useRef(null);
  const exitFlight = useRef(null);
  const selectedAt = useRef(0);
  const wasSelected = useRef(false);
  const textures = useMemo(
    () => ({ cover: coverTexture(book, brand, 'cover'), spine: coverTexture(book, brand, 'spine'), paper: paperTexture() }),
    [book, brand]
  );
  const geometry = useMemo(
    () => new RoundedBoxGeometry(book.width, book.bookHeight, book.depth, 2, Math.min(book.width, 0.09)),
    [book.bookHeight, book.depth, book.width]
  );

  useEffect(
    () => () => {
      textures.cover.dispose();
      textures.spine.dispose();
      geometry.dispose();
    },
    [geometry, textures]
  );

  useEffect(() => {
    const node = group.current;
    const snap = () => ({ startedAt: performance.now(), position: node.position.clone(), rotation: node.rotation.clone(), scale: node.scale.x });
    if (selected && node) {
      selectedAt.current = performance.now();
      focusFlight.current = snap();
      exitFlight.current = null;
    } else if (wasSelected.current && node) {
      exitFlight.current = snap();
      focusFlight.current = null;
    } else {
      focusFlight.current = null;
    }
    wasSelected.current = selected;
  }, [selected]);

  useFrame((_, delta) => {
    const node = group.current;
    if (!node) return;
    const L = THREE.MathUtils.lerp;
    const motion = reducedMotion ? 1000 : selected ? 7 : 11;
    const since = (performance.now() - selectedAt.current) / 1000;
    const autoYaw = selected && !reducedMotion ? Math.sin(since * 0.85) * 0.3 : 0;
    const autoPitch = selected && !reducedMotion ? Math.sin(since * 0.55) * 0.04 : 0;
    const tx = selected ? cameraX.current : book.x;
    const ty = selected ? 2.06 : book.bookHeight / 2 + (hovered ? 0.25 : 0);
    const tz = selected ? 1.8 : hovered ? 0.22 : 0;
    const ts = selected ? 0.96 : 1;
    const rY = selected ? -Math.PI / 2 + orbit.current.yaw + autoYaw : 0;
    const rX = selected ? orbit.current.pitch + autoPitch : 0;

    const flight = selected ? focusFlight.current : null;
    if (flight) {
      const p = reducedMotion ? 1 : Math.min(1, (performance.now() - flight.startedAt) / ENTER);
      const depth = easeSmoothOut(p);
      const travel = easeSmoothOut(THREE.MathUtils.clamp((p - 0.06) / 0.94, 0, 1));
      const turn = easeInOutCubic(p);
      node.position.set(
        L(flight.position.x, tx, travel),
        L(flight.position.y, ty, travel),
        L(flight.position.z, tz, depth) + Math.sin(Math.PI * p) * 0.12
      );
      node.rotation.x = L(flight.rotation.x, rX, turn);
      node.rotation.y = L(flight.rotation.y, rY, turn);
      node.rotation.z = L(flight.rotation.z, 0, turn);
      node.scale.setScalar(L(flight.scale, ts, turn));
      if (p >= 1) focusFlight.current = null;
    } else if (!selected && exitFlight.current) {
      const exit = exitFlight.current;
      const p = reducedMotion ? 1 : Math.min(1, (performance.now() - exit.startedAt) / EXIT);
      const align = easeSmoothOut(p);
      const slot = easeSmoothOut(THREE.MathUtils.clamp((p - 0.3) / 0.7, 0, 1));
      node.position.set(L(exit.position.x, book.x, align), L(exit.position.y, book.bookHeight / 2, align), L(exit.position.z, 0, slot));
      node.rotation.x = L(exit.rotation.x, 0, align);
      node.rotation.y = L(exit.rotation.y, 0, align);
      node.rotation.z = L(exit.rotation.z, 0, align);
      node.scale.setScalar(L(exit.scale, 1, align));
      if (p >= 1) exitFlight.current = null;
    } else {
      node.position.x = damp(node.position.x, tx, motion, delta);
      node.position.y = damp(node.position.y, ty, motion, delta);
      node.position.z = damp(node.position.z, tz, motion, delta);
      node.rotation.y = damp(node.rotation.y, rY, motion, delta);
      node.rotation.x = damp(node.rotation.x, rX, motion, delta);
      node.scale.setScalar(damp(node.scale.x, ts, motion, delta));
    }
  });

  const common = { depthTest: !selected, depthWrite: !selected };
  return (
    <group
      ref={group}
      position={[book.x, book.bookHeight / 2, 0]}
      onPointerEnter={(e) => {
        e.stopPropagation();
        onHover(index);
        document.body.style.cursor = 'pointer';
      }}
      onPointerLeave={() => {
        onHover(null);
        document.body.style.cursor = '';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(index);
      }}
    >
      <mesh geometry={geometry} renderOrder={selected ? 20 : 0}>
        <meshStandardMaterial attach="material-0" map={textures.cover} roughness={0.8} metalness={0.015} bumpMap={textures.cover} bumpScale={0.007} {...common} />
        <meshStandardMaterial attach="material-1" color={book.color} roughness={0.84} bumpMap={textures.cover} bumpScale={0.006} {...common} />
        <meshStandardMaterial attach="material-2" map={textures.paper} color="#f1eadc" roughness={0.93} {...common} />
        <meshStandardMaterial attach="material-3" map={textures.paper} color="#ece3d3" roughness={0.96} {...common} />
        <meshStandardMaterial attach="material-4" map={textures.spine} roughness={0.8} metalness={0.015} bumpMap={textures.spine} bumpScale={0.007} {...common} />
        <meshStandardMaterial attach="material-5" map={textures.paper} color="#f3eadc" roughness={0.94} {...common} />
      </mesh>
    </group>
  );
}

function CameraRig({ target }) {
  const { camera } = useThree();
  useFrame((_, delta) => {
    camera.position.x = damp(camera.position.x, target.current, 8, delta);
    camera.lookAt(camera.position.x, 1.88, 0);
  });
  return null;
}

/* Calls onReady once the first frames with every cover have been drawn,
   so the loader can hand over to a finished shelf, not a half-built one. */
function ReadySignal({ onReady }) {
  const frames = useRef(0);
  useFrame(() => {
    if (frames.current > 2) return;
    frames.current += 1;
    if (frames.current === 2) onReady?.();
  });
  return null;
}

function nearestBook(books, x) {
  let nearest = 0;
  let distance = Infinity;
  books.forEach((b, i) => {
    const d = Math.abs(b.x - x);
    if (d < distance) {
      nearest = i;
      distance = d;
    }
  });
  return nearest;
}

export default function Bookshelf({ items, height = 620, brand = 'FinTech Society', onSelect, onOpen, onClose, onReady }) {
  const books = useMemo(() => deriveLayout(items), [items]);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [stageWidth, setStageWidth] = useState(1000);
  const stageRef = useRef(null);
  const tooltipRef = useRef(null);
  const cameraX = useRef(0);
  const orbit = useRef({ yaw: 0, pitch: 0 });
  const gesture = useRef(null);
  const switchTimer = useRef(null);
  const pendingSelection = useRef(null);
  const suppressClick = useRef(false);

  const getBounds = useCallback(() => {
    const last = books.at(-1)?.x ?? 0;
    const aspect = stageWidth / Math.max(420, height);
    const visibleSpan = 2 * 10 * Math.tan((35 * Math.PI) / 360) * aspect;
    const inset = visibleSpan * 0.31;
    const min = Math.min(last / 2, (books[0]?.x ?? 0) + inset);
    const max = Math.max(last / 2, last - inset);
    return max <= min ? { min: last / 2, max: last / 2, visibleSpan } : { min, max, visibleSpan };
  }, [books, height, stageWidth]);

  const moveCamera = useCallback(
    (next) => {
      const b = getBounds();
      cameraX.current = THREE.MathUtils.clamp(next, b.min, b.max);
      setCurrentIndex(nearestBook(books, cameraX.current));
      // The pointer does not move when the camera travels, so R3F never fires
      // pointer-leave for the book that scrolled out from under it.
      setHoveredIndex(null);
    },
    [books, getBounds]
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    const ro = new ResizeObserver(([entry]) => entry && setStageWidth(entry.contentRect.width));
    ro.observe(stageRef.current);
    return () => {
      ro.disconnect();
      mq.removeEventListener('change', update);
    };
  }, []);

  // Start at the left end when the books change. A resize (e.g. the scrollbar
  // vanishing while the PDF reader locks page scroll) only re-clamps, so the
  // shelf stays where the reader left it.
  const shownBooks = useRef(null);
  const lastMin = useRef(null);
  useEffect(() => {
    const b = getBounds();
    // Still parked at the old left end (nobody has moved it yet) counts as
    // fresh too, so the first real measurement lands exactly on the new end.
    const fresh = shownBooks.current !== books || cameraX.current === lastMin.current;
    shownBooks.current = books;
    lastMin.current = b.min;
    cameraX.current = fresh ? b.min : THREE.MathUtils.clamp(cameraX.current, b.min, b.max);
    setCurrentIndex(nearestBook(books, cameraX.current));
  }, [books, getBounds]);

  useEffect(
    () => () => {
      if (switchTimer.current !== null) clearTimeout(switchTimer.current);
      document.body.style.cursor = '';
    },
    []
  );

  const presentBook = useCallback(
    (index) => {
      moveCamera(books[index].x);
      orbit.current = { yaw: 0, pitch: 0 };
      setHoveredIndex(null);
      setSelectedIndex(index);
      onSelect?.(books[index], index);
    },
    [books, moveCamera, onSelect]
  );

  const openBook = useCallback((index) => books[index] && onOpen?.(books[index], index), [books, onOpen]);

  const selectBook = useCallback(
    (index) => {
      if (suppressClick.current) return;
      if (selectedIndex === index) {
        openBook(index);
        return;
      }
      if (selectedIndex !== null) {
        pendingSelection.current = index;
        moveCamera(books[index].x);
        setHoveredIndex(null);
        setSelectedIndex(null);
        orbit.current = { yaw: 0, pitch: 0 };
        if (switchTimer.current !== null) clearTimeout(switchTimer.current);
        switchTimer.current = setTimeout(() => {
          const next = pendingSelection.current;
          pendingSelection.current = null;
          switchTimer.current = null;
          if (next !== null) presentBook(next);
        }, reducedMotion ? 0 : EXIT);
        return;
      }
      if (switchTimer.current !== null) {
        pendingSelection.current = index;
        return;
      }
      presentBook(index);
    },
    [books, moveCamera, openBook, presentBook, reducedMotion, selectedIndex]
  );

  const close = useCallback(() => {
    setSelectedIndex(null);
    orbit.current = { yaw: 0, pitch: 0 };
    onClose?.();
    stageRef.current?.focus({ preventScroll: true });
  }, [onClose]);

  const switchFocused = (dir) => {
    if (selectedIndex === null) return;
    const next = THREE.MathUtils.clamp(selectedIndex + dir, 0, books.length - 1);
    if (next !== selectedIndex) selectBook(next);
  };

  const pointerDown = (e) => {
    if (e.target.closest('button, a')) return;
    gesture.current = { mode: 'pending', x: e.clientX, y: e.clientY, startX: e.clientX };
  };

  const pointerMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (tooltipRef.current && rect) {
      tooltipRef.current.style.left = `${e.clientX - rect.left}px`;
      tooltipRef.current.style.top = `${e.clientY - rect.top}px`;
    }
    const g = gesture.current;
    if (!g) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    if (g.mode === 'pending' && Math.hypot(e.clientX - g.startX, dy) > 7) {
      g.mode = selectedIndex === null ? 'drag' : 'orbit';
      suppressClick.current = true;
      stageRef.current?.setPointerCapture(e.pointerId);
      setHoveredIndex(null);
    }
    if (g.mode === 'drag') moveCamera(cameraX.current - dx * 0.0085);
    else if (g.mode === 'orbit') {
      orbit.current.yaw = THREE.MathUtils.clamp(orbit.current.yaw + dx * 0.006, -0.62, 0.62);
      orbit.current.pitch = THREE.MathUtils.clamp(orbit.current.pitch + dy * 0.004, -0.28, 0.28);
    }
    g.x = e.clientX;
    g.y = e.clientY;
  };

  const pointerUp = (e) => {
    if (stageRef.current?.hasPointerCapture(e.pointerId)) stageRef.current.releasePointerCapture(e.pointerId);
    gesture.current = null;
    requestAnimationFrame(() => (suppressClick.current = false));
  };

  const selectedBook = selectedIndex === null ? null : books[selectedIndex];
  const hovered = hoveredIndex === null ? null : books[hoveredIndex];
  const bounds = getBounds();

  return (
    <div className="shelf3d" style={{ height }}>
      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        className="shelf3d-stage"
        aria-label={
          selectedBook
            ? `${selectedBook.title} focused. Drag to turn it, or press Enter to open it.`
            : `Bookshelf with ${books.length} titles. Use the arrow keys to browse.`
        }
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
        onPointerLeave={() => {
          gesture.current = null;
          setHoveredIndex(null);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && selectedIndex !== null) {
            e.preventDefault();
            close();
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            if (selectedIndex !== null) switchFocused(1);
            else moveCamera(cameraX.current + bounds.visibleSpan * 0.23);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            if (selectedIndex !== null) switchFocused(-1);
            else moveCamera(cameraX.current - bounds.visibleSpan * 0.23);
          } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (selectedIndex === null) selectBook(currentIndex);
            else openBook(selectedIndex);
          }
        }}
      >
        <Canvas
          camera={{ fov: 35, near: 0.1, far: 60, position: [cameraX.current, 2.65, 10] }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onPointerMissed={() => selectedIndex !== null && close()}
        >
          <CameraRig target={cameraX} />
          <ReadySignal onReady={onReady} />
          <ambientLight intensity={1.5} />
          <hemisphereLight args={['#ffffff', '#d7dce8', 1.2]} />
          <directionalLight position={[5, 8, 7]} intensity={2.2} />
          {books.map((book, i) => (
            <Book
              key={book.id}
              book={book}
              index={i}
              hovered={hoveredIndex === i && selectedIndex === null}
              selected={selectedIndex === i}
              reducedMotion={reducedMotion}
              cameraX={cameraX}
              orbit={orbit}
              brand={brand}
              onHover={setHoveredIndex}
              onSelect={selectBook}
            />
          ))}
        </Canvas>

        <div ref={tooltipRef} aria-hidden="true" className={`shelf3d-tip${hovered && selectedIndex === null ? ' on' : ''}`}>
          {hovered?.title}
          <span>{hovered?.date}</span>
        </div>
      </div>
    </div>
  );
}
