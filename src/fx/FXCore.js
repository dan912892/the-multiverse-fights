// THE MULTIVERSE FIGHTS — V5 (Opus) FX CORE
// High-density anime VFX foundation:
//  • Procedural canvas textures (glow, spark, smoke, flame, star flare, ring, shard, petal, cracks, sigils, hex)
//  • ParticleField: thousands of GPU point-sprites (additive fire/energy + alpha-blended smoke/dust)
//  • StreakField: velocity-stretched glowing quads (sparks, speed lines, slash rain, real lightning arcs)
//  • Shader materials: fresnel-noise energy orbs, scrolling plasma beams, crescent slashes, domain skies
//  • Instanced rock debris with physics, ground crack decals, pooled dynamic lights, game-time scheduler
import * as THREE from '../../vendor/three.module.js';

// ---------------------------------------------------------------------------
// PROCEDURAL TEXTURES
// ---------------------------------------------------------------------------
const TEX = {};

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function radial(ctx, x, y, r, stops) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  return g;
}

function drawAtlas() {
  // 4 x 2 atlas, 128px cells: 0 glow, 1 spark, 2 smoke, 3 flame, 4 star, 5 ring, 6 shard, 7 petal
  const S = 128;
  const c = makeCanvas(S * 4, S * 2);
  const ctx = c.getContext('2d');
  const cell = (i) => [(i % 4) * S, Math.floor(i / 4) * S];

  // 0 glow
  let [x, y] = cell(0);
  ctx.fillStyle = radial(ctx, x + 64, y + 64, 64, [
    [0, 'rgba(255,255,255,1)'],
    [0.18, 'rgba(255,255,255,0.85)'],
    [0.45, 'rgba(255,255,255,0.28)'],
    [1, 'rgba(255,255,255,0)']
  ]);
  ctx.fillRect(x, y, S, S);

  // 1 spark (hot core point with cross glints)
  [x, y] = cell(1);
  ctx.fillStyle = radial(ctx, x + 64, y + 64, 40, [
    [0, 'rgba(255,255,255,1)'],
    [0.3, 'rgba(255,255,255,0.6)'],
    [1, 'rgba(255,255,255,0)']
  ]);
  ctx.fillRect(x, y, S, S);
  ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 2; k++) {
    const g = ctx.createLinearGradient(x, y + 64, x + S, y + 64);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.9)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save();
    ctx.translate(x + 64, y + 64);
    ctx.rotate(k * Math.PI * 0.5);
    ctx.translate(-x - 64, -y - 64);
    ctx.fillStyle = g;
    ctx.fillRect(x, y + 62, S, 4);
    ctx.restore();
  }
  ctx.globalCompositeOperation = 'source-over';

  // 2 smoke (lumpy soft puff)
  [x, y] = cell(2);
  for (let k = 0; k < 22; k++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * 30;
    const px = x + 64 + Math.cos(a) * r;
    const py = y + 64 + Math.sin(a) * r;
    const rr = 18 + Math.random() * 22;
    ctx.fillStyle = radial(ctx, px, py, rr, [
      [0, 'rgba(255,255,255,0.32)'],
      [1, 'rgba(255,255,255,0)']
    ]);
    ctx.beginPath();
    ctx.arc(px, py, rr, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3 flame (teardrop with bright base)
  [x, y] = cell(3);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + 64, y + 6);
  ctx.bezierCurveTo(x + 104, y + 52, x + 108, y + 92, x + 64, y + 122);
  ctx.bezierCurveTo(x + 20, y + 92, x + 24, y + 52, x + 64, y + 6);
  ctx.clip();
  ctx.fillStyle = radial(ctx, x + 64, y + 88, 62, [
    [0, 'rgba(255,255,255,1)'],
    [0.35, 'rgba(255,255,255,0.75)'],
    [1, 'rgba(255,255,255,0)']
  ]);
  ctx.fillRect(x, y, S, S);
  ctx.restore();

  // 4 star flare (4-point anime twinkle)
  [x, y] = cell(4);
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = radial(ctx, x + 64, y + 64, 30, [
    [0, 'rgba(255,255,255,1)'],
    [1, 'rgba(255,255,255,0)']
  ]);
  ctx.fillRect(x, y, S, S);
  for (let k = 0; k < 4; k++) {
    ctx.save();
    ctx.translate(x + 64, y + 64);
    ctx.rotate((k * Math.PI) / 2);
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(62, 0);
    ctx.lineTo(0, 5);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, 0, 62, 0);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
  }
  ctx.globalCompositeOperation = 'source-over';

  // 5 ring
  [x, y] = cell(5);
  ctx.fillStyle = radial(ctx, x + 64, y + 64, 62, [
    [0, 'rgba(255,255,255,0)'],
    [0.62, 'rgba(255,255,255,0)'],
    [0.8, 'rgba(255,255,255,1)'],
    [0.9, 'rgba(255,255,255,0.5)'],
    [1, 'rgba(255,255,255,0)']
  ]);
  ctx.fillRect(x, y, S, S);

  // 6 shard (sharp crystal / debris chip)
  [x, y] = cell(6);
  ctx.beginPath();
  ctx.moveTo(x + 64, y + 4);
  ctx.lineTo(x + 92, y + 70);
  ctx.lineTo(x + 64, y + 124);
  ctx.lineTo(x + 40, y + 66);
  ctx.closePath();
  const sg = ctx.createLinearGradient(x + 40, y, x + 92, y + 128);
  sg.addColorStop(0, 'rgba(255,255,255,1)');
  sg.addColorStop(1, 'rgba(255,255,255,0.45)');
  ctx.fillStyle = sg;
  ctx.fill();

  // 7 petal / leaf / feather
  [x, y] = cell(7);
  ctx.beginPath();
  ctx.moveTo(x + 64, y + 10);
  ctx.quadraticCurveTo(x + 112, y + 60, x + 64, y + 118);
  ctx.quadraticCurveTo(x + 16, y + 60, x + 64, y + 10);
  ctx.fillStyle = radial(ctx, x + 64, y + 64, 60, [
    [0, 'rgba(255,255,255,1)'],
    [1, 'rgba(255,255,255,0.55)']
  ]);
  ctx.fill();

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function drawCrack() {
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.strokeStyle = 'rgba(255,255,255,1)';
  ctx.lineCap = 'round';
  const branch = (x, y, ang, len, w, depth) => {
    if (depth <= 0 || len < 6) return;
    let cx = x;
    let cy = y;
    const steps = 5;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let i = 0; i < steps; i++) {
      ang += (Math.random() - 0.5) * 0.7;
      cx += Math.cos(ang) * (len / steps);
      cy += Math.sin(ang) * (len / steps);
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
    if (Math.random() < 0.85) branch(cx, cy, ang + 0.5 + Math.random() * 0.4, len * 0.62, w * 0.65, depth - 1);
    if (Math.random() < 0.85) branch(cx, cy, ang - 0.5 - Math.random() * 0.4, len * 0.62, w * 0.65, depth - 1);
  };
  ctx.shadowColor = 'rgba(255,255,255,0.9)';
  ctx.shadowBlur = 10;
  const n = 9;
  for (let i = 0; i < n; i++) {
    branch(S / 2, S / 2, (i / n) * Math.PI * 2 + Math.random() * 0.3, 120 + Math.random() * 60, 7, 4);
  }
  ctx.shadowBlur = 0;
  ctx.fillStyle = radial(ctx, S / 2, S / 2, 90, [
    [0, 'rgba(255,255,255,0.9)'],
    [0.5, 'rgba(255,255,255,0.3)'],
    [1, 'rgba(255,255,255,0)']
  ]);
  ctx.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function drawRingTex() {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = radial(ctx, S / 2, S / 2, S / 2, [
    [0, 'rgba(255,255,255,0)'],
    [0.55, 'rgba(255,255,255,0.05)'],
    [0.84, 'rgba(255,255,255,0.95)'],
    [0.9, 'rgba(255,255,255,1)'],
    [1, 'rgba(255,255,255,0)']
  ]);
  ctx.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function drawSigil() {
  // Mystic circle (Doctor Strange mandala / domain seal / summoning circle)
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.translate(S / 2, S / 2);
  ctx.strokeStyle = 'rgba(255,255,255,1)';
  ctx.shadowColor = 'rgba(255,255,255,1)';
  ctx.shadowBlur = 8;
  const rings = [240, 222, 160, 140, 70];
  rings.forEach((r, i) => {
    ctx.lineWidth = i % 2 === 0 ? 6 : 3;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.lineWidth = 4;
  for (let k = 0; k < 2; k++) {
    ctx.beginPath();
    for (let i = 0; i <= 4; i++) {
      const a = (i / 4) * Math.PI * 2 + k * (Math.PI / 4);
      const px = Math.cos(a) * 222;
      const py = Math.sin(a) * 222;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.lineWidth = 3;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(165, -8);
    ctx.lineTo(195, 0);
    ctx.lineTo(165, 8);
    ctx.stroke();
    ctx.fillRect(228, -2, 8, 4);
    ctx.restore();
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 105, Math.sin(a) * 105, 22, 0, Math.PI * 2);
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function drawHex() {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.strokeStyle = 'rgba(255,255,255,1)';
  ctx.lineWidth = 3;
  const r = 22;
  const h = Math.sqrt(3) * r;
  for (let row = -1; row < 8; row++) {
    for (let col = -1; col < 8; col++) {
      const cx = col * r * 3 + (row % 2 ? r * 1.5 : 0);
      const cy = row * h * 0.5 * 1.0 + row * h * 0.5;
      ctx.beginPath();
      for (let i = 0; i <= 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function getTex(name) {
  if (TEX[name]) return TEX[name];
  switch (name) {
    case 'atlas':
      TEX[name] = drawAtlas();
      break;
    case 'crack':
      TEX[name] = drawCrack();
      break;
    case 'ring':
      TEX[name] = drawRingTex();
      break;
    case 'sigil':
      TEX[name] = drawSigil();
      break;
    case 'hex':
      TEX[name] = drawHex();
      break;
    default:
      TEX[name] = drawAtlas();
  }
  return TEX[name];
}

export const FRAME = { glow: 0, spark: 1, smoke: 2, flame: 3, star: 4, ring: 5, shard: 6, petal: 7 };

// ---------------------------------------------------------------------------
// SHARED GLSL NOISE
// ---------------------------------------------------------------------------
const NOISE_GLSL = `
float hash31(vec3 p){ p = fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash31(i+vec3(0,0,0)),hash31(i+vec3(1,0,0)),f.x),
                 mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),
                 mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fbm(vec3 p){ float a=0.5; float s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p*=2.03; a*=0.5; } return s; }
`;

// Fresnel + turbulent plasma energy sphere (Rasengan, Spirit Bomb, Hollow Purple, Cero cores...)
export function makeEnergyMaterial(color = 0x38bdf8, opts = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uCore: { value: new THREE.Color(opts.core ?? 0xffffff) },
      uOpacity: { value: opts.opacity ?? 1 },
      uFreq: { value: opts.freq ?? 2.2 },
      uSpeed: { value: opts.speed ?? 2.4 },
      uSwirl: { value: opts.swirl ?? 1.0 },
      uIntensity: { value: opts.intensity ?? 1.6 }
    },
    vertexShader: `
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main(){
        vP = position;
        vec4 mv = modelViewMatrix * vec4(position,1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float uTime; uniform vec3 uColor; uniform vec3 uCore; uniform float uOpacity;
      uniform float uFreq; uniform float uSpeed; uniform float uSwirl; uniform float uIntensity;
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      ${NOISE_GLSL}
      void main(){
        float fres = 1.0 - abs(dot(normalize(vN), normalize(vV)));
        float a = atan(vP.z, vP.x) + uTime * uSwirl * 2.0;
        vec3 q = vec3(cos(a), vP.y * 1.6, sin(a)) * uFreq + vec3(0.0, uTime*uSpeed, 0.0);
        float n = fbm(q + fbm(q*1.7 - uTime*0.6));
        float core = pow(1.0 - fres, 3.0);
        vec3 col = mix(uColor * uIntensity, uCore * (uIntensity + 0.6), core * 0.85 + n * 0.25);
        col += uColor * pow(fres, 2.0) * 1.4;
        float alpha = clamp(pow(fres, 1.4) * 1.1 + n * 0.55 + core * 0.6, 0.0, 1.0) * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: opts.side ?? THREE.FrontSide
  });
}

// Scrolling plasma for beams / pillars / tornado walls (expects cylinder UVs: v along length)
export function makeFlowMaterial(color = 0x38bdf8, opts = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opts.opacity ?? 1 },
      uScroll: { value: opts.scroll ?? 3.0 },
      uTwist: { value: opts.twist ?? 0.0 },
      uRepeat: { value: new THREE.Vector2(opts.repeatU ?? 3, opts.repeatV ?? 6) },
      uIntensity: { value: opts.intensity ?? 1.8 },
      uEdgeFade: { value: opts.edgeFade ?? 0.12 },
      uWhite: { value: opts.white ?? 0.35 }
    },
    vertexShader: `
      varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position,1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float uTime; uniform vec3 uColor; uniform float uOpacity; uniform float uScroll;
      uniform float uTwist; uniform vec2 uRepeat; uniform float uIntensity; uniform float uEdgeFade; uniform float uWhite;
      varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      ${NOISE_GLSL}
      void main(){
        vec2 uv = vUv;
        float u = uv.x + uv.y * uTwist;
        vec3 p = vec3(cos(u*6.2831)*uRepeat.x, sin(u*6.2831)*uRepeat.x, uv.y*uRepeat.y - uTime*uScroll);
        float n = fbm(p);
        float streak = smoothstep(0.35, 0.95, n);
        float facing = abs(dot(normalize(vN), normalize(vV)));
        float ends = smoothstep(0.0, uEdgeFade, uv.y) * smoothstep(1.0, 1.0 - uEdgeFade, uv.y);
        vec3 col = uColor * uIntensity * (0.55 + n) + vec3(1.0) * pow(facing, 3.0) * uWhite * (0.6 + streak);
        float alpha = (0.25 + streak * 0.75) * (0.35 + facing * 0.65) * ends * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide
  });
}

// Crescent slash: bright cutting edge, soft dissolving tail (Getsuga, World Slash, Zoro, sword arcs)
export function makeSlashMaterial(color = 0xffffff, opts = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uEdge: { value: new THREE.Color(opts.edge ?? 0xffffff) },
      uOpacity: { value: 1 },
      uTime: { value: 0 },
      uDissolve: { value: 0 }
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform vec3 uColor; uniform vec3 uEdge; uniform float uOpacity; uniform float uTime; uniform float uDissolve;
      varying vec2 vUv;
      ${NOISE_GLSL}
      void main(){
        float v = vUv.y; // 0 inner (tail) -> 1 outer (edge)
        float tips = sin(vUv.x * 3.14159);
        float n = vnoise(vec3(vUv.x*18.0, v*4.0, uTime*3.0));
        float body = pow(v, 1.6) * (0.65 + n*0.5);
        float edge = smoothstep(0.82, 1.0, v);
        vec3 col = mix(uColor * 1.8, uEdge * 2.6, edge);
        float alpha = (body + edge) * tips * uOpacity;
        alpha *= step(uDissolve, n + 0.05 + v*0.3);
        gl_FragColor = vec4(col, clamp(alpha,0.0,1.0));
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide
  });
}

export function makeCrescentGeometry(radius = 3, width = 1.2, arc = Math.PI * 0.9, seg = 36) {
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    const a = -arc / 2 + t * arc;
    const w = width * Math.sin(t * Math.PI);
    const rIn = radius - w;
    pos.push(Math.cos(a) * rIn, 0, Math.sin(a) * rIn);
    pos.push(Math.cos(a) * radius, 0, Math.sin(a) * radius);
    uv.push(t, 0, t, 1);
    if (i < seg) {
      const k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------------------
// PARTICLE FIELD (GPU point sprites using the atlas)
// ---------------------------------------------------------------------------
export class ParticleField {
  constructor(scene, capacity, additive) {
    this.cap = capacity;
    this.additive = additive;
    this.cursor = 0;
    const N = capacity;
    this.pos = new Float32Array(N * 3);
    this.col = new Float32Array(N * 3);
    this.alpha = new Float32Array(N);
    this.size = new Float32Array(N);
    this.frame = new Float32Array(N);
    this.rot = new Float32Array(N);

    this.vel = new Float32Array(N * 3);
    this.life = new Float32Array(N);
    this.maxLife = new Float32Array(N);
    this.drag = new Float32Array(N);
    this.grav = new Float32Array(N);
    this.s0 = new Float32Array(N);
    this.s1 = new Float32Array(N);
    this.c0 = new Float32Array(N * 3);
    this.c1 = new Float32Array(N * 3);
    this.a0 = new Float32Array(N);
    this.spin = new Float32Array(N);
    this.orbit = new Float32Array(N * 4); // cx, cz, angularSpeed, inwardSpeed (0 = none)

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aFrame', new THREE.BufferAttribute(this.frame, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aRot', new THREE.BufferAttribute(this.rot, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo = g;

    this.mat = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: getTex('atlas') }, uScale: { value: 600 } },
      vertexShader: `
        attribute vec3 aColor; attribute float aAlpha; attribute float aSize; attribute float aFrame; attribute float aRot;
        uniform float uScale;
        varying vec3 vColor; varying float vAlpha; varying float vFrame; varying float vRot;
        void main(){
          vColor = aColor; vAlpha = aAlpha; vFrame = aFrame; vRot = aRot;
          vec4 mv = modelViewMatrix * vec4(position,1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aAlpha <= 0.001 ? 0.0 : min(aSize * uScale / max(0.2, -mv.z), 420.0);
        }`,
      fragmentShader: `
        uniform sampler2D uMap;
        varying vec3 vColor; varying float vAlpha; varying float vFrame; varying float vRot;
        void main(){
          vec2 uv = gl_PointCoord - 0.5;
          float c = cos(vRot); float s = sin(vRot);
          uv = vec2(c*uv.x - s*uv.y, s*uv.x + c*uv.y) + 0.5;
          if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
          float col = mod(vFrame, 4.0); float row = floor(vFrame / 4.0 + 0.01);
          vec2 auv = vec2((col + uv.x) / 4.0, 1.0 - (row + uv.y) / 2.0);
          vec4 t = texture2D(uMap, auv);
          gl_FragColor = vec4(vColor * t.rgb, t.a * vAlpha);
        }`,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
    });

    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = additive ? 12 : 10;
    scene.add(this.points);
  }

  spawn(o) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.cap;
    const i3 = i * 3;
    this.pos[i3] = o.x;
    this.pos[i3 + 1] = o.y;
    this.pos[i3 + 2] = o.z;
    this.vel[i3] = o.vx || 0;
    this.vel[i3 + 1] = o.vy || 0;
    this.vel[i3 + 2] = o.vz || 0;
    this.life[i] = 0;
    this.maxLife[i] = o.life || 0.6;
    this.drag[i] = o.drag ?? 1.5;
    this.grav[i] = o.gravity ?? 0;
    this.s0[i] = o.size ?? 1;
    this.s1[i] = o.size2 ?? (o.size ?? 1) * 0.3;
    const c0 = o.c0;
    const c1 = o.c1 || c0;
    this.c0[i3] = c0.r;
    this.c0[i3 + 1] = c0.g;
    this.c0[i3 + 2] = c0.b;
    this.c1[i3] = c1.r;
    this.c1[i3 + 1] = c1.g;
    this.c1[i3 + 2] = c1.b;
    this.a0[i] = o.alpha ?? 1;
    this.frame[i] = o.frame ?? 0;
    this.rot[i] = o.rot ?? Math.random() * 6.28;
    this.spin[i] = o.spin ?? 0;
    const i4 = i * 4;
    if (o.orbit) {
      this.orbit[i4] = o.orbit.cx;
      this.orbit[i4 + 1] = o.orbit.cz;
      this.orbit[i4 + 2] = o.orbit.w;
      this.orbit[i4 + 3] = o.orbit.inward || 0;
    } else {
      this.orbit[i4 + 2] = 0;
      this.orbit[i4 + 3] = 0;
    }
    this.alpha[i] = this.a0[i];
    this.size[i] = this.s0[i];
  }

  update(dt) {
    const N = this.cap;
    for (let i = 0; i < N; i++) {
      if (this.alpha[i] <= 0) continue;
      this.life[i] += dt;
      const t = this.life[i] / this.maxLife[i];
      if (t >= 1) {
        this.alpha[i] = 0;
        continue;
      }
      const i3 = i * 3;
      const i4 = i * 4;
      const dr = Math.max(0, 1 - this.drag[i] * dt);
      this.vel[i3] *= dr;
      this.vel[i3 + 1] = this.vel[i3 + 1] * dr + this.grav[i] * dt;
      this.vel[i3 + 2] *= dr;
      if (this.orbit[i4 + 2] !== 0 || this.orbit[i4 + 3] !== 0) {
        const cx = this.orbit[i4];
        const cz = this.orbit[i4 + 1];
        const dx = this.pos[i3] - cx;
        const dz = this.pos[i3 + 2] - cz;
        const w = this.orbit[i4 + 2] * dt;
        const cs = Math.cos(w);
        const sn = Math.sin(w);
        let nx = dx * cs - dz * sn;
        let nz = dx * sn + dz * cs;
        const r = Math.hypot(nx, nz);
        if (r > 0.05 && this.orbit[i4 + 3] !== 0) {
          const k = Math.max(0, r - this.orbit[i4 + 3] * dt) / r;
          nx *= k;
          nz *= k;
        }
        this.pos[i3] = cx + nx;
        this.pos[i3 + 2] = cz + nz;
      }
      this.pos[i3] += this.vel[i3] * dt;
      this.pos[i3 + 1] += this.vel[i3 + 1] * dt;
      this.pos[i3 + 2] += this.vel[i3 + 2] * dt;
      this.rot[i] += this.spin[i] * dt;
      this.size[i] = this.s0[i] + (this.s1[i] - this.s0[i]) * t;
      this.col[i3] = this.c0[i3] + (this.c1[i3] - this.c0[i3]) * t;
      this.col[i3 + 1] = this.c0[i3 + 1] + (this.c1[i3 + 1] - this.c0[i3 + 1]) * t;
      this.col[i3 + 2] = this.c0[i3 + 2] + (this.c1[i3 + 2] - this.c0[i3 + 2]) * t;
      const fin = Math.min(1, t * 10);
      this.alpha[i] = Math.max(0.0001, this.a0[i] * fin * (1 - t) * (1 - t * 0.35));
    }
    const a = this.geo.attributes;
    a.position.needsUpdate = true;
    a.aColor.needsUpdate = true;
    a.aAlpha.needsUpdate = true;
    a.aSize.needsUpdate = true;
    a.aFrame.needsUpdate = true;
    a.aRot.needsUpdate = true;
  }

  clear() {
    this.alpha.fill(0);
    this.geo.attributes.aAlpha.needsUpdate = true;
  }
}

// ---------------------------------------------------------------------------
// STREAK FIELD (velocity-aligned glowing quads: sparks, speed lines, lightning segments)
// ---------------------------------------------------------------------------
export class StreakField {
  constructor(scene, capacity) {
    this.cap = capacity;
    this.cursor = 0;
    const N = capacity;
    this.start = new Float32Array(N * 3);
    this.vec = new Float32Array(N * 3);
    this.width = new Float32Array(N);
    this.color = new Float32Array(N * 3);
    this.alpha = new Float32Array(N);

    this.vel = new Float32Array(N * 3);
    this.life = new Float32Array(N);
    this.maxLife = new Float32Array(N);
    this.len = new Float32Array(N);
    this.grav = new Float32Array(N);
    this.drag = new Float32Array(N);
    this.a0 = new Float32Array(N);
    this.w0 = new Float32Array(N);
    this.flicker = new Uint8Array(N);
    this.fixed = new Uint8Array(N);

    const base = new THREE.PlaneGeometry(1, 1);
    base.translate(0, 0.5, 0);
    const g = new THREE.InstancedBufferGeometry();
    g.index = base.index;
    g.setAttribute('position', base.attributes.position);
    g.setAttribute('iStart', new THREE.InstancedBufferAttribute(this.start, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('iVec', new THREE.InstancedBufferAttribute(this.vec, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('iWidth', new THREE.InstancedBufferAttribute(this.width, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('iColor', new THREE.InstancedBufferAttribute(this.color, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('iAlpha', new THREE.InstancedBufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.instanceCount = N;
    this.geo = g;

    this.mat = new THREE.ShaderMaterial({
      vertexShader: `
        attribute vec3 iStart; attribute vec3 iVec; attribute float iWidth; attribute vec3 iColor; attribute float iAlpha;
        varying vec2 vUv; varying vec3 vColor; varying float vAlpha;
        void main(){
          vColor = iColor; vAlpha = iAlpha;
          vUv = vec2(position.x + 0.5, position.y);
          vec4 p0 = modelViewMatrix * vec4(iStart, 1.0);
          vec3 d = (modelViewMatrix * vec4(iVec, 0.0)).xyz;
          vec3 side = cross(d, normalize(p0.xyz));
          float sl = length(side);
          side = sl > 0.0001 ? side / sl : vec3(1.0, 0.0, 0.0);
          vec3 pos = p0.xyz - d * position.y + side * position.x * iWidth;
          gl_Position = iAlpha <= 0.001 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * vec4(pos, 1.0);
        }`,
      fragmentShader: `
        varying vec2 vUv; varying vec3 vColor; varying float vAlpha;
        void main(){
          float across = 1.0 - abs(vUv.x * 2.0 - 1.0);
          float along = 1.0 - vUv.y;
          float core = pow(across, 6.0);
          vec3 col = vColor * 1.6 + vec3(1.0) * core * 1.4;
          float a = pow(across, 1.4) * pow(max(along, 0.0), 0.55) * vAlpha;
          gl_FragColor = vec4(col, a);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });

    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 13;
    scene.add(this.mesh);
  }

  // Moving spark: tail length = speed * lenFactor
  spark(x, y, z, vx, vy, vz, color, o = {}) {
    const i = this._next();
    const i3 = i * 3;
    this.start[i3] = x;
    this.start[i3 + 1] = y;
    this.start[i3 + 2] = z;
    this.vel[i3] = vx;
    this.vel[i3 + 1] = vy;
    this.vel[i3 + 2] = vz;
    this.len[i] = o.len ?? 0.05;
    this.grav[i] = o.gravity ?? -6;
    this.drag[i] = o.drag ?? 2.2;
    this.life[i] = 0;
    this.maxLife[i] = o.life ?? 0.45;
    this.w0[i] = o.width ?? 0.08;
    this.a0[i] = o.alpha ?? 1;
    this.color[i3] = color.r;
    this.color[i3 + 1] = color.g;
    this.color[i3 + 2] = color.b;
    this.flicker[i] = o.flicker ? 1 : 0;
    this.fixed[i] = 0;
    this.alpha[i] = this.a0[i];
    this.width[i] = this.w0[i];
    this._writeVec(i);
  }

  // Static segment A->B (lightning, slash lines, laser grids)
  segment(ax, ay, az, bx, by, bz, color, o = {}) {
    const i = this._next();
    const i3 = i * 3;
    // start = head (B), vec points from tail to head so tail = start - vec
    this.start[i3] = bx;
    this.start[i3 + 1] = by;
    this.start[i3 + 2] = bz;
    this.vec[i3] = bx - ax;
    this.vec[i3 + 1] = by - ay;
    this.vec[i3 + 2] = bz - az;
    this.vel[i3] = this.vel[i3 + 1] = this.vel[i3 + 2] = 0;
    this.life[i] = 0;
    this.maxLife[i] = o.life ?? 0.2;
    this.w0[i] = o.width ?? 0.12;
    this.a0[i] = o.alpha ?? 1;
    this.color[i3] = color.r;
    this.color[i3 + 1] = color.g;
    this.color[i3 + 2] = color.b;
    this.flicker[i] = o.flicker === false ? 0 : 1;
    this.fixed[i] = o.uniform ? 2 : 1;
    this.alpha[i] = this.a0[i];
    this.width[i] = this.w0[i];
  }

  _next() {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.cap;
    return i;
  }

  _writeVec(i) {
    const i3 = i * 3;
    const k = this.len[i];
    this.vec[i3] = this.vel[i3] * k;
    this.vec[i3 + 1] = this.vel[i3 + 1] * k;
    this.vec[i3 + 2] = this.vel[i3 + 2] * k;
  }

  update(dt) {
    for (let i = 0; i < this.cap; i++) {
      if (this.alpha[i] <= 0) continue;
      this.life[i] += dt;
      const t = this.life[i] / this.maxLife[i];
      if (t >= 1) {
        this.alpha[i] = 0;
        continue;
      }
      const i3 = i * 3;
      if (!this.fixed[i]) {
        const dr = Math.max(0, 1 - this.drag[i] * dt);
        this.vel[i3] *= dr;
        this.vel[i3 + 1] = this.vel[i3 + 1] * dr + this.grav[i] * dt;
        this.vel[i3 + 2] *= dr;
        this.start[i3] += this.vel[i3] * dt;
        this.start[i3 + 1] += this.vel[i3 + 1] * dt;
        this.start[i3 + 2] += this.vel[i3 + 2] * dt;
        this._writeVec(i);
        this.width[i] = this.w0[i] * (1 - t * 0.6);
      }
      let a = this.a0[i] * (1 - t);
      if (this.fixed[i] === 2) a = this.a0[i] * (1 - t * t);
      if (this.flicker[i]) a *= 0.55 + Math.random() * 0.45;
      this.alpha[i] = Math.max(0.0001, a);
    }
    const at = this.geo.attributes;
    at.iStart.needsUpdate = true;
    at.iVec.needsUpdate = true;
    at.iWidth.needsUpdate = true;
    at.iColor.needsUpdate = true;
    at.iAlpha.needsUpdate = true;
  }

  clear() {
    this.alpha.fill(0);
    this.geo.attributes.iAlpha.needsUpdate = true;
  }
}

// ---------------------------------------------------------------------------
// INSTANCED ROCK DEBRIS (upheaved ground chunks with gravity + bounce)
// ---------------------------------------------------------------------------
export class DebrisField {
  constructor(scene, capacity = 140) {
    this.cap = capacity;
    this.cursor = 0;
    const geo = new THREE.DodecahedronGeometry(0.5, 0);
    this.mat = new THREE.MeshStandardMaterial({
      color: 0x6b5a4a,
      roughness: 0.95,
      metalness: 0.05,
      emissive: 0x000000
    });
    this.mesh = new THREE.InstancedMesh(geo, this.mat, capacity);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.items = [];
    const m = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < capacity; i++) {
      this.items.push({
        alive: false,
        p: new THREE.Vector3(),
        v: new THREE.Vector3(),
        r: new THREE.Euler(),
        w: new THREE.Vector3(),
        s: 1,
        life: 0,
        maxLife: 2
      });
      this.mesh.setMatrixAt(i, m);
    }
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._sv = new THREE.Vector3();
    scene.add(this.mesh);
  }

  spawn(pos, vel, scale = 1, life = 2.2) {
    const it = this.items[this.cursor];
    this.cursor = (this.cursor + 1) % this.cap;
    it.alive = true;
    it.p.copy(pos);
    it.v.copy(vel);
    it.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    it.w.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12);
    it.s = scale;
    it.life = 0;
    it.maxLife = life;
  }

  update(dt) {
    for (let i = 0; i < this.cap; i++) {
      const it = this.items[i];
      if (!it.alive) continue;
      it.life += dt;
      if (it.life >= it.maxLife) {
        it.alive = false;
        this._m.makeScale(0, 0, 0);
        this.mesh.setMatrixAt(i, this._m);
        continue;
      }
      it.v.y -= 26 * dt;
      it.p.addScaledVector(it.v, dt);
      if (it.p.y < it.s * 0.3) {
        it.p.y = it.s * 0.3;
        it.v.y *= -0.32;
        it.v.x *= 0.7;
        it.v.z *= 0.7;
        it.w.multiplyScalar(0.6);
      }
      it.r.x += it.w.x * dt;
      it.r.y += it.w.y * dt;
      it.r.z += it.w.z * dt;
      const shrink = it.life > it.maxLife - 0.4 ? (it.maxLife - it.life) / 0.4 : 1;
      this._q.setFromEuler(it.r);
      this._sv.setScalar(it.s * shrink);
      this._m.compose(it.p, this._q, this._sv);
      this.mesh.setMatrixAt(i, this._m);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  clear() {
    this._m.makeScale(0, 0, 0);
    for (let i = 0; i < this.cap; i++) {
      this.items[i].alive = false;
      this.mesh.setMatrixAt(i, this._m);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// ---------------------------------------------------------------------------
// FX DIRECTOR — owns the fields, timed mesh effects, lights, scheduler & screen FX
// ---------------------------------------------------------------------------
const _c0 = new THREE.Color();
const _c1 = new THREE.Color();

export class FXDirector {
  constructor(engine) {
    this.engine = engine;
    this.scene = engine.scene;
    const q = engine.quality?.particleScale ?? 1;
    this.density = Math.max(0.45, Math.min(1.2, q));
    const isMobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
    this.glow = new ParticleField(this.scene, isMobile ? 2600 : 4200, true);
    this.smoke = new ParticleField(this.scene, isMobile ? 900 : 1500, false);
    this.streaks = new StreakField(this.scene, isMobile ? 1400 : 2400);
    this.debris = new DebrisField(this.scene, isMobile ? 90 : 150);

    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.effects = [];
    this.timers = [];
    this.time = 0;

    // Pooled lights (constant count = no shader recompiles)
    this.lights = [];
    for (let i = 0; i < 3; i++) {
      const L = new THREE.PointLight(0xffffff, 0, 30, 1.6);
      this.scene.add(L);
      this.lights.push({ L, life: 0, max: 1, peak: 0 });
    }

    // Shared geometries
    this.geo = {
      sphere: new THREE.SphereGeometry(1, 32, 24),
      sphereLo: new THREE.SphereGeometry(1, 16, 12),
      plane: new THREE.PlaneGeometry(1, 1),
      ground: new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      cyl: new THREE.CylinderGeometry(1, 1, 1, 28, 1, true).translate(0, 0.5, 0),
      cone: new THREE.CylinderGeometry(1, 0.2, 1, 28, 6, true).translate(0, 0.5, 0),
      beam: new THREE.CylinderGeometry(1, 1, 1, 24, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.5),
      torus: new THREE.TorusGeometry(1, 0.06, 8, 48),
      spike: new THREE.ConeGeometry(0.5, 1, 6).translate(0, 0.5, 0),
      box: new THREE.BoxGeometry(1, 1, 1),
      ico: new THREE.IcosahedronGeometry(1, 1)
    };
    Object.values(this.geo).forEach((g) => (g.userData.sharedGeo = true));

    this._mountScreenLayer();
  }

  // ---------------- screen FX layer ----------------
  _mountScreenLayer() {
    if (typeof document === 'undefined') return;
    let el = document.getElementById('fx-screen-layer');
    if (!el) {
      el = document.createElement('div');
      el.id = 'fx-screen-layer';
      el.innerHTML = '<div id="fx-flash"></div><div id="fx-speedlines"></div><div id="fx-vignette"></div>';
      document.body.appendChild(el);
    }
    this.flashEl = document.getElementById('fx-flash');
    this.speedEl = document.getElementById('fx-speedlines');
    this.vigEl = document.getElementById('fx-vignette');
  }

  screenFlash(color = 0xffffff, alpha = 0.6, dur = 0.25) {
    if (!this.flashEl) return;
    const hex = `#${new THREE.Color(color).getHexString()}`;
    this.flashEl.style.transition = 'none';
    this.flashEl.style.background = hex;
    this.flashEl.style.opacity = String(alpha);
    void this.flashEl.offsetWidth;
    this.flashEl.style.transition = `opacity ${dur}s ease-out`;
    this.flashEl.style.opacity = '0';
  }

  speedLines(dur = 0.6, color = 0xffffff) {
    if (!this.speedEl) return;
    this.speedEl.style.setProperty('--sl-color', `#${new THREE.Color(color).getHexString()}`);
    this.speedEl.classList.remove('on');
    void this.speedEl.offsetWidth;
    this.speedEl.classList.add('on');
    clearTimeout(this._slT);
    this._slT = setTimeout(() => this.speedEl.classList.remove('on'), dur * 1000);
  }

  vignette(color = 0x000000, alpha = 0.55, dur = 1.2) {
    if (!this.vigEl) return;
    this.vigEl.style.setProperty('--vg-color', `#${new THREE.Color(color).getHexString()}`);
    this.vigEl.style.transition = 'opacity 0.15s';
    this.vigEl.style.opacity = String(alpha);
    clearTimeout(this._vgT);
    this._vgT = setTimeout(() => {
      this.vigEl.style.transition = 'opacity 0.6s';
      this.vigEl.style.opacity = '0';
    }, dur * 1000);
  }

  // ---------------- lights ----------------
  light(pos, color, intensity = 8, life = 0.4, distance = 30) {
    let slot = this.lights[0];
    for (const s of this.lights) {
      if (s.life >= s.max) {
        slot = s;
        break;
      }
      if (s.L.intensity < slot.L.intensity) slot = s;
    }
    slot.L.color.setHex(color);
    slot.L.position.copy(pos);
    slot.L.distance = distance;
    slot.peak = intensity;
    slot.L.intensity = intensity;
    slot.life = 0;
    slot.max = life;
  }

  // ---------------- scheduler (game-time, pauses with game) ----------------
  delay(sec, fn) {
    this.timers.push({ at: this.time + sec, fn });
  }

  // Generic timed effect: update(e, t01, dt) ; onEnd(e)
  add(e) {
    e.age = 0;
    e.life = e.life ?? 1;
    if (e.obj) this.group.add(e.obj);
    this.effects.push(e);
    return e;
  }

  kill(e) {
    e.age = e.life + 1;
  }

  // ---------------- particle helpers ----------------
  // Emits a burst. o: {count, frame, color, color2, speed, speedVar, up, spread(0..1 sphere vs. disk), size, size2,
  //  life, lifeVar, gravity, drag, smoke(bool), dir(Vector3 cone), cone(rad), radius(spawn radius), alpha, spin, orbit}
  burst(pos, o = {}) {
    const field = o.smoke ? this.smoke : this.glow;
    const n = Math.max(1, Math.round((o.count ?? 20) * this.density));
    _c0.set(o.color ?? 0xffffff);
    _c1.set(o.color2 ?? o.color ?? 0xffffff);
    const sp = o.speed ?? 6;
    const spv = o.speedVar ?? 0.5;
    const dir = o.dir;
    const cone = o.cone ?? Math.PI;
    const flat = o.flat ?? false;
    for (let k = 0; k < n; k++) {
      let vx;
      let vy;
      let vz;
      if (dir) {
        // random vector in cone around dir
        const a = Math.random() * Math.PI * 2;
        const c = Math.cos(Math.random() * cone);
        const s = Math.sqrt(1 - c * c);
        const up = Math.abs(dir.y) < 0.95 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
        const t1 = new THREE.Vector3().crossVectors(dir, up).normalize();
        const t2 = new THREE.Vector3().crossVectors(dir, t1);
        vx = dir.x * c + (t1.x * Math.cos(a) + t2.x * Math.sin(a)) * s;
        vy = dir.y * c + (t1.y * Math.cos(a) + t2.y * Math.sin(a)) * s;
        vz = dir.z * c + (t1.z * Math.cos(a) + t2.z * Math.sin(a)) * s;
      } else if (flat) {
        const a = Math.random() * Math.PI * 2;
        vx = Math.cos(a);
        vy = (o.up ?? 0.1) * Math.random();
        vz = Math.sin(a);
      } else {
        const u = Math.random() * 2 - 1;
        const a = Math.random() * Math.PI * 2;
        const s = Math.sqrt(1 - u * u);
        vx = s * Math.cos(a);
        vy = Math.abs(u) * (o.up ?? 0.6) + u * (1 - (o.up ?? 0.6));
        vz = s * Math.sin(a);
      }
      const spd = sp * (1 - spv + Math.random() * spv * 2);
      const rr = (o.radius ?? 0) * Math.sqrt(Math.random());
      const ra = Math.random() * Math.PI * 2;
      field.spawn({
        x: pos.x + Math.cos(ra) * rr,
        y: pos.y + (o.radiusY ?? 0) * Math.random(),
        z: pos.z + Math.sin(ra) * rr,
        vx: vx * spd,
        vy: vy * spd + (o.lift ?? 0),
        vz: vz * spd,
        life: (o.life ?? 0.7) * (1 - (o.lifeVar ?? 0.35) + Math.random() * (o.lifeVar ?? 0.35) * 2),
        size: (o.size ?? 1.2) * (0.7 + Math.random() * 0.6),
        size2: o.size2 ?? (o.size ?? 1.2) * 0.2,
        c0: _c0,
        c1: _c1,
        frame: o.frame ?? FRAME.glow,
        gravity: o.gravity ?? 0,
        drag: o.drag ?? 2,
        alpha: o.alpha ?? 1,
        spin: o.spin ?? (Math.random() - 0.5) * 2,
        orbit: o.orbit ? { cx: pos.x, cz: pos.z, w: o.orbit, inward: o.inward || 0 } : null
      });
    }
  }

  sparks(pos, o = {}) {
    const n = Math.max(1, Math.round((o.count ?? 16) * this.density));
    _c0.set(o.color ?? 0xffffff);
    const sp = o.speed ?? 18;
    for (let k = 0; k < n; k++) {
      let vx;
      let vy;
      let vz;
      if (o.dir) {
        const spread = o.spread ?? 0.5;
        vx = o.dir.x + (Math.random() - 0.5) * spread * 2;
        vy = o.dir.y + (Math.random() - 0.5) * spread * 2;
        vz = o.dir.z + (Math.random() - 0.5) * spread * 2;
        const l = Math.hypot(vx, vy, vz) || 1;
        vx /= l;
        vy /= l;
        vz /= l;
      } else {
        const u = Math.random() * 2 - 1;
        const a = Math.random() * Math.PI * 2;
        const s = Math.sqrt(1 - u * u);
        vx = s * Math.cos(a);
        vy = Math.abs(u) * (o.up ?? 0.5) + u * 0.5;
        vz = s * Math.sin(a);
      }
      const spd = sp * (0.45 + Math.random() * 0.9);
      this.streaks.spark(pos.x, pos.y, pos.z, vx * spd, vy * spd, vz * spd, _c0, {
        len: o.len ?? 0.045,
        life: (o.life ?? 0.45) * (0.6 + Math.random() * 0.8),
        width: o.width ?? 0.09,
        gravity: o.gravity ?? -14,
        drag: o.drag ?? 2.5
      });
    }
  }

  // Jagged lightning arc A -> B (core + glow + branches) built from streak segments
  lightning(a, b, color = 0x7dd3fc, o = {}) {
    const segs = o.segments ?? 10;
    const jitter = o.jitter ?? a.distanceTo(b) * 0.12;
    const w = o.width ?? 0.18;
    const life = o.life ?? 0.22;
    _c0.set(color);
    _c1.set(0xffffff);
    let prev = a.clone();
    const pts = [prev];
    for (let i = 1; i <= segs; i++) {
      const t = i / segs;
      const p = a.clone().lerp(b, t);
      if (i < segs) {
        p.x += (Math.random() - 0.5) * jitter * 2;
        p.y += (Math.random() - 0.5) * jitter * 2;
        p.z += (Math.random() - 0.5) * jitter * 2;
      }
      pts.push(p);
    }
    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[i - 1];
      const p1 = pts[i];
      this.streaks.segment(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z, _c0, { width: w * 3.2, life, alpha: 0.55, uniform: true });
      this.streaks.segment(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z, _c1, { width: w, life, alpha: 1, uniform: true });
      if (o.branches !== 0 && Math.random() < (o.branchChance ?? 0.3) && i < pts.length - 1) {
        const bl = a.distanceTo(b) * 0.25 * Math.random();
        const end = p1
          .clone()
          .add(new THREE.Vector3((Math.random() - 0.5) * bl * 2, (Math.random() - 0.6) * bl, (Math.random() - 0.5) * bl * 2));
        this.lightning(p1, end, color, { segments: 4, jitter: bl * 0.25, width: w * 0.55, life, branches: 0 });
      }
    }
  }

  // Ground shock ring decal (expanding)
  shockRing(pos, radius = 8, color = 0xffffff, life = 0.5, o = {}) {
    const mat = new THREE.MeshBasicMaterial({
      map: getTex('ring'),
      color,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      opacity: o.opacity ?? 1
    });
    const m = new THREE.Mesh(this.geo.ground, mat);
    m.position.set(pos.x, (o.y ?? Math.max(0.06, pos.y)) + 0.02, pos.z);
    if (o.tilt) m.rotation.x = o.tilt;
    if (o.vertical) {
      m.rotation.x = Math.PI / 2;
      if (o.facing) m.lookAt(m.position.clone().add(o.facing));
    }
    const r0 = o.r0 ?? radius * 0.1;
    return this.add({
      obj: m,
      life,
      update: (e, t) => {
        const k = 1 - Math.pow(1 - t, 3);
        const r = r0 + (radius - r0) * k;
        m.scale.set(r * 2, r * 2, r * 2);
        mat.opacity = (o.opacity ?? 1) * (1 - t);
      }
    });
  }

  // Expanding flash sphere (explosion core / impact bloom)
  flashSphere(pos, radius = 3, color = 0xffffff, life = 0.35, o = {}) {
    const mat = makeEnergyMaterial(color, { intensity: o.intensity ?? 2.2, speed: 4, freq: 3 });
    const m = new THREE.Mesh(this.geo.sphere, mat);
    m.position.copy(pos);
    return this.add({
      obj: m,
      life,
      update: (e, t, dt) => {
        mat.uniforms.uTime.value += dt;
        const k = 1 - Math.pow(1 - t, 2.5);
        m.scale.setScalar(Math.max(0.01, radius * (o.r0 ?? 0.25) + radius * (1 - (o.r0 ?? 0.25)) * k));
        mat.uniforms.uOpacity.value = 1 - t;
      }
    });
  }

  // Glowing ground crack decal (cratered fissures)
  crackDecal(pos, radius = 6, color = 0xf97316, life = 3) {
    const mat = new THREE.MeshBasicMaterial({
      map: getTex('crack'),
      color,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 1
    });
    const m = new THREE.Mesh(this.geo.ground, mat);
    m.position.set(pos.x, 0.05, pos.z);
    m.rotation.y = Math.random() * Math.PI * 2;
    m.scale.setScalar(radius * 2);
    const dark = new THREE.Mesh(
      this.geo.ground,
      new THREE.MeshBasicMaterial({ map: getTex('crack'), color: 0x000000, transparent: true, depthWrite: false, opacity: 0.7 })
    );
    dark.position.set(pos.x, 0.04, pos.z);
    dark.rotation.y = m.rotation.y;
    dark.scale.setScalar(radius * 2.15);
    const g = new THREE.Group();
    g.add(dark, m);
    return this.add({
      obj: g,
      life,
      update: (e, t) => {
        mat.opacity = t < 0.6 ? 1 : 1 - (t - 0.6) / 0.4;
        dark.material.opacity = 0.7 * (1 - t);
      }
    });
  }

  rocks(pos, count = 10, power = 10, scale = 1, o = {}) {
    const n = Math.max(2, Math.round(count * this.density));
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = (o.radius ?? 1) * Math.random();
      const p = new THREE.Vector3(pos.x + Math.cos(a) * r, Math.max(0.3, pos.y), pos.z + Math.sin(a) * r);
      const out = o.outward ?? 0.6;
      const v = new THREE.Vector3(
        Math.cos(a) * power * out * (0.5 + Math.random()),
        power * (0.6 + Math.random() * 0.8),
        Math.sin(a) * power * out * (0.5 + Math.random())
      );
      this.debris.spawn(p, v, scale * (0.35 + Math.random() * 0.9), o.life ?? 2.2);
    }
  }

  // ----- Composite: anime explosion (flash + fireball + smoke + sparks + ring + debris + crack + light) -----
  explosion(pos, scale = 1, palette = {}) {
    const core = palette.core ?? 0xffffff;
    const main = palette.main ?? 0xf97316;
    const dark = palette.dark ?? 0x7c2d12;
    const smokeC = palette.smoke ?? 0x2b2b2b;
    const p = pos.clone();
    this.flashSphere(p, 2.6 * scale, main, 0.32, { intensity: 2.6 });
    this.burst(p, { count: 34 * scale, frame: FRAME.flame, color: core, color2: main, speed: 9 * scale, size: 2.6 * scale, size2: 4.2 * scale, life: 0.55, drag: 3.2, lift: 2 });
    this.burst(p, { count: 22 * scale, frame: FRAME.glow, color: main, color2: dark, speed: 13 * scale, size: 1.8 * scale, size2: 0.4, life: 0.7, drag: 2.4 });
    if (palette.noSmoke !== true) {
      this.burst(p, { smoke: true, count: 18 * scale, frame: FRAME.smoke, color: smokeC, color2: 0x111111, speed: 4.5 * scale, size: 3 * scale, size2: 6.5 * scale, life: 1.6, drag: 1.6, lift: 2.2, alpha: 0.75 });
    }
    this.sparks(p, { count: 26 * scale, color: palette.spark ?? 0xfff1c1, speed: 26 * scale, life: 0.6 });
    this.shockRing(new THREE.Vector3(p.x, 0.08, p.z), 7.5 * scale, main, 0.5);
    this.shockRing(new THREE.Vector3(p.x, 0.1, p.z), 4.2 * scale, core, 0.3);
    if (p.y < 3.5 && palette.noRocks !== true) {
      this.rocks(new THREE.Vector3(p.x, 0.3, p.z), 7 * scale, 9 * Math.sqrt(scale), 0.9 * Math.sqrt(scale), { radius: 1.6 * scale });
      this.crackDecal(new THREE.Vector3(p.x, 0, p.z), 4.6 * scale, main, 2.6);
      this.burst(new THREE.Vector3(p.x, 0.3, p.z), { smoke: true, count: 14 * scale, frame: FRAME.smoke, color: 0x8a7b6a, color2: 0x3f3a35, speed: 10 * scale, flat: true, up: 0.15, size: 2.2 * scale, size2: 4.8 * scale, life: 1.1, drag: 3, alpha: 0.6 });
    }
    this.light(p.clone().add(new THREE.Vector3(0, 1.5, 0)), main, 14 * Math.sqrt(scale), 0.45, 26 * scale);
  }

  // Continuous emitter helper used by techniques: aura flames around an entity
  aura(pos, color, o = {}) {
    const r = o.radius ?? 0.8;
    const n = Math.max(1, Math.round((o.count ?? 3) * this.density));
    _c0.set(o.core ?? 0xffffff);
    _c1.set(color);
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2;
      this.glow.spawn({
        x: pos.x + Math.cos(a) * r * Math.random(),
        y: pos.y + (o.y0 ?? 0.1) + Math.random() * (o.h ?? 0.6),
        z: pos.z + Math.sin(a) * r * Math.random(),
        vx: (Math.random() - 0.5) * 0.6,
        vy: o.rise ?? 4.5,
        vz: (Math.random() - 0.5) * 0.6,
        life: o.life ?? 0.55,
        size: o.size ?? 1.3,
        size2: 0.15,
        c0: _c1,
        c1: _c1,
        frame: FRAME.flame,
        drag: 1.2,
        alpha: o.alpha ?? 0.9
      });
    }
  }

  update(dt) {
    this.time += dt;
    // scheduler
    for (let i = this.timers.length - 1; i >= 0; i--) {
      if (this.time >= this.timers[i].at) {
        const fn = this.timers[i].fn;
        this.timers.splice(i, 1);
        try {
          fn();
        } catch (err) {
          console.error('FX timer error', err);
        }
      }
    }
    // mesh effects
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      e.age += dt;
      const t = Math.min(1, e.age / e.life);
      if (e.update) {
        try {
          e.update(e, t, dt);
        } catch (err) {
          console.error('FX effect error', err);
          e.age = e.life + 1;
        }
      }
      if (e.age >= e.life) {
        if (e.onEnd) {
          try {
            e.onEnd(e);
          } catch (err) {
            console.error('FX end error', err);
          }
        }
        if (e.obj) {
          this.group.remove(e.obj);
          this.engine.disposeObject(e.obj);
        }
        this.effects.splice(i, 1);
      }
    }
    // lights
    for (const s of this.lights) {
      if (s.life < s.max) {
        s.life += dt;
        const k = Math.max(0, 1 - s.life / s.max);
        s.L.intensity = s.peak * k * k;
      } else {
        s.L.intensity = 0;
      }
    }
    // point-size scale for the particle shaders
    const cam = this.engine.camera;
    const h = this.engine.renderer.domElement.height || 720;
    const scale = h / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) * 0.5));
    this.glow.mat.uniforms.uScale.value = scale;
    this.smoke.mat.uniforms.uScale.value = scale;

    this.glow.update(dt);
    this.smoke.update(dt);
    this.streaks.update(dt);
    this.debris.update(dt);
  }

  clearAll() {
    for (const e of this.effects) {
      if (e.obj) {
        this.group.remove(e.obj);
        this.engine.disposeObject(e.obj);
      }
    }
    this.effects = [];
    this.timers = [];
    this.glow.clear();
    this.smoke.clear();
    this.streaks.clear();
    this.debris.clear();
    for (const s of this.lights) {
      s.life = s.max;
      s.L.intensity = 0;
    }
  }
}
