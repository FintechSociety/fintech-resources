import * as THREE from 'three';
import { frameArt, previewArt, FRAME_W, PREVIEW_W, PREVIEW_H } from './art.js';

/* The curved career carousel: cards ride a bent ribbon in front of a fading
   floor grid, dent under the cursor, and wrap around forever.

   Each track gets two cards: its artwork, and a paper "library preview" (a
   mock of that division's catalogue). Card content moves on its own: the
   artwork drifts with a slow zoom, the previews scroll like someone browsing.
   The ribbon bends harder the faster it travels, and scrolling the page
   pushes it along, so the section never sits still while you pass through. */

const SERIF = '"Instrument Serif", Georgia, serif';
const SANS = '"Hanken Grotesk", sans-serif';
const GAP = 18;
const FOV = 53.4;
const PI = Math.PI;
const SH = -0.2;
const BANK = -0.16;
const DIAG = 0.03;
const DENT = 0.1;
const DRIFT = 46;
const OVERLAY_W = 1024;
// The open card fades to the panel's paper colour; the others to grey.
const PANEL = 0xf5f3ee;
const GREY = 0x3c3d3a;
// Margin (px) the opened card keeps from the canvas edges.
const OPEN_M = 18;
const OPEN_MS = 560;
const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

const mix = (a, b, t) => a * (1 - t) + b * t;

const COM = `uniform float uWd,uD,uT,uC,uA,uHover,uDent,uFlat;uniform vec2 uRes;const float PI=3.141592653589793;
float qf(float x){return x/uWd*uT-.2;}
float shape(float q){return mix(1.-q*q,sin(PI*q),uC)*exp(-q*q);}
float slope(float q){return mix(-2.*q*(2.-q*q),PI*cos(PI*q)-2.*q*sin(PI*q),uC)*exp(-q*q);}
float ramp(float s){s=clamp(s,-1.,1.);return s*(1.5-.5*s*s);}
float dome(vec2 uv){vec2 q=uv*2.-1.;return(1.-q.x*q.x)*(1.-q.y*q.y);}
varying vec2 vUv;varying float vWx;varying vec3 vW;`;

const VS = COM + `void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vWx=w.x;
float k=1.-uFlat;float a=-.16*slope(qf(w.x))/PI*uC*k;float c=cos(a),s=sin(a);w=vec4(w.x,w.y*c-w.z*s,w.y*s+w.z*c,1.);
w.z+=(-uD*shape(qf(vWx))+uA*ramp(vWx/uWd))*k;w.y+=.03*vWx*k;w.z-=uHover*uDent*uRes.y*dome(uv);
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;

/* uKind 0: artwork, sampled with a slow drifting zoom.
   uKind 1: tall preview page; the card is a window (uFrac of its height)
   that pans up and down it. uOver is the label layer, drawn on top. */
const FS = COM + `uniform sampler2D uTex;uniform sampler2D uOver;uniform float uCorner,uTime,uSeed,uKind,uFrac,uVeil;uniform vec3 uVeilCol;
void main(){vec2 p=(vUv-.5)*uRes;vec2 qd=abs(p)-(uRes*.5-uCorner);float d=length(max(qd,0.))+min(max(qd.x,qd.y),0.)-uCorner;float al=smoothstep(1.,-1.,d);
float q=qf(vWx);float fk=1.-uFlat;float dzdx=-uD*slope(q)*uT/uWd;float sl=min(abs(vWx/uWd),1.);dzdx+=(uA/uWd)*1.5*(1.-sl*sl);dzdx*=fk;float dzdy=0.;
if(uHover>.0001){vec2 u=vUv*2.-1.;float h=uHover*uDent;dzdx+=4.*h*uRes.y*u.x*(1.-u.y*u.y)/uRes.x;dzdy+=4.*h*u.y*(1.-u.x*u.x);}
vec3 n=normalize(vec3(-dzdx,-dzdy,1.));float a=-.16*slope(q)/PI*uC*fk;float cs=cos(a),sn=sin(a);n=vec3(n.x,n.y*cs-n.z*sn,n.y*sn+n.z*cs);
vec3 v=normalize(cameraPosition-vW);vec3 Ld=normalize(vec3(-.4,.5,1.));
vec2 cu=vUv;
if(uKind>.5){float s=.5+.5*sin(uTime*.09+uSeed);s=s*s*(3.-2.*s);float off=(1.-uFrac)*s;cu=vec2(vUv.x,1.-uFrac-off+vUv.y*uFrac);}
else{float z=1.-.07*(.5+.5*sin(uTime*.16+uSeed));cu=(vUv-.5)*z+.5+vec2(.014*sin(uTime*.11+uSeed),.01*cos(uTime*.13+uSeed));}
vec3 col=texture2D(uTex,cu).rgb;vec4 ov=texture2D(uOver,vUv);col=mix(col,ov.rgb,ov.a);
col*=1.-.12*(1.-(dot(n,Ld)*.5+.5));col+=pow(max(dot(n,normalize(Ld+v)),0.),48.)*.35;
col*=1.-.42*smoothstep(.5,.95,.5+.5*shape(q))*fk;
col=mix(col,uVeilCol,uVeil);
gl_FragColor=vec4(col,al);}`;

const GV = `varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`;
const GF = `uniform float uO,uFade;varying vec3 vW;void main(){vec2 g=vec2(vW.x+uO,vW.z)/120.;vec2 l=abs(fract(g-.5)-.5)/fwidth(g);float ln=1.-min(min(l.x,l.y),1.);
float f=smoothstep(3200.,200.,length(vW.xz-vec2(0.,-300.)));gl_FragColor=vec4(vec3(1.),ln*.22*f*uFade);}`;

/* Artwork cropped to the card's aspect, no text (text lives on the overlay
   so it stays still while the picture drifts). */
function artTexture(art, aspect) {
  const TW = FRAME_W;
  const H = Math.round(TW / aspect);
  const c = document.createElement('canvas');
  c.width = TW;
  c.height = H;
  c.getContext('2d').drawImage(art, (TW - 1024 * aspect) * 0.4, 0, 1024 * aspect, 1024, 0, 0, TW, H);
  return c;
}

/* Transparent label layer: a bottom shade, the big italic title on artwork
   cards, the small caption, and the round "+" button. */
function overlayTexture(aspect, { title, caption, big }) {
  const W = OVERLAY_W;
  const H = Math.round(W / aspect);
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, H * 0.55, 0, H);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,.62)');
  x.fillStyle = g;
  x.fillRect(0, H * 0.55, W, H * 0.45);
  x.fillStyle = '#fff';
  x.textBaseline = 'alphabetic';
  if (big) {
    x.font = `italic 400 125px ${SERIF}`;
    x.fillText(title, 42, 150);
  }
  x.font = `500 24px ${SANS}`;
  x.fillText(caption, 42, H - 38);
  x.fillStyle = '#000';
  x.beginPath();
  x.arc(W - 46, H - 44, 21, 0, 7);
  x.fill();
  x.strokeStyle = '#fff';
  x.lineWidth = 2.5;
  x.beginPath();
  x.moveTo(W - 56, H - 44);
  x.lineTo(W - 36, H - 44);
  x.moveTo(W - 46, H - 54);
  x.lineTo(W - 46, H - 34);
  x.stroke();
  return c;
}

// Two cards per track, interleaved so neighbours always differ in kind.
// [track index, kind, aspect]
const ORDER = [
  [0, 'art', 1.78],
  [1, 'preview', 1.5],
  [2, 'art', 1.82],
  [3, 'preview', 1.5],
  [0, 'preview', 1.5],
  [1, 'art', 1.76],
  [2, 'preview', 1.5],
  [3, 'art', 1.8],
];

export function createCarousel(canvas, { tracks, onOpen, onNear, reduced }) {
  const N = ORDER.length;
  let VW = 1;
  let VH = 1;
  let Wd = 1;
  let Dp = 1;
  let T = 1;
  let C = 1;
  let A = 0;
  let CHt = 300;
  let WS = [];
  let OFF = [];
  let L = 1;
  let small = false;

  function layout() {
    small = VW < 700;
    Wd = VW / 2;
    Dp = Wd * (small ? 0.18 : 0.22);
    T = small ? 1 : 1.15;
    C = small ? 0 : 1;
    A = small ? 0 : -0.12 * Wd;
    // Sized so three to four cards are in view on a desktop screen.
    CHt = small ? Math.min(VH * 0.44, 230) : Math.min(VH * 0.52, 430);
    WS = ORDER.map(([, , a]) => a * CHt);
    L = 0;
    OFF = [];
    WS.forEach((w) => {
      OFF.push(L + w / 2);
      L += w + GAP;
    });
  }

  const qf = (x) => (x / Wd) * T + SH;
  const shape = (q) => mix(1 - q * q, Math.sin(PI * q), C) * Math.exp(-q * q);
  const slope = (q) => mix(-2 * q * (2 - q * q), PI * Math.cos(PI * q) - 2 * q * Math.sin(PI * q), C) * Math.exp(-q * q);
  const rollA = (x) => ((BANK * slope(qf(x))) / PI) * C;
  const ramp = (v) => {
    v = Math.max(-1, Math.min(1, v));
    return v * (1.5 - 0.5 * v * v);
  };
  const wrap = (x) => ((((x + L / 2) % L) + L) % L) - L / 2;
  const deform = (x, y) => {
    const a = rollA(x);
    return [x, y * Math.cos(a) + DIAG * x, y * Math.sin(a) - Dp * shape(qf(x)) + A * ramp(x / Wd)];
  };

  const rd = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  rd.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  rd.setClearColor(0x000000, 0);
  const sc = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(FOV, 1, 10, 20000);
  const floorMat = new THREE.ShaderMaterial({
    vertexShader: GV,
    fragmentShader: GF,
    transparent: true,
    depthWrite: false,
    uniforms: { uO: { value: 0 }, uFade: { value: 1 } },
  });
  const floorGeo = new THREE.PlaneGeometry(16000, 9000).rotateX(-PI / 2);
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.position.z = -3500;
  sc.add(floor);

  const arts = tracks.map((_, i) => frameArt(i));
  const previews = tracks.map((t) => previewArt(t.preview));
  const textures = [];
  const tex = (cnv, mip = true) => {
    const t = new THREE.CanvasTexture(cnv);
    t.anisotropy = rd.capabilities.getMaxAnisotropy();
    t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
    textures.push(t);
    return t;
  };
  const previewTex = previews.map((p) => tex(p));

  const cards = [];
  const cardGeo = new THREE.PlaneGeometry(1, 1, 48, 16);
  ORDER.forEach(([ti, kind, aspect], i) => {
    const label = tracks[ti].label;
    const isArt = kind === 'art';
    const caption = isArt ? `${label} track` : `${label} library`;
    const content = isArt ? artTexture(arts[ti], aspect) : previews[ti];
    const over = overlayTexture(aspect, { title: label, caption, big: isArt });
    const m = new THREE.ShaderMaterial({
      vertexShader: VS,
      fragmentShader: FS,
      transparent: true,
      side: THREE.DoubleSide,
      uniforms: {
        uTex: { value: isArt ? tex(content) : previewTex[ti] },
        uOver: { value: tex(over, false) },
        uKind: { value: isArt ? 0 : 1 },
        uFrac: { value: Math.min(1, PREVIEW_W / aspect / PREVIEW_H) },
        uTime: { value: 0 },
        uSeed: { value: i * 1.93 },
        uWd: { value: 1 }, uD: { value: 1 }, uT: { value: 1 }, uC: { value: 1 }, uA: { value: 0 },
        uHover: { value: 0 }, uDent: { value: DENT }, uRes: { value: new THREE.Vector2(1, 1) }, uCorner: { value: 20 },
        uFlat: { value: 0 }, uVeil: { value: 0 }, uVeilCol: { value: new THREE.Color(PANEL) },
      },
    });
    const me = new THREE.Mesh(cardGeo, m);
    me.frustumCulled = false;
    sc.add(me);
    cards.push(me);
  });

  function size() {
    VW = Math.max(1, canvas.clientWidth);
    VH = Math.max(1, canvas.clientHeight);
    layout();
    rd.setSize(VW, VH, false);
    cam.aspect = VW / VH;
    cam.position.set(0, 0, VH / 2 / Math.tan(((FOV / 2) * PI) / 180));
    cam.updateProjectionMatrix();
    floor.position.y = -CHt * 0.95;
  }
  size();

  let tgt = OFF[0];
  let cur = tgt;
  let prevCur = cur;
  let vel = 0;
  let down = false;
  let drag = false;
  let moved = 0;
  let sx = 0;
  let px = 0;
  let ld = 0;
  let ldt = 0;
  let hov = -1;
  let locked = false;
  let visible = true;
  let idleT = 0;
  let last = performance.now();
  let near = -1;
  let raf = 0;
  let lastScroll = window.scrollY;
  // Open state: openIdx flies to the centre and fills the canvas; openT runs
  // 0..1 over OPEN_MS, forwards on open and backwards on close.
  let openIdx = -1;
  let openT = 0;
  let openDir = 0;
  let openFrom = 0;
  let onOpened = null;
  let onClosed = null;

  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const local = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  function pick(cx, cy) {
    ndc.set((cx / VW) * 2 - 1, -((cy / VH) * 2 - 1));
    ray.setFromCamera(ndc, cam);
    const o = ray.ray.origin;
    const d = ray.ray.direction;
    let z = 0;
    let x = 0;
    let y = 0;
    for (let k = 0; k < 4; k++) {
      const t = (z - o.z) / d.z;
      x = o.x + d.x * t;
      y = o.y + d.y * t;
      z = -Dp * shape(qf(x)) + A * ramp(x / Wd);
    }
    y -= DIAG * x;
    for (let i = 0; i < N; i++) {
      if (Math.abs(x - wrap(OFF[i] - cur)) < WS[i] / 2 && Math.abs(y) < CHt / 2) return i;
    }
    return -1;
  }

  function project(x, y) {
    const p = deform(x, y);
    const v = new THREE.Vector3(p[0], p[1], p[2]).project(cam);
    return [((v.x + 1) / 2) * VW, ((1 - v.y) / 2) * VH];
  }

  /* Viewport rect of card i, used as the origin of the open animation. */
  function screenRect(i) {
    const r = canvas.getBoundingClientRect();
    const cx = wrap(OFF[i] - cur);
    const a = project(cx - WS[i] / 2, CHt / 2);
    const b = project(cx + WS[i] / 2, -CHt / 2);
    return { left: r.left + a[0], top: r.top + a[1], width: b[0] - a[0], height: b[1] - a[1] };
  }

  function nearest() {
    let b = 0;
    let bd = 1e9;
    OFF.forEach((o, i) => {
      const d = Math.abs(wrap(o - cur));
      if (d < bd) {
        bd = d;
        b = i;
      }
    });
    return b;
  }

  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const time = now / 1000;
    if (!locked && !drag && hov < 0 && !reduced && now - idleT > 1500) tgt += DRIFT * dt;
    cur = reduced ? tgt : cur + (tgt - cur) * (1 - Math.pow(0.9, dt * 60));
    // Speed bends the ribbon: a deeper curve and swing while it travels fast.
    const v = dt > 0 ? (cur - prevCur) / dt : 0;
    prevCur = cur;
    vel += (v - vel) * Math.min(1, dt * 6);
    const k = reduced ? 0 : Math.min(1, Math.abs(vel) / 2200);
    const dEff = Dp * (1 + 0.85 * k);
    const aEff = A * (1 + 0.6 * k);
    if (openDir) {
      openT = Math.min(1, Math.max(0, openT + (openDir * dt * 1000) / (reduced ? 1 : OPEN_MS)));
      if (openDir === 1 && openT >= 0.92 && onOpened) {
        const cb = onOpened;
        onOpened = null;
        cb();
      }
      if (openDir === -1 && openT <= 0) {
        openDir = 0;
        openIdx = -1;
        const cb = onClosed;
        onClosed = null;
        cb?.();
      }
    }
    const e = easeIO(openT);
    // Entrance, tied to scroll: as the section comes up from the bottom of
    // the screen the cards rise out of the dark and the floor fades in.
    const top = canvas.getBoundingClientRect().top;
    const enter = reduced ? 1 : Math.min(1, Math.max(0, (window.innerHeight - top) / (window.innerHeight * 0.85)));
    const ein = 1 - Math.pow(1 - enter, 3);
    floorMat.uniforms.uFade.value = ein;
    cards.forEach((m, i) => {
      const u = m.material.uniforms;
      let x = wrap(OFF[i] - cur);
      let w = WS[i];
      let h = CHt;
      let flat = 0;
      let veil = 0;
      m.renderOrder = 0;
      if (openIdx >= 0) {
        if (i === openIdx) {
          // Glides to the centre, grows to fill the canvas, unbends, and
          // fades to paper so the HTML panel can take over seamlessly.
          x = mix(openFrom, 0, e);
          w = mix(WS[i], VW - OPEN_M * 2, e);
          h = mix(CHt, VH - OPEN_M * 2, e);
          flat = e;
          veil = Math.min(1, Math.max(0, (openT - 0.12) / 0.7));
          m.renderOrder = 2;
          u.uVeilCol.value.setHex(PANEL);
        } else {
          // Neighbours step aside and grey out.
          x += Math.sign(x || 1) * VW * 0.55 * e;
          veil = 0.65 * e;
          u.uVeilCol.value.setHex(GREY);
        }
      }
      if (openIdx < 0 && ein < 1) {
        // Staggered a little by card so the row arrives as a wave.
        const k = Math.min(1, Math.max(0, ein * 1.25 - (i % 4) * 0.06));
        m.position.y = -(1 - k) * VH * 0.45;
        veil = 1 - k;
        u.uVeilCol.value.setHex(0x000000);
      } else {
        m.position.y = 0;
      }
      u.uFlat.value = flat;
      u.uVeil.value = veil;
      m.position.x = x;
      m.scale.set(w, h, 1);
      u.uWd.value = Wd;
      u.uD.value = dEff;
      u.uT.value = T;
      u.uC.value = C;
      u.uA.value = aEff;
      u.uRes.value.set(w, h);
      u.uCorner.value = small ? 14 : 18;
      u.uTime.value = reduced ? 0 : time;
      u.uHover.value += ((hov === i && !locked ? 1 : 0) - u.uHover.value) * (1 - Math.exp(-dt * 8));
    });
    const n = nearest();
    if (n !== near) {
      near = n;
      onNear?.(ORDER[n][0]);
    }
    floorMat.uniforms.uO.value = -cur;
    rd.render(sc, cam);
    raf = visible ? requestAnimationFrame(loop) : 0;
  }

  const onWheel = (e) => {
    if (locked || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    tgt += e.deltaX * 0.9;
    idleT = performance.now();
  };
  // Scrolling the page past the section pushes the ribbon along with it.
  const onScroll = () => {
    const y = window.scrollY;
    const dy = y - lastScroll;
    lastScroll = y;
    if (!visible || locked || reduced) return;
    // A gentle nudge, not 1:1: a quarter of the scroll distance, capped per
    // event so a fast flick cannot fling the ribbon several cards along.
    tgt += Math.max(-60, Math.min(60, dy * 0.25));
    idleT = performance.now();
  };
  const onDown = (e) => {
    if (e.button !== 0) return;
    down = true;
    drag = false;
    moved = 0;
    sx = px = e.clientX;
    ld = 0;
  };
  const onMove = (e) => {
    if (locked) return;
    if (down) {
      const dx = e.clientX - px;
      px = e.clientX;
      moved = Math.max(moved, Math.abs(e.clientX - sx));
      if (!drag && moved > 10) {
        drag = true;
        hov = -1;
        canvas.style.cursor = 'grabbing';
      }
      if (drag) {
        tgt -= dx * 1.2;
        ld = -dx * 1.2;
        ldt = e.timeStamp;
        idleT = performance.now();
      }
      return;
    }
    if (e.target === canvas) {
      hov = pick(...local(e));
      canvas.style.cursor = hov >= 0 ? 'pointer' : '';
    }
  };
  const onLeave = () => {
    if (!down) hov = -1;
  };
  const onUp = (e) => {
    if (!down) return;
    down = false;
    canvas.style.cursor = '';
    if (drag) {
      if (e.timeStamp - ldt < 100) tgt += ld * 12;
    } else if (!locked && e.target === canvas) {
      const i = pick(...local(e));
      if (i >= 0) onOpen?.(i);
    }
    drag = false;
    idleT = performance.now();
  };

  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointerleave', onLeave);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('scroll', onScroll, { passive: true });
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  raf = requestAnimationFrame(loop);

  return {
    arts,
    previews,
    screenRect,
    cardTrack: (i) => ORDER[i][0],
    cardKind: (i) => ORDER[i][1],
    step(dir) {
      // One card at a time, landing that card in front.
      const n = (nearest() + dir + N) % N;
      tgt = cur + wrap(OFF[n] - cur);
      idleT = performance.now();
    },
    front: nearest,
    /* Fly card i forward; calls opened() just before it settles, which is
       when the HTML panel takes over from openRect(). */
    open(i, opened) {
      openIdx = i;
      openFrom = wrap(OFF[i] - cur);
      openT = 0;
      openDir = 1;
      onOpened = opened;
      locked = true;
      hov = -1;
      tgt = cur;
    },
    /* Fly it back into the ribbon; calls closed() once it has landed. */
    close(closed) {
      if (openIdx < 0) return closed?.();
      openDir = -1;
      onClosed = closed;
    },
    /* Viewport rect the opened card covers once flat. */
    openRect() {
      const r = canvas.getBoundingClientRect();
      return { left: r.left + OPEN_M, top: r.top + OPEN_M, width: VW - OPEN_M * 2, height: VH - OPEN_M * 2 };
    },
    setLocked(v) {
      locked = v;
      hov = -1;
      lastScroll = window.scrollY;
      idleT = performance.now();
    },
    setVisible(v) {
      visible = v;
      lastScroll = window.scrollY;
      if (v && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('scroll', onScroll);
      cards.forEach((c) => c.material.dispose());
      textures.forEach((t) => t.dispose());
      cardGeo.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      rd.dispose();
    },
  };
}
