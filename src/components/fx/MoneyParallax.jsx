import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import M from './dollarModel.js';

/* Scroll-driven hero: six real one-dollar notes drift and tumble with the
   pointer, then burn away as you scroll, revealing a chalkboard of formulas.

   Adapted from the standalone "Money parallax" page. The scene now lives in a
   sticky stage inside a tall section instead of owning the window, progress
   is measured against that section, and rendering stops whenever the section
   is off screen. The section exposes its progress as the CSS variable --p
   (0 to 1) so overlay copy can fade with plain CSS.

   This component is only the canvases. The page renders the .money section,
   its .money-stage and the copy itself, so the text is there from the first
   paint and never changes when this chunk arrives. The canvases stay
   transparent until the note texture and the chalk font are in and a full
   frame has been drawn, then fade in over the stage's matching gradient.

   The last screen of the section is the handover: the burn is finished, the
   stage stays pinned, and the next section slides up over it as a sheet.
   --cover (0 to 1) tracks that phase so the stage can sink back beneath it.

   Note model: "#12 One Dollar 3December2019" by Canary Games, CC BY 4.0. */

const TEX_URL = 'images/dollar-note.jpg';

/* The burn is driven by position on the note itself (the model spans
   x -2..2, y -0.79..0.79), so the CPU can work out exactly where the flame
   front is and throw sparks from there. */
const NOTE_W = 4;
const NOTE_H = 1.588;
const ASPECT = NOTE_W / NOTE_H;
// Longest distance across the note in burn space, used to normalise.
const SPAN = Math.hypot(ASPECT, 1);

const VS = `varying vec2 vUv;varying vec2 vP;varying vec3 vNor;varying vec3 vV;
void main(){vUv=uv;vP=vec2((position.x+2.)/4.,(position.y+.794)/1.588);vNor=normalize(normalMatrix*normal);
vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`;

/* Layers from the burnt edge inward: a thin white-hot line, an orange to
   deep red glow, a band of black char with flickering embers, then brown
   scorching that fades into untouched paper, which itself warms slightly as
   the flame approaches. The front is a noisy circle grown from uOrigin. */
const FS = `uniform sampler2D map;uniform float uBurn;uniform float uSeed;uniform float uDark;uniform float uTime;uniform vec2 uOrigin;
varying vec2 vUv;varying vec2 vP;varying vec3 vNor;varying vec3 vV;
const float ASPECT=${ASPECT.toFixed(4)};const float SPAN=${SPAN.toFixed(4)};
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
void main(){
  vec2 p=vec2(vP.x*ASPECT,vP.y);
  vec2 o=vec2(uOrigin.x*ASPECT,uOrigin.y);
  vec2 w=vec2(fbm(p*2.2+uSeed),fbm(p*2.2+uSeed+9.7));
  float field=length(p-o)/SPAN+(fbm(p*3.1+w*1.3+uSeed)-.5)*.32+(vn(p*18.+uSeed)-.5)*.025;
  float t=uBurn*1.12;
  float grow=smoothstep(0.,.08,t);
  float edge=field-t+(vn(p*9.+uTime*1.7)-.5)*.012*grow;
  if(uBurn>0.&&edge<0.)discard;

  vec3 nor=normalize(vNor);vec3 L=normalize(vec3(-.4,.6,.7));
  float lit=.45+.55*max(dot(nor,L),0.);
  float sp=pow(max(dot(nor,normalize(L+normalize(vV))),0.),28.)*.16;
  vec3 c=texture2D(map,vUv).rgb*vec3(.8,.92,.82)*lit*uDark+sp;

  if(uBurn>0.){
    float b1=.016*grow,b2=.065*grow,b3=.15*grow,b4=.30*grow;
    float flick=.75+.5*vn(p*14.-vec2(0.,uTime*2.3));
    if(edge<b1){
      c=vec3(1.,.93,.72)*2.2*flick;
    }else if(edge<b2){
      float k=(edge-b1)/(b2-b1);
      c=mix(vec3(1.,.5,.1)*1.8*flick,vec3(.38,.05,.01),k);
    }else if(edge<b3){
      float k=(edge-b2)/(b3-b2);
      vec3 ch=mix(vec3(.035,.02,.015),vec3(.09,.05,.03),k);
      float spark=smoothstep(.78,.92,vn(p*46.+uSeed+uTime*.6))*(1.-k);
      c=ch+vec3(1.,.42,.08)*spark*1.4*flick;
    }else if(edge<b4){
      float k=(edge-b3)/(b4-b3);
      c=mix(c*vec3(.38,.24,.13),c,k*k);
    }
    float heat=1.-smoothstep(0.,.45*grow+.001,edge);
    c+=vec3(.35,.12,.02)*heat*heat*.35;
  }
  gl_FragColor=vec4(c,1.);
}`;

/* x,y centre (viewport fractions), w width fraction, z depth, r roll,
   tx/ty tumble, sp spin, s0/s1 scroll window in which it burns, m burn depth,
   and optionally a fixed drift vx/vy (otherwise random per load) */
// Laid out to keep the left-hand text column mostly clear: the big notes sit
// right of centre, the left ones are small, far back and near the edges.
const NOTES = [
  [0.1, 0.1, 0.34, 0.6, 0.35, 0.6, -0.5, 0.5, 0.3, 0.72, 1.12],
  [0.86, 0.8, 0.44, 0.65, -0.3, -0.5, 0.6, -0.6, 0.34, 0.78, 1.12],
  [0.06, 0.95, 0.4, 0.75, -0.45, 0.4, 0.5, 0.5, 0.28, 0.76, 1.12],
  [0.92, 0.2, 0.46, 0.9, 0.5, -0.6, -0.4, -0.8, 0.26, 0.72, 1.12],
  [0.38, 0.54, 0.6, 1.2, -0.17, 0.3, 0.4, 0.8, 0.24, 0.8, 0.9],
  [0.62, 0.1, 0.3, 1.35, -0.4, -0.5, 0.3, 1.1, 0.38, 0.86, 0.8],
  // Rises from the bottom edge into the empty lower-right space mid-scroll,
  // and lights late so it is still burning there.
  [0.68, 1.02, 0.36, 0.8, 0.22, 0.5, -0.4, -0.7, 0.42, 0.9, 1.12, 0.04, -0.42],
];

// Where each note catches fire, as (u, v) on the note: always on or near an
// edge, the way paper actually lights.
const ORIGINS = [
  [0.0, 0.25],
  [1.0, 0.8],
  [0.2, 1.0],
  [0.85, 0.0],
  [0.0, 0.7],
  [0.7, 1.0],
  [0.5, 0.0],
];

// Show the scene by now even if the texture or font is still on its way.
const MAX_WAIT_MS = 6000;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function bin(s) {
  const b = atob(s);
  const u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return u.buffer;
}

export default function MoneyParallax() {
  const rootRef = useRef(null);
  const bgRef = useRef(null);
  const glRef = useRef(null);
  const emberRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = root.closest('.money-stage');
    const section = root.closest('.money');
    const bgc = bgRef.current;
    const ec = emberRef.current;
    const ctx = bgc.getContext('2d');
    const ex = ec.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 2;
    let H = 2;
    let DPR = 1;
    let bg = null;
    let mx = 0;
    let my = 0;
    let cur = 0;
    let tgt = 0;
    let mxs = 0;
    let mys = 0;
    let raf = 0;
    let visible = true;
    const R = Math.random;
    const TAN = Math.tan((20 * Math.PI) / 180);

    const geo = new THREE.BufferGeometry();
    const attr = (name, s, k) => geo.setAttribute(name, new THREE.BufferAttribute(new Float32Array(bin(s)), k));
    attr('position', M.p, 3);
    attr('normal', M.n, 3);
    attr('uv', M.u, 2);
    geo.setIndex(new THREE.BufferAttribute(new Uint16Array(bin(M.i)), 1));

    let ready = false;
    let shown = false;
    let texDone;
    const texLoaded = new Promise((resolve) => { texDone = resolve; });
    const tex = new THREE.TextureLoader().load(TEX_URL, texDone, undefined, texDone);
    tex.flipY = false;
    tex.anisotropy = 8;

    let rend;
    try {
      rend = new THREE.WebGLRenderer({ canvas: glRef.current, alpha: true, antialias: true });
    } catch {
      // No WebGL: the chalkboard and embers still draw, the notes do not.
      rend = null;
    }
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    cam.position.z = 10;
    rend?.setClearColor(0, 0);

    const materials = [];
    const notes = NOTES.map(([x, y, w, z, r, tx, ty, sp, s0, s1, m, dvx, dvy], i) => {
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          map: { value: tex },
          uBurn: { value: 0 },
          uSeed: { value: i * 7.3 },
          uDark: { value: 1 },
          uTime: { value: 0 },
          uOrigin: { value: new THREE.Vector2(...ORIGINS[i]) },
        },
        vertexShader: VS,
        fragmentShader: FS,
        side: THREE.FrontSide,
      });
      materials.push(mat);
      const o = new THREE.Mesh(geo, mat);
      scene.add(o);
      return { x, y, w, z, r, tx, ty, sp, s0, s1, m, o, origin: ORIGINS[i], burn: 0, vx: dvx ?? (R() - 0.5) * 0.35, vy: dvy ?? -0.2 - R() * 0.25 };
    });

    function drawBg() {
      bg = document.createElement('canvas');
      bg.width = W;
      bg.height = H;
      const g = bg.getContext('2d');
      const rg = g.createRadialGradient(W * 0.5, H * 0.4, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
      rg.addColorStop(0, '#1c3228');
      rg.addColorStop(0.6, '#0e1c16');
      rg.addColorStop(1, '#040806');
      g.fillStyle = rg;
      g.fillRect(0, 0, W, H);
      g.strokeStyle = 'rgba(190,235,215,.17)';
      g.fillStyle = 'rgba(190,235,215,.17)';
      g.lineWidth = 2 * DPR;
      g.lineCap = 'round';
      const u = Math.min(W, H * 1.8) / 1000;
      const T = (s, x, y, a, sz) => {
        g.save();
        g.translate(x * W, y * H);
        g.rotate(a);
        g.font = `${sz * u}px Caveat, cursive`;
        g.fillText(s, 0, 0);
        g.restore();
      };
      T('A = P(1 + r/n)^(nt)', 0.06, 0.2, -0.04, 46);
      T('ROI = (gain − cost) / cost', 0.52, 0.12, 0.03, 40);
      T('FV = PV · e^(rt)', 0.62, 0.5, -0.05, 44);
      T('72 ÷ r = years to double', 0.08, 0.46, 0.04, 36);
      T('NPV = Σ  CFt / (1 + r)^t', 0.58, 0.88, -0.03, 38);
      T('₹  $  %  Δ  π', 0.1, 0.9, 0.02, 50);
      g.beginPath();
      g.arc(W * 0.8, H * 0.3, 90 * u, 0, 7);
      g.stroke();
      g.beginPath();
      g.arc(W * 0.8, H * 0.3, 70 * u, 0, 7);
      g.stroke();
      T('$', 0.78, 0.34, 0, 110);
      g.beginPath();
      g.ellipse(W * 0.28, H * 0.72, 110 * u, 70 * u, 0, 0, 7);
      g.stroke();
      g.strokeRect(W * 0.42, H * 0.62, 170 * u, 90 * u);
      g.beginPath();
      for (let i = 0; i < 6; i++) {
        const x = W * (0.44 + i * 0.022);
        const h = (20 + i * i * 2.6) * u;
        g.moveTo(x, H * 0.72);
        g.lineTo(x, H * 0.72 - h);
      }
      g.stroke();
    }

    const embers = Array.from({ length: 130 }, () => ({
      x: R(), y: R(), r: 0.6 + R() * 2, s: 0.2 + R() * 0.8, z: 0.3 + R() * 1.3, p: R() * 6.3,
    }));

    /* Sparks and smoke thrown off the flame front. Positions are in canvas
       pixels; sparks rise and curl, smoke drifts up and spreads. */
    const sparks = [];
    const smoke = [];
    const MAX_SPARKS = 420;
    const tmp = new THREE.Vector3();
    let lastTs = 0;

    // A screen point on note b's current flame front, or null if the random
    // direction falls off the note.
    function frontPoint(b, t) {
      const ox = b.origin[0] * ASPECT;
      const oy = b.origin[1];
      const r = (t * SPAN) * (0.9 + R() * 0.2);
      for (let k = 0; k < 6; k++) {
        const a = R() * Math.PI * 2;
        const u = (ox + Math.cos(a) * r) / ASPECT;
        const v = oy + Math.sin(a) * r;
        if (u < 0.02 || u > 0.98 || v < 0.03 || v > 0.97) continue;
        tmp.set(u * NOTE_W - NOTE_W / 2, v * NOTE_H - NOTE_H / 2, 0).applyMatrix4(b.o.matrixWorld).project(cam);
        if (tmp.z > 1) return null;
        return [((tmp.x + 1) / 2) * W, ((1 - tmp.y) / 2) * H];
      }
      return null;
    }

    function emit(b, te, dt) {
      if (reduce || te <= 0.02 || te >= 1.08) return;
      const t = te * 1.12;
      const rate = (te < 0.1 ? te * 10 : 1) * b.z * 70 * dt;
      let n = Math.floor(rate) + (R() < rate % 1 ? 1 : 0);
      while (n-- > 0 && sparks.length < MAX_SPARKS) {
        const pt = frontPoint(b, t);
        if (!pt) continue;
        const life = 0.6 + R() * 1.2;
        sparks.push({
          x: pt[0], y: pt[1],
          vx: (R() - 0.5) * 60 * DPR,
          vy: -(40 + R() * 120) * DPR,
          life, max: life,
          r: (1 + R() * 2) * DPR * b.z,
          seed: R() * 6.3,
        });
      }
      if (R() < 4 * dt * b.z && smoke.length < 60) {
        const pt = frontPoint(b, t);
        if (pt) smoke.push({ x: pt[0], y: pt[1], r: 20 * DPR, life: 2.6, max: 2.6, vx: (R() - 0.5) * 12 * DPR });
      }
    }

    function drawParticles(time, dt) {
      ex.globalCompositeOperation = 'source-over';
      for (let i = smoke.length - 1; i >= 0; i--) {
        const s = smoke[i];
        s.life -= dt;
        if (s.life <= 0) {
          smoke.splice(i, 1);
          continue;
        }
        const k = 1 - s.life / s.max;
        s.y -= 26 * DPR * dt;
        s.x += s.vx * dt;
        s.r += 30 * DPR * dt;
        const g = ex.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        g.addColorStop(0, `rgba(150,150,140,${0.07 * Math.sin(Math.PI * k)})`);
        g.addColorStop(1, 'rgba(150,150,140,0)');
        ex.fillStyle = g;
        ex.beginPath();
        ex.arc(s.x, s.y, s.r, 0, 7);
        ex.fill();
      }
      ex.globalCompositeOperation = 'lighter';
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life -= dt;
        if (p.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const k = p.life / p.max;
        p.vy -= 30 * DPR * dt;
        p.vx += Math.sin(time * 3 + p.seed) * 40 * DPR * dt;
        p.vx *= 0.98;
        const px = p.x;
        const py = p.y;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const flick = 0.7 + 0.3 * Math.sin(time * 18 + p.seed * 7);
        ex.strokeStyle = `rgba(255,${(150 + 90 * k) | 0},${(60 * k) | 0},${0.9 * k * flick})`;
        ex.lineWidth = p.r;
        ex.lineCap = 'round';
        ex.beginPath();
        ex.moveTo(px, py);
        ex.lineTo(p.x, p.y);
        ex.stroke();
        ex.fillStyle = `rgba(255,140,40,${0.12 * k})`;
        ex.beginPath();
        ex.arc(p.x, p.y, p.r * 5, 0, 7);
        ex.fill();
      }
      ex.globalCompositeOperation = 'source-over';
    }

    function size() {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      DPR = Math.min(window.devicePixelRatio || 1, 1.5);
      W = bgc.width = ec.width = Math.max(2, (w * DPR) | 0);
      H = bgc.height = ec.height = Math.max(2, (h * DPR) | 0);
      drawBg();
      if (rend) {
        rend.setPixelRatio(DPR);
        rend.setSize(w, h, false);
      }
      cam.aspect = W / H;
      cam.updateProjectionMatrix();
    }

    // The burn runs over all but the final screen of the section; that last
    // screen belongs to the cover.
    function progress() {
      const rect = section.getBoundingClientRect();
      const span = rect.height - 2 * window.innerHeight;
      return span > 0 ? clamp(-rect.top / span) : 0;
    }
    function coverage() {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      return clamp((-rect.top - (rect.height - 2 * vh)) / vh);
    }

    function draw(ts) {
      const time = ts / 1000;
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      tgt = progress();
      cur = reduce ? tgt : cur + (tgt - cur) * 0.075;
      mxs += (mx - mxs) * 0.05;
      mys += (my - mys) * 0.05;
      section.style.setProperty('--p', cur.toFixed(4));
      // Raw (un-eased) progress, for fades that must keep up with fast scrolling.
      section.style.setProperty('--pr', tgt.toFixed(4));
      section.style.setProperty('--cover', coverage().toFixed(4));
      const p = cur;
      const pe = p * p * (3 - 2 * p) * 0.6 + p * 0.4;
      const k = 1.08;

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#050a08';
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 0.55 + 0.45 * clamp((p - 0.3) / 0.5);
      ctx.drawImage(bg, (-W * (k - 1)) / 2 - mxs * W * 0.02, (-H * (k - 1)) / 2 - mys * H * 0.02 - pe * H * 0.03, W * k, H * k);
      ctx.globalAlpha = 1;

      let heat = 0;
      for (const b of notes) {
        const t = clamp((p - b.s0) / (b.s1 - b.s0));
        const te = t * t * (3 - 2 * t) * b.m;
        if (t > 0 && te >= 1.12) {
          b.o.visible = false;
          continue;
        }
        b.o.visible = true;
        const wz = (b.z - 1) * 4;
        const vh = 2 * (10 - wz) * TAN;
        const vw = (vh * W) / H;
        b.o.position.set(
          (b.x + b.vx * pe * b.z - mxs * 0.03 * b.z - 0.5) * vw,
          (0.5 - (b.y + b.vy * pe * b.z - mys * 0.03 * b.z)) * vh,
          wz
        );
        b.o.scale.setScalar(((b.w * vw) / 4) * (1 + 0.18 * pe * b.z));
        b.o.rotation.set(b.tx * pe * 1.6 + mys * 0.25, b.ty * pe * 1.4 - mxs * 0.35, b.r + b.sp * pe * 1.6);
        const un = b.o.material.uniforms;
        un.uBurn.value = te > 0 ? te : 0;
        un.uDark.value = 1 - clamp(1.15 - b.z) * 0.7;
        un.uTime.value = time;
        b.burn = te;
        if (te > 0) heat++;
      }
      rend?.render(scene, cam);

      ex.clearRect(0, 0, W, H);
      ex.globalCompositeOperation = 'lighter';
      const gl = 0.35 + 0.65 * clamp(heat / 4);
      for (const e of embers) {
        const y = (((e.y - time * 0.004 * e.s - pe * 0.35 * e.z) % 1) + 1) % 1;
        const x = e.x + Math.sin(time * 0.6 * e.s + e.p) * 0.012 - mxs * 0.02 * e.z;
        ex.fillStyle = `rgba(255,${(130 + e.s * 60) | 0},30,${gl * (0.35 + 0.4 * Math.sin(time * 2.1 + e.p))})`;
        ex.beginPath();
        ex.arc(x * W, y * H, e.r * e.z * DPR, 0, 7);
        ex.fill();
      }
      ex.globalCompositeOperation = 'source-over';

      // Matrices are fresh after render, so the flame front projects exactly.
      if (rend) for (const b of notes) if (b.o.visible) emit(b, b.burn, dt);
      drawParticles(time, dt);
    }

    const frame = (ts) => {
      raf = visible ? requestAnimationFrame(frame) : 0;
      try {
        draw(ts);
        // Only now is there a finished frame on the canvases to fade in.
        if (ready && !shown) {
          shown = true;
          root.classList.add('on');
        }
      } catch (err) {
        console.warn(err);
      }
    };

    const onMove = (e) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };

    size();
    const fontLoaded = Promise.resolve(document.fonts?.load('40px Caveat')).then(drawBg).catch(() => {});
    const markReady = () => { ready = true; };
    const waitId = setTimeout(markReady, MAX_WAIT_MS);
    Promise.all([texLoaded, fontLoaded]).then(markReady);
    const ro = new ResizeObserver(size);
    ro.observe(stage);
    window.addEventListener('pointermove', onMove, { passive: true });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(section);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(waitId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      materials.forEach((m) => m.dispose());
      geo.dispose();
      tex.dispose();
      rend?.dispose();
    };
  }, []);

  return (
    <div ref={rootRef} className="money-scene" aria-hidden="true">
      <canvas ref={bgRef} />
      <canvas ref={glRef} />
      <canvas ref={emberRef} />
    </div>
  );
}
