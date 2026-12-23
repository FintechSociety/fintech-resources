import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/hooks.js';

/* A printed halftone screen behind a section, drawn in one WebGL pass.
   Dot sizes follow a slowly flowing ink field, so the texture moves on its
   own. The cursor swells, lights and parts the dots it passes over and
   leaves a fading wake behind it; a click sends a shockwave through the
   screen. When the pointer is elsewhere a soft light wanders by itself.

   Listens on the parent element, so the section's content stays clickable
   and the canvas takes no pointer events. */

const TRAIL = 24; // wake samples
const RINGS = 4;

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uSize;      // css px
uniform float uDpr;
uniform float uTime;
uniform float uCell;
uniform vec3 uTrail[${TRAIL}]; // x, y (css px), strength
uniform vec4 uRings[${RINGS}]; // x, y, age (s), alive
uniform vec4 uCalm;      // ellipse kept quieter behind the copy: cx, cy, rx, ry

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; }
  return v;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 c = (floor(p / uCell) + 0.5) * uCell;

  // Flowing ink: domain-warped noise sampled at the dot centre.
  float t = uTime;
  vec2 q = c * 0.0032;
  vec2 w = vec2(fbm(q + vec2(t * 0.06, 0.0)), fbm(q + vec2(5.2, t * 0.05)));
  float ink = fbm(q * 1.4 + w * 1.8 - vec2(t * 0.03, -t * 0.02));
  ink = smoothstep(0.32, 0.78, ink);

  // Cursor wake and its push.
  float heat = 0.0;
  vec2 push = vec2(0.0);
  for (int i = 0; i < ${TRAIL}; i++) {
    vec3 s = uTrail[i];
    vec2 d = c - s.xy;
    float k = s.z * exp(-dot(d, d) / 9000.0);
    heat += k;
    push += normalize(d + 0.001) * k;
  }
  heat = 1.0 - exp(-heat * 0.55);

  // Shockwaves.
  float ring = 0.0;
  for (int i = 0; i < ${RINGS}; i++) {
    vec4 r = uRings[i];
    if (r.w < 0.5) continue;
    float R = r.z * 760.0;
    float e = (length(c - r.xy) - R) / 46.0;
    ring += exp(-e * e) * max(0.0, 1.0 - r.z / 1.7);
  }
  ring = min(ring, 1.0);

  // Quieter under the headline so the copy stays readable, even when lit.
  vec2 e = (c - uCalm.xy) / uCalm.zw;
  float calm = mix(0.4, 1.0, smoothstep(0.55, 1.15, length(e)));

  float lit = clamp(heat + ring, 0.0, 1.0) * mix(0.45, 1.0, calm);

  float r0 = mix(0.55, uCell * 0.36, ink) * calm;
  float rad = min(r0 + lit * uCell * 0.3, uCell * 0.5);
  vec2 local = p - c - push * 2.6;
  float dist = length(local);
  float spot = smoothstep(rad + 0.7, rad - 0.7, dist);

  vec3 paper = vec3(0.86, 0.89, 0.84);
  vec3 mint = vec3(0.77, 0.97, 0.88);
  vec3 col = mix(paper * 0.62, mint, lit);
  float a = spot * mix(0.5 * calm + 0.12, 1.0, lit);
  gl_FragColor = vec4(col * a, a);
}
`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(s));
    return null;
  }
  return s;
}

export default function HalftoneField({ cell = 12 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true });
    if (!gl) return;
    const reduced = prefersReducedMotion();

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n) => gl.getUniformLocation(prog, n);
    const uSize = u('uSize');
    const uDpr = u('uDpr');
    const uTime = u('uTime');
    const uCell = u('uCell');
    const uTrail = u('uTrail');
    const uRings = u('uRings');
    const uCalm = u('uCalm');

    let W = 0;
    let H = 0;
    let dpr = 1;
    const resize = () => {
      const r = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (reduced) frame(0);
    };

    // Pointer state, smoothed; trail samples decay every frame.
    const lens = { x: 0, y: 0, tx: 0, ty: 0, power: 0.55, tp: 0.55 };
    let hovering = false;
    const trail = new Float32Array(TRAIL * 3);
    let head = 0;
    let tick = 0;
    const rings = [];

    const local = (e) => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const onMove = (e) => {
      [lens.tx, lens.ty] = local(e);
      if (!hovering) {
        hovering = true;
        lens.tp = 1;
      }
    };
    const onLeave = () => {
      hovering = false;
      lens.tp = 0.55;
    };
    const onDown = (e) => {
      if (e.target.closest('a, button')) return;
      const [x, y] = local(e);
      rings.push({ x, y, t0: performance.now() / 1000 });
      if (rings.length > RINGS) rings.shift();
    };

    const ringData = new Float32Array(RINGS * 4);
    function frame(t) {
      if (!hovering) {
        lens.tx = W * (0.5 + 0.38 * Math.sin(t * 0.23));
        lens.ty = H * (0.5 + 0.3 * Math.sin(t * 0.31 + 1.3));
      }
      const k = reduced ? 1 : 0.18;
      lens.x += (lens.tx - lens.x) * k;
      lens.y += (lens.ty - lens.y) * k;
      lens.power += (lens.tp - lens.power) * 0.05;

      for (let i = 0; i < TRAIL; i++) trail[i * 3 + 2] *= 0.93;
      if (tick++ % 2 === 0) {
        trail[head * 3] = lens.x;
        trail[head * 3 + 1] = lens.y;
        trail[head * 3 + 2] = 0.6 * lens.power;
        head = (head + 1) % TRAIL;
      }

      ringData.fill(0);
      while (rings.length && t - rings[0].t0 > 1.7) rings.shift();
      rings.forEach((r, i) => ringData.set([r.x, r.y, t - r.t0, 1], i * 4));

      gl.uniform2f(uSize, W, H);
      gl.uniform1f(uDpr, dpr);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uCell, cell);
      gl.uniform3fv(uTrail, trail);
      gl.uniform4fv(uRings, ringData);
      gl.uniform4f(uCalm, W / 2, H / 2, Math.min(W * 0.36, 520), Math.min(H * 0.34, 200));
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    let raf = 0;
    let running = false;
    const loop = (now) => {
      frame(now / 1000);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduced) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();
    lens.x = lens.tx = W * 0.5;
    lens.y = lens.ty = H * 0.5;
    if (reduced) frame(0);

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: '100px' });
    io.observe(host);

    if (!reduced) {
      host.addEventListener('pointermove', onMove);
      host.addEventListener('pointerleave', onLeave);
      host.addEventListener('pointerdown', onDown);
    }

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('pointerdown', onDown);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, [cell]);

  return <canvas ref={ref} className="halftone" aria-hidden="true" />;
}
