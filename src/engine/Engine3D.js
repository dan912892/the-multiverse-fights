// THE MULTIVERSE FIGHTS - Engine Core, Quality Profiles, Object Pools & Spatial Hash
import * as THREE from '../../vendor/three.module.js';
import { EffectComposer } from '../../vendor/addons/EffectComposer.js';
import { RenderPass } from '../../vendor/addons/RenderPass.js';
import { UnrealBloomPass } from '../../vendor/addons/UnrealBloomPass.js';
import { OutputPass } from '../../vendor/addons/OutputPass.js';

export const QUALITY_PROFILES = {
  low: {
    id: 'low',
    bloom: false,
    bloomScale: 0.0,
    label: 'Baixa (Android Básico)',
    pixelRatioMax: 1.0,
    shadows: false,
    shadowMapSize: 512,
    particleScale: 0.35,
    maxParticles: 90,
    maxEnemies: 10,
    lodDistance: 22,
    destructibles: 8,
    targetFps: 30
  },
  medium: {
    id: 'medium',
    bloom: true,
    bloomScale: 0.5,
    label: 'Média (Android Intermediário)',
    pixelRatioMax: 1.35,
    shadows: true,
    shadowMapSize: 1024,
    particleScale: 0.65,
    maxParticles: 180,
    maxEnemies: 18,
    lodDistance: 36,
    destructibles: 14,
    targetFps: 60
  },
  high: {
    id: 'high',
    bloom: true,
    bloomScale: 0.6,
    label: 'Alta',
    pixelRatioMax: 1.75,
    shadows: true,
    shadowMapSize: 1536,
    particleScale: 1.0,
    maxParticles: 320,
    maxEnemies: 26,
    lodDistance: 55,
    destructibles: 22,
    targetFps: 60
  },
  ultra: {
    id: 'ultra',
    bloom: true,
    bloomScale: 0.75,
    label: 'Ultra',
    pixelRatioMax: 2.0,
    shadows: true,
    shadowMapSize: 2048,
    particleScale: 1.35,
    maxParticles: 460,
    maxEnemies: 36,
    lodDistance: 80,
    destructibles: 30,
    targetFps: 60
  }
};

export class SpatialHash {
  constructor(cellSize = 6) {
    this.cellSize = cellSize;
    this.cells = new Map();
  }

  clear() {
    this.cells.clear();
  }

  _key(cx, cz) {
    return `${cx},${cz}`;
  }

  insert(entity) {
    if (!entity || entity.dead) return;
    const cx = Math.floor(entity.position.x / this.cellSize);
    const cz = Math.floor(entity.position.z / this.cellSize);
    const k = this._key(cx, cz);
    let bucket = this.cells.get(k);
    if (!bucket) {
      bucket = [];
      this.cells.set(k, bucket);
    }
    bucket.push(entity);
  }

  queryRadius(pos, radius) {
    const results = [];
    const minX = Math.floor((pos.x - radius) / this.cellSize);
    const maxX = Math.floor((pos.x + radius) / this.cellSize);
    const minZ = Math.floor((pos.z - radius) / this.cellSize);
    const maxZ = Math.floor((pos.z + radius) / this.cellSize);
    const rSq = (radius + 2.5) * (radius + 2.5);

    for (let cx = minX; cx <= maxX; cx++) {
      for (let cz = minZ; cz <= maxZ; cz++) {
        const bucket = this.cells.get(this._key(cx, cz));
        if (!bucket) continue;
        for (let i = 0; i < bucket.length; i++) {
          const e = bucket[i];
          if (e.dead) continue;
          const dx = e.position.x - pos.x;
          const dy = (e.position.y + e.height * 0.5) - pos.y;
          const dz = e.position.z - pos.z;
          if (dx * dx + dy * dy + dz * dz <= rSq) {
            results.push(e);
          }
        }
      }
    }
    return results;
  }
}

export class ParticlePool {
  constructor(scene, maxCount = 460) {
    this.scene = scene;
    this.maxCount = maxCount;
    this.activeCount = 0;
    this.items = [];

    const sphereGeo = new THREE.IcosahedronGeometry(0.22, 1);
    const ringGeo = new THREE.RingGeometry(0.65, 1.0, 24);
    ringGeo.rotateX(-Math.PI / 2);
    const boxGeo = new THREE.BoxGeometry(0.26, 0.26, 0.26);

    this.geos = { sphere: sphereGeo, ring: ringGeo, box: boxGeo };

    for (let i = 0; i < maxCount; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.visible = false;
      mesh.frustumCulled = true;
      scene.add(mesh);
      this.items.push({
        mesh,
        mat,
        active: false,
        life: 0,
        maxLife: 1,
        vx: 0,
        vy: 0,
        vz: 0,
        gravity: 0,
        scaleStart: 1,
        scaleEnd: 0.1,
        spin: 0,
        kind: 'sphere'
      });
    }
  }

  spawn(opts) {
    // Find inactive slot
    let slot = null;
    for (let i = 0; i < this.items.length; i++) {
      if (!this.items[i].active) {
        slot = this.items[i];
        break;
      }
    }
    if (!slot) return null;

    const kind = opts.kind || 'sphere';
    slot.mesh.geometry = this.geos[kind] || this.geos.sphere;
    slot.kind = kind;
    slot.active = true;
    slot.life = 0;
    slot.maxLife = opts.life || 0.45;
    slot.vx = opts.vx || 0;
    slot.vy = opts.vy || 0;
    slot.vz = opts.vz || 0;
    slot.gravity = opts.gravity !== undefined ? opts.gravity : 0;
    slot.scaleStart = opts.scaleStart !== undefined ? opts.scaleStart : 1;
    slot.scaleEnd = opts.scaleEnd !== undefined ? opts.scaleEnd : 0.05;
    slot.spin = opts.spin || 0;

    slot.mat.color.setHex(opts.color !== undefined ? opts.color : 0x38bdf8);
    slot.mat.opacity = opts.opacity !== undefined ? opts.opacity : 0.9;
    slot.mesh.position.set(opts.x || 0, opts.y || 0.5, opts.z || 0);
    slot.mesh.scale.setScalar(slot.scaleStart);
    slot.mesh.rotation.set(
      opts.rx || 0,
      opts.ry || Math.random() * Math.PI * 2,
      opts.rz || 0
    );
    slot.mesh.visible = true;
    this.activeCount++;
    return slot;
  }

  burst(pos, color, count = 12, speed = 7, scale = 1, kind = 'sphere', gravity = -8) {
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const spd = speed * (0.35 + Math.random() * 0.85);
      this.spawn({
        kind,
        color,
        x: pos.x + (Math.random() - 0.5) * 0.35,
        y: pos.y + (Math.random() - 0.5) * 0.35,
        z: pos.z + (Math.random() - 0.5) * 0.35,
        vx: Math.sin(phi) * Math.cos(theta) * spd,
        vy: Math.abs(Math.cos(phi)) * spd * 0.85 + 1.2,
        vz: Math.sin(phi) * Math.sin(theta) * spd,
        gravity,
        life: 0.28 + Math.random() * 0.34,
        scaleStart: scale * (0.7 + Math.random() * 0.65),
        scaleEnd: 0.04,
        spin: (Math.random() - 0.5) * 8
      });
    }
  }

  shockwave(pos, color = 0x38bdf8, radiusEnd = 6, life = 0.42) {
    this.spawn({
      kind: 'ring',
      color,
      x: pos.x,
      y: Math.max(0.08, pos.y),
      z: pos.z,
      vx: 0,
      vy: 0.1,
      vz: 0,
      gravity: 0,
      life,
      scaleStart: 0.4,
      scaleEnd: radiusEnd,
      opacity: 0.92
    });
  }

  update(dt) {
    let active = 0;
    for (let i = 0; i < this.items.length; i++) {
      const p = this.items[i];
      if (!p.active) continue;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      active++;
      const t = p.life / p.maxLife;
      p.vy += p.gravity * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      if (p.mesh.position.y < 0.05 && p.kind !== 'ring') {
        p.mesh.position.y = 0.05;
        p.vy *= -0.35;
      }
      const s = p.scaleStart + (p.scaleEnd - p.scaleStart) * t;
      p.mesh.scale.setScalar(Math.max(0.01, s));
      if (p.spin) {
        p.mesh.rotation.x += p.spin * dt;
        p.mesh.rotation.y += p.spin * dt;
      }
      p.mat.opacity = (1 - t) * 0.9;
    }
    this.activeCount = active;
  }

  clearAll() {
    for (let i = 0; i < this.items.length; i++) {
      this.items[i].active = false;
      this.items[i].mesh.visible = false;
    }
    this.activeCount = 0;
  }
}

export class Engine3D {
  constructor(canvas) {
    this.canvas = canvas;
    const isMobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
    this.quality = isMobile ? QUALITY_PROFILES.medium : QUALITY_PROFILES.high;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      powerPreference: 'high-performance'
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.28;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x090d16);
    this.scene.fog = new THREE.FogExp2(0x090d16, 0.0072);

    this.camera = new THREE.PerspectiveCamera(
      62,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.15,
      260
    );
    this.camera.position.set(0, 7, 14);

    // Lighting rig
    this.ambientLight = new THREE.HemisphereLight(0xe2e8f0, 0x334155, 1.15);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight(0xfff7ed, 1.65);
    this.sunLight.position.set(28, 46, 24);
    this.sunLight.shadow.camera.near = 1;
    this.sunLight.shadow.camera.far = 140;
    const d = 42;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0006;
    this.scene.add(this.sunLight);

    this.rimLight = new THREE.DirectionalLight(0x38bdf8, 0.65);
    this.rimLight.position.set(-24, 18, -26);
    this.scene.add(this.rimLight);

    this.particles = new ParticlePool(this.scene, 460);
    this.spatialHash = new SpatialHash(6);

    // Preview renderer for 3D character showcase on selection screen
    this.previewScene = new THREE.Scene();
    this.previewCamera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    this.previewCamera.position.set(0, 1.55, 4.4);
    this.previewCamera.lookAt(0, 1.15, 0);
    const pAmb = new THREE.HemisphereLight(0xe2e8f0, 0x0f172a, 1.1);
    const pKey = new THREE.DirectionalLight(0xffffff, 1.8);
    pKey.position.set(4, 7, 6);
    const pRim = new THREE.DirectionalLight(0x38bdf8, 1.1);
    pRim.position.set(-4, 3, -5);
    this.previewScene.add(pAmb, pKey, pRim);

    // Pedestal in preview scene
    const pedGeo = new THREE.CylinderGeometry(1.25, 1.45, 0.18, 32);
    const pedMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.7,
      roughness: 0.25,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.18
    });
    this.previewPedestal = new THREE.Mesh(pedGeo, pedMat);
    this.previewPedestal.position.y = -0.09;
    this.previewScene.add(this.previewPedestal);

    this.fps = 60;
    this._fpsFrames = 0;
    this._fpsAccum = 0;
    this.pausedForVisibility = false;

    // V5 (Opus): HDR bloom post-processing so every power truly GLOWS like an anime / Blox Fruits effect
    this.bloomEnabled = true;
    this.composer = null;
    this.bloomPass = null;
    try {
      this.composer = new EffectComposer(this.renderer);
      this.renderPass = new RenderPass(this.scene, this.camera);
      this.bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.85, 0.55, 0.82);
      this.outputPass = new OutputPass();
      this.composer.addPass(this.renderPass);
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(this.outputPass);
    } catch (err) {
      console.warn('Bloom indisponível, renderização direta.', err);
      this.composer = null;
    }

    this.applyQuality(this.quality.id);
    this.handleResize();

    window.addEventListener('resize', () => this.handleResize());
    document.addEventListener('visibilitychange', () => {
      this.pausedForVisibility = document.hidden;
    });
  }

  applyQuality(profileId) {
    const q = QUALITY_PROFILES[profileId] || QUALITY_PROFILES.medium;
    this.quality = q;
    const pr = Math.min(window.devicePixelRatio || 1, q.pixelRatioMax);
    this.renderer.setPixelRatio(pr);
    this.renderer.shadowMap.enabled = q.shadows;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.sunLight.castShadow = q.shadows;
    if (q.shadows) {
      this.sunLight.shadow.mapSize.set(q.shadowMapSize, q.shadowMapSize);
      if (this.sunLight.shadow.map) {
        this.sunLight.shadow.map.dispose();
        this.sunLight.shadow.map = null;
      }
    }
    this.bloomEnabled = Boolean(q.bloom) && Boolean(this.composer);
    if (this.composer) this.handleResize();
  }

  // Single render entry point (bloom when available, plain render otherwise)
  render() {
    if (this.bloomEnabled && this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  setLightingPreset(preset) {
    const presets = {
      default: { bg: 0x090d16, sun: 0xfff7ed, sunInt: 1.65, ambInt: 0.85, rim: 0x38bdf8 },
      noon: { bg: 0x38bdf8, sun: 0xffffff, sunInt: 2.1, ambInt: 1.15, rim: 0xfef08a },
      sunset: { bg: 0x2a1215, sun: 0xf97316, sunInt: 1.9, ambInt: 0.75, rim: 0xfb7185 },
      cosmic: { bg: 0x050814, sun: 0xe0f2fe, sunInt: 1.5, ambInt: 0.7, rim: 0x22d3ee },
      inferno: { bg: 0x1c0808, sun: 0xef4444, sunInt: 1.85, ambInt: 0.65, rim: 0xf59e0b }
    };
    const p = presets[preset] || presets.default;
    this.scene.background.setHex(p.bg);
    if (this.scene.fog) this.scene.fog.color.setHex(p.bg);
    this.sunLight.color.setHex(p.sun);
    this.sunLight.intensity = p.sunInt;
    this.ambientLight.intensity = p.ambInt;
    this.rimLight.color.setHex(p.rim);
  }

  handleResize() {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    if (this.composer) {
      const pr = this.renderer.getPixelRatio();
      this.composer.setPixelRatio(pr);
      this.composer.setSize(w, h);
      const bs = this.quality?.bloomScale || 0.5;
      if (this.bloomPass) this.bloomPass.resolution.set(Math.round(w * bs), Math.round(h * bs));
    }
  }

  updateMetrics(rawDt) {
    this._fpsFrames++;
    this._fpsAccum += rawDt;
    if (this._fpsAccum >= 0.5) {
      this.fps = Math.round(this._fpsFrames / this._fpsAccum);
      this._fpsFrames = 0;
      this._fpsAccum = 0;
    }
  }

  disposeObject(obj) {
    if (!obj) return;
    obj.traverse((child) => {
      if (child.geometry && !child.userData.sharedGeo) {
        child.geometry.dispose();
      }
      if (child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => !m.userData?.sharedMat && m.dispose());
        } else if (!child.material.userData?.sharedMat) {
          child.material.dispose();
        }
      }
    });
  }
}
