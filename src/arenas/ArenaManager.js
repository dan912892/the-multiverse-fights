// THE MULTIVERSE FIGHTS - 10 Multiverse Arenas with Distinct Lighting, Architecture & Destructible Props
import * as THREE from '../../vendor/three.module.js';

export const ARENAS_CATALOG = [
  {
    id: 'new_york',
    name: 'Nova York (Zona de Impacto)',
    universe: 'Marvel / DC',
    radius: 52,
    skyColor: 0x0f1b2d,
    fogColor: 0x152238,
    floorColor: 0x1e293b,
    gridColor: 0x38bdf8,
    sunColor: 0xfff7ed,
    rimColor: 0x38bdf8,
    propStyle: 'city',
    propColor: 0x334155,
    accentColor: 0xf59e0b,
    description: 'Avenidas devastadas por portais com arranha-céus, táxis e hidrantes destrutíveis.'
  },
  {
    id: 'futuristic_city',
    name: 'Neo-Metrópole 2099',
    universe: 'Sci-Fi Multiversal',
    radius: 54,
    skyColor: 0x06101f,
    fogColor: 0x08172e,
    floorColor: 0x0f172a,
    gridColor: 0x06b6d4,
    sunColor: 0xe0f2fe,
    rimColor: 0x22d3ee,
    propStyle: 'cyber',
    propColor: 0x1e293b,
    accentColor: 0x06b6d4,
    description: 'Torres holográficas e reatores de plasma sobre plataformas suspensas.'
  },
  {
    id: 'destroyed_planet',
    name: 'Planeta Destruído',
    universe: 'Dragon Ball / Cósmico',
    radius: 55,
    skyColor: 0x1f0a07,
    fogColor: 0x2b0f0a,
    floorColor: 0x3b1d14,
    gridColor: 0xf97316,
    sunColor: 0xfb923c,
    rimColor: 0xef4444,
    propStyle: 'volcanic',
    propColor: 0x451a03,
    accentColor: 0xf97316,
    description: 'Núcleo planetário instável com fissuras de magma e rochas vulcânicas.'
  },
  {
    id: 'namek',
    name: 'Namekusei',
    universe: 'Dragon Ball',
    radius: 56,
    skyColor: 0x134e4a,
    fogColor: 0x115e59,
    floorColor: 0x15803d,
    gridColor: 0x4ade80,
    sunColor: 0xfef9c3,
    rimColor: 0x2dd4bf,
    propStyle: 'namek',
    propColor: 0x166534,
    accentColor: 0x38bdf8,
    description: 'Colinas esverdeadas sob três sóis, árvores ajisa e formações rochosas azuis.'
  },
  {
    id: 'konoha',
    name: 'Vila Oculta da Folha (Konoha)',
    universe: 'Naruto',
    radius: 52,
    skyColor: 0x1e3a5f,
    fogColor: 0x1e3a5f,
    floorColor: 0x785c3a,
    gridColor: 0xf59e0b,
    sunColor: 0xffedd5,
    rimColor: 0xf97316,
    propStyle: 'shinobi',
    propColor: 0x991b1b,
    accentColor: 0x22c55e,
    description: 'Pátio central shinobi cercado por pavilhões tradicionais e monumentos Hokage.'
  },
  {
    id: 'marineford',
    name: 'Praça de Marineford',
    universe: 'One Piece',
    radius: 56,
    skyColor: 0x0c4a6e,
    fogColor: 0x075985,
    floorColor: 0x94a3b8,
    gridColor: 0x0284c7,
    sunColor: 0xffffff,
    rimColor: 0x38bdf8,
    propStyle: 'fortress',
    propColor: 0xe2e8f0,
    accentColor: 0x1d4ed8,
    description: 'Fortaleza naval cercada por muralhas de gelo gigantes e canhões de batalha.'
  },
  {
    id: 'demon_dimension',
    name: 'Castelo do Infinito / Dimensão Demoníaca',
    universe: 'Demon Slayer / Jujutsu Kaisen',
    radius: 50,
    skyColor: 0x18070b,
    fogColor: 0x230a10,
    floorColor: 0x3f1d1d,
    gridColor: 0xef4444,
    sunColor: 0xfca5a5,
    rimColor: 0xdc2626,
    propStyle: 'shrine',
    propColor: 0x450a0a,
    accentColor: 0xf59e0b,
    description: 'Pilares flutuantes, lanternas carmesim e estruturas invertidas sob gravidade distorcida.'
  },
  {
    id: 'celestial_arena',
    name: 'Arena Celestial dos Deuses',
    universe: 'Torneio do Poder / Olímpico',
    radius: 52,
    skyColor: 0x172554,
    fogColor: 0x1e3a8a,
    floorColor: 0xdbeafe,
    gridColor: 0xfbbf24,
    sunColor: 0xfffbeb,
    rimColor: 0xfacc15,
    propStyle: 'temple',
    propColor: 0xf8fafc,
    accentColor: 0xf59e0b,
    description: 'Coliseu de mármore sagrado suspenso acima das nuvens douradas.'
  },
  {
    id: 'cosmic_world',
    name: 'Mundo Cósmico (Borda do Vazio)',
    universe: 'Cósmico',
    radius: 56,
    skyColor: 0x030712,
    fogColor: 0x030712,
    floorColor: 0x111827,
    gridColor: 0x22d3ee,
    sunColor: 0xe0f2fe,
    rimColor: 0x38bdf8,
    propStyle: 'crystal',
    propColor: 0x0e7490,
    accentColor: 0xfacc15,
    description: 'Asteroide cristalino orbitando um buraco negro supermassivo.'
  },
  {
    id: 'multiverse_nexus',
    name: 'Nexus da Dimensão Multiversal',
    universe: 'The Multiverse Fights',
    radius: 58,
    skyColor: 0x070b19,
    fogColor: 0x0b1124,
    floorColor: 0x172033,
    gridColor: 0x38bdf8,
    sunColor: 0xf8fafc,
    rimColor: 0xf59e0b,
    propStyle: 'nexus',
    propColor: 0x1e293b,
    accentColor: 0x38bdf8,
    description: 'Epicentro da ruptura dimensional onde fragmentos de todos os universos colidem.'
  }
];

export class ArenaManager {
  constructor(engine) {
    this.engine = engine;
    this.currentArena = null;
    this.group = new THREE.Group();
    this.engine.scene.add(this.group);
    this.destructibles = [];
    this.portals = [];
  }

  getArenaById(id) {
    return ARENAS_CATALOG.find((a) => a.id === id) || ARENAS_CATALOG[0];
  }

  loadArena(arenaId) {
    // Clean up existing arena objects cleanly
    this.engine.disposeObject(this.group);
    while (this.group.children.length > 0) {
      this.group.remove(this.group.children[0]);
    }
    this.destructibles = [];
    this.portals = [];

    const arena = this.getArenaById(arenaId);
    this.currentArena = arena;

    // Update sky, fog & lighting
    this.engine.scene.background.setHex(arena.skyColor);
    this.engine.scene.fog.color.setHex(arena.fogColor);
    this.engine.sunLight.color.setHex(arena.sunColor);
    this.engine.rimLight.color.setHex(arena.rimColor);

    // Main Arena Floor Platform
    const floorGeo = new THREE.CylinderGeometry(arena.radius, arena.radius * 0.94, 2.2, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: arena.floorColor,
      roughness: 0.72,
      metalness: 0.18
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -1.1;
    floor.receiveShadow = true;
    this.group.add(floor);

    // Concentric Combat Ring Markings
    [12, 26, arena.radius - 1.5].forEach((r, idx) => {
      const ringGeo = new THREE.RingGeometry(r - 0.25, r, 64);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: arena.gridColor,
        transparent: true,
        opacity: idx === 2 ? 0.55 : 0.24,
        side: THREE.DoubleSide
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = 0.02;
      this.group.add(ring);
    });

    // Outer Backdrop Scenery (Buildings / Mountains / Pillars / Asteroids)
    this._buildPerimeterScenery(arena);

    // Destructible Arena Elements (Crates, Cars, Crystals, Pillars, boulders)
    this._spawnDestructibles(arena);

    // Ambient Floating Rifts / Stars
    this._buildSkyElements(arena);

    return arena;
  }

  _buildPerimeterScenery(arena) {
    const count = 18;
    const outerR = arena.radius + 10;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2;
      const x = Math.cos(ang) * (outerR + (i % 3) * 5);
      const z = Math.sin(ang) * (outerR + (i % 3) * 5);
      const h = 12 + ((i * 7) % 20);

      let geo;
      if (arena.propStyle === 'volcanic' || arena.propStyle === 'namek') {
        geo = new THREE.ConeGeometry(5 + (i % 4), h, 7);
      } else if (arena.propStyle === 'crystal' || arena.propStyle === 'nexus') {
        geo = new THREE.OctahedronGeometry(4.5 + (i % 3), 0);
      } else {
        geo = new THREE.BoxGeometry(6 + (i % 4), h, 6 + (i % 3));
      }

      const mat = new THREE.MeshStandardMaterial({
        color: arena.propColor,
        roughness: 0.65,
        metalness: arena.propStyle === 'cyber' ? 0.75 : 0.2
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, arena.propStyle === 'crystal' ? 6 + (i % 8) : h * 0.42, z);
      mesh.lookAt(0, mesh.position.y, 0);
      this.group.add(mesh);

      // Glowing accent strip
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, h * 0.65, 0.35),
        new THREE.MeshBasicMaterial({ color: arena.accentColor })
      );
      strip.position.set(x * 0.93, h * 0.45, z * 0.93);
      strip.lookAt(0, strip.position.y, 0);
      this.group.add(strip);
    }
  }

  _spawnDestructibles(arena) {
    const maxCount = this.engine.quality.destructibles || 14;
    for (let i = 0; i < maxCount; i++) {
      const ang = (i / maxCount) * Math.PI * 2 + (i % 2) * 0.25;
      const dist = 14 + ((i * 9) % Math.max(12, arena.radius - 20));
      const x = Math.cos(ang) * dist;
      const z = Math.sin(ang) * dist;

      let mesh;
      let hp = 85;
      let radius = 1.4;

      if (arena.propStyle === 'city' || arena.propStyle === 'cyber') {
        // Vehicle / Tech container
        const g = new THREE.BoxGeometry(2.6, 1.35, 1.45);
        const m = new THREE.MeshStandardMaterial({
          color: i % 2 === 0 ? arena.accentColor : arena.propColor,
          metalness: 0.55,
          roughness: 0.35
        });
        mesh = new THREE.Mesh(g, m);
        mesh.position.set(x, 0.68, z);
        radius = 1.5;
      } else if (arena.propStyle === 'crystal' || arena.propStyle === 'nexus') {
        const g = new THREE.OctahedronGeometry(1.35, 0);
        const m = new THREE.MeshStandardMaterial({
          color: arena.accentColor,
          emissive: arena.accentColor,
          emissiveIntensity: 0.35,
          roughness: 0.2
        });
        mesh = new THREE.Mesh(g, m);
        mesh.position.set(x, 1.35, z);
      } else {
        // Stone Pillar / Boulder
        const isPillar = i % 3 === 0;
        const g = isPillar
          ? new THREE.CylinderGeometry(0.85, 0.95, 3.6, 10)
          : new THREE.DodecahedronGeometry(1.25, 0);
        const m = new THREE.MeshStandardMaterial({
          color: arena.propColor,
          roughness: 0.8
        });
        mesh = new THREE.Mesh(g, m);
        mesh.position.set(x, isPillar ? 1.8 : 1.1, z);
        hp = isPillar ? 130 : 80;
      }

      mesh.rotation.y = ang * 1.7;
      mesh.castShadow = this.engine.quality.shadows;
      mesh.receiveShadow = true;
      this.group.add(mesh);

      this.destructibles.push({
        mesh,
        position: mesh.position,
        radius,
        hp,
        maxHp: hp,
        color: arena.accentColor,
        destroyed: false
      });
    }
  }

  _buildSkyElements(arena) {
    // Dimensional Sky Rings / Moons
    const ringGeo = new THREE.TorusGeometry(28, 0.45, 10, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: arena.gridColor,
      transparent: true,
      opacity: 0.35
    });
    const skyRing = new THREE.Mesh(ringGeo, ringMat);
    skyRing.position.set(0, 44, -45);
    skyRing.rotation.x = 0.65;
    this.group.add(skyRing);
    this.skyRing = skyRing;
  }

  // Spawn an active Multiverse Invasion Portal on the arena perimeter
  spawnInvasionPortal(pos, color = 0x38bdf8) {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.85, 0.16, 10, 28),
      new THREE.MeshBasicMaterial({ color })
    );
    const core = new THREE.Mesh(
      new THREE.CircleGeometry(1.78, 24),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide
      })
    );
    g.add(ring, core);
    g.position.set(pos.x, 2.0, pos.z);
    g.lookAt(0, 2.0, 0);
    this.group.add(g);
    const portal = { mesh: g, life: 4.5 };
    this.portals.push(portal);
    return portal;
  }

  damageDestructiblesInRadius(center, radius, damage, particles, audio) {
    let broken = 0;
    for (let i = 0; i < this.destructibles.length; i++) {
      const d = this.destructibles[i];
      if (d.destroyed) continue;
      const dist = d.position.distanceTo(center);
      if (dist <= radius + d.radius) {
        d.hp -= damage;
        // Shake prop slightly
        d.mesh.position.x += (Math.random() - 0.5) * 0.16;
        d.mesh.position.z += (Math.random() - 0.5) * 0.16;
        if (d.hp <= 0) {
          d.destroyed = true;
          d.mesh.visible = false;
          broken++;
          if (particles) {
            particles.burst(d.position, d.color, 14, 9, 1.15, 'box', -14);
          }
          if (audio) audio.playExplosion(0.65);
        }
      }
    }
    return broken;
  }

  clampToArena(pos, margin = 1.6) {
    if (!this.currentArena) return;
    const maxR = this.currentArena.radius - margin;
    const r = Math.hypot(pos.x, pos.z);
    if (r > maxR) {
      const s = maxR / r;
      pos.x *= s;
      pos.z *= s;
    }
  }

  update(dt) {
    if (this.skyRing) {
      this.skyRing.rotation.z += dt * 0.18;
    }
    for (let i = this.portals.length - 1; i >= 0; i--) {
      const p = this.portals[i];
      p.life -= dt;
      p.mesh.rotation.z += dt * 3.2;
      if (p.life < 0.6) {
        p.mesh.scale.setScalar(Math.max(0.01, p.life / 0.6));
      }
      if (p.life <= 0) {
        this.group.remove(p.mesh);
        this.engine.disposeObject(p.mesh);
        this.portals.splice(i, 1);
      }
    }
  }
}
