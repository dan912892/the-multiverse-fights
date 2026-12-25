// THE MULTIVERSE FIGHTS - V4 "Blox Fruits / Anime Battlegrounds" High-Impact 3D VFX Engine
// Replaces small generic spheres with massive, unmistakable anime spectacle:
// - Real 3D Jagged Branched Lightning Bolts (Chidori, Haki, Thunder, SSJ2 Sparks)
// - Ground Craters with 3D Upheaved Rock Chunks & Glowing Magma/Energy Fissure Cracks
// - Giant 3D Rasenshuriken Wind-Blades, Hollow Purple Dual-Orb Fusion, Serpentine Elemental Dragons,
//   Colossal Sky-Falling Meteors, Giant 3D God Fists (Bajrang Gun / Buddha), Accretion Black Holes,
//   Glacier Crystal Spikes, and Tornado Slash Hurricanes!
import * as THREE from '../../vendor/three.module.js';

export class AnimeVFXEngine {
  constructor(engine) {
    this.engine = engine;
    this.scene = engine.scene;
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.effects = [];

    // Shared high-efficiency geometries for massive anime VFX
    this.geos = {
      rock: new THREE.DodecahedronGeometry(0.65, 0),
      crystal: new THREE.ConeGeometry(0.65, 3.2, 5),
      crackLine: new THREE.PlaneGeometry(0.32, 1.0),
      ringWide: new THREE.RingGeometry(0.72, 1.0, 36),
      tornadoCone: new THREE.CylinderGeometry(3.4, 0.7, 7.5, 20, 4, true),
      slashCrescent: new THREE.TorusGeometry(1.6, 0.14, 8, 24, Math.PI * 1.05),
      windBlade: new THREE.BoxGeometry(3.8, 0.08, 0.85),
      fistMain: new THREE.SphereGeometry(2.4, 18, 16),
      fistKnuckle: new THREE.SphereGeometry(0.75, 12, 10),
      meteorRock: new THREE.IcosahedronGeometry(3.2, 1),
      dragonSeg: new THREE.SphereGeometry(0.95, 14, 12),
      dragonJaw: new THREE.ConeGeometry(1.15, 2.2, 8)
    };
    this.geos.crackLine.rotateX(-Math.PI / 2);
    this.geos.ringWide.rotateX(-Math.PI / 2);
    Object.values(this.geos).forEach((g) => {
      g.userData = { sharedGeo: true };
    });
  }

  clearAll() {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const fx = this.effects[i];
      this.group.remove(fx.root);
      this._disposeFx(fx.root);
    }
    this.effects = [];
  }

  _disposeFx(obj) {
    obj.traverse((c) => {
      if (c.geometry && !c.geometry.userData?.sharedGeo) c.geometry.dispose();
      if (c.material) {
        if (Array.isArray(c.material)) c.material.forEach((m) => m.dispose());
        else c.material.dispose();
      }
    });
  }

  // 1. REAL 3D JAGGED LIGHTNING BOLTS (Point A -> Point B or Sky -> Ground or Radial Haki Burst!)
  spawnLightningBolt(start, end, color = 0x38bdf8, thickness = 0.14, life = 0.28, branches = 2) {
    const root = new THREE.Group();
    const buildJag = (pA, pB, segs, jitter, rad) => {
      const pts = [pA.clone()];
      for (let i = 1; i < segs; i++) {
        const t = i / segs;
        const p = pA.clone().lerp(pB, t);
        p.x += (Math.random() - 0.5) * jitter;
        p.y += (Math.random() - 0.5) * jitter * 0.7;
        p.z += (Math.random() - 0.5) * jitter;
        pts.push(p);
      }
      pts.push(pB.clone());
      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeGeo = new THREE.TubeGeometry(curve, segs * 2, rad, 6, false);
      const outerMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending
      });
      const coreGeo = new THREE.TubeGeometry(curve, segs * 2, rad * 0.45, 5, false);
      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      root.add(new THREE.Mesh(tubeGeo, outerMat), new THREE.Mesh(coreGeo, coreMat));
      return pts;
    };

    const dist = start.distanceTo(end);
    const mainPts = buildJag(start, end, Math.max(6, Math.min(14, Math.round(dist * 0.7))), Math.min(2.2, dist * 0.14), thickness);

    for (let b = 0; b < branches; b++) {
      const pick = mainPts[Math.floor(mainPts.length * (0.3 + Math.random() * 0.45))];
      if (!pick) continue;
      const bEnd = pick.clone().add(
        new THREE.Vector3(
          (Math.random() - 0.5) * 4.5,
          -Math.random() * 2.5,
          (Math.random() - 0.5) * 4.5
        )
      );
      buildJag(pick, bEnd, 4, 0.85, thickness * 0.55);
    }

    this.group.add(root);
    this.effects.push({ kind: 'fade', root, life: 0, maxLife: life });
  }

  // Radial Conqueror's Haki / Bio-Lightning Burst around a center point!
  spawnRadialLightning(center, radius = 8, color = 0xef4444, count = 7, life = 0.34) {
    const c = center.clone().add(new THREE.Vector3(0, 1.0, 0));
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const end = new THREE.Vector3(
        center.x + Math.cos(ang) * radius,
        0.15 + Math.random() * 2.4,
        center.z + Math.sin(ang) * radius
      );
      this.spawnLightningBolt(c, end, color, 0.13, life, 1);
    }
  }

  // 2. BLOX-FRUITS STYLE 3D GROUND CRATER + UPHEAVED ROCK RING + GLOWING ENERGY CRACKS!
  spawnGroundCrater(center, radius = 7.5, glowColor = 0xf97316, duration = 2.4) {
    const root = new THREE.Group();
    root.position.set(center.x, 0.03, center.z);

    // Glowing molten/energy core ring on floor
    const ringMat = new THREE.MeshBasicMaterial({
      color: glowColor,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const innerDisc = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.42, 24), ringMat);
    innerDisc.rotateX(-Math.PI / 2);
    const outerRing = new THREE.Mesh(this.geos.ringWide, ringMat);
    outerRing.scale.setScalar(radius);
    root.add(innerDisc, outerRing);

    // Radiant jagged fissure lines cracking outwards
    const crackCount = Math.min(12, Math.max(6, Math.round(radius * 1.1)));
    for (let i = 0; i < crackCount; i++) {
      const ang = (i / crackCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const crack = new THREE.Mesh(this.geos.crackLine, ringMat);
      const len = radius * (0.75 + Math.random() * 0.45);
      crack.scale.set(0.7 + Math.random() * 0.8, 1, len);
      crack.rotation.y = -ang;
      crack.position.set(Math.sin(ang) * len * 0.5, 0.01, Math.cos(ang) * len * 0.5);
      root.add(crack);
    }

    // Ring of tilted 3D shattered rock slabs around the crater rim!
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.82,
      emissive: glowColor,
      emissiveIntensity: 0.22
    });
    const rockCount = Math.min(14, Math.max(7, Math.round(radius * 1.3)));
    for (let i = 0; i < rockCount; i++) {
      const ang = (i / rockCount) * Math.PI * 2;
      const rMesh = new THREE.Mesh(this.geos.rock, rockMat);
      const dist = radius * (0.85 + Math.random() * 0.2);
      const s = (0.55 + Math.random() * 0.7) * Math.min(1.6, radius / 6);
      rMesh.scale.set(s * 1.3, s * 0.85, s);
      rMesh.position.set(Math.cos(ang) * dist, s * 0.28, Math.sin(ang) * dist);
      rMesh.lookAt(0, s * 1.4, 0);
      root.add(rMesh);
    }

    this.group.add(root);
    this.effects.push({ kind: 'crater', root, ringMat, life: 0, maxLife: duration });
  }

  // 3. TORNADO / SLASH HURRICANE VORTEX (Spinning 3D Wind Cone + Orbiting Crescent Blades!)
  spawnSlashHurricane(center, radius = 7.0, color = 0x22c55e, duration = 2.6) {
    const root = new THREE.Group();
    root.position.set(center.x, 0, center.z);

    const coneMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const cone = new THREE.Mesh(this.geos.tornadoCone, coneMat);
    cone.position.y = 3.75;
    cone.scale.set(radius / 3.2, 1.15, radius / 3.2);
    root.add(cone);

    const bladeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const accentBladeMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });

    for (let i = 0; i < 10; i++) {
      const sl = new THREE.Mesh(this.geos.slashCrescent, i % 2 === 0 ? bladeMat : accentBladeMat);
      sl.position.y = 0.6 + i * 0.68;
      sl.rotation.x = Math.PI / 2 + (Math.random() - 0.5) * 0.45;
      sl.rotation.z = (i / 10) * Math.PI * 4;
      const sc = (0.7 + (i / 10) * 1.1) * (radius / 5.5);
      sl.scale.setScalar(sc);
      root.add(sl);
    }

    this.group.add(root);
    this.effects.push({ kind: 'spin_vortex', root, spinSpeed: 14, life: 0, maxLife: duration });
  }

  // 4. ICE GLACIER / EARTH SPIKE FAN ERUPTION (Todoroki Heaven-Piercing Ice Wall / Earth Spikes!)
  spawnGlacierFan(origin, flatDir, range = 14, color = 0x38bdf8, duration = 2.4) {
    const root = new THREE.Group();
    const crystalMat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.45,
      roughness: 0.15,
      metalness: 0.3,
      transparent: true,
      opacity: 0.9
    });

    const rows = 7;
    const right = new THREE.Vector3(-flatDir.z, 0, flatDir.x);
    for (let r = 1; r <= rows; r++) {
      const t = r / rows;
      const dist = 2.0 + t * (range - 2.0);
      const spreadCount = Math.min(5, 1 + Math.floor(r * 0.7));
      for (let c = 0; c < spreadCount; c++) {
        const lat = (c - (spreadCount - 1) / 2) * (1.35 + t * 0.8);
        const pos = origin
          .clone()
          .addScaledVector(flatDir, dist)
          .addScaledVector(right, lat);
        const spike = new THREE.Mesh(this.geos.crystal, crystalMat);
        const hScale = 0.7 + t * 1.45 + Math.random() * 0.3;
        spike.scale.set(0.8 + t * 0.7, hScale, 0.8 + t * 0.7);
        spike.position.set(pos.x, hScale * 1.25, pos.z);
        spike.rotation.x = (Math.random() - 0.5) * 0.28;
        spike.rotation.z = (Math.random() - 0.5) * 0.28;
        // Tilt slightly forward away from caster
        spike.lookAt(pos.x + flatDir.x * 2, hScale * 3.5, pos.z + flatDir.z * 2);
        spike.rotateX(Math.PI * 0.38);
        root.add(spike);
      }
    }

    this.group.add(root);
    this.effects.push({ kind: 'glacier', root, crystalMat, life: 0, maxLife: duration });
  }

  // 5. COLOSSAL SKY-FALLING GOD FIST (Luffy Bajrang Gun / King Kong Gun / Hulk / Buddha Palm!)
  spawnColossalFistDrop(targetCenter, color = 0xf8fafc, accentColor = 0xef4444, onImpact = null) {
    const root = new THREE.Group();
    root.position.set(targetCenter.x, 24, targetCenter.z);

    const fistMat = new THREE.MeshStandardMaterial({
      color,
      emissive: accentColor,
      emissiveIntensity: 0.45,
      roughness: 0.28,
      metalness: 0.45
    });
    const auraMat = new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending
    });

    const mainFist = new THREE.Mesh(this.geos.fistMain, fistMat);
    mainFist.scale.set(1.35, 1.15, 1.25);
    const auraShell = new THREE.Mesh(this.geos.fistMain, auraMat);
    auraShell.scale.set(1.65, 1.45, 1.55);
    root.add(mainFist, auraShell);

    for (let k = -1.5; k <= 1.5; k += 1) {
      const kn = new THREE.Mesh(this.geos.fistKnuckle, fistMat);
      kn.position.set(k * 0.85, -1.8, 1.1);
      root.add(kn);
    }

    // Arm shaft disappearing into the clouds
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 16, 14), fistMat);
    arm.position.y = 9;
    root.add(arm);

    this.group.add(root);
    this.effects.push({
      kind: 'falling_titan',
      root,
      targetCenter: targetCenter.clone(),
      color: accentColor,
      impacted: false,
      onImpact,
      life: 0,
      maxLife: 1.05
    });
  }

  // 6. FALLING CATACLYSM METEOR (Madara Tengai Shinsei / Akainu / Thanos Moon Throw / Tatsumaki!)
  spawnFallingMeteor(targetCenter, radius = 4.2, color = 0xf97316, onImpact = null) {
    const root = new THREE.Group();
    const startOffset = new THREE.Vector3((Math.random() - 0.5) * 10, 28, (Math.random() - 0.5) * 10);
    root.position.copy(targetCenter).add(startOffset);

    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x29150c,
      emissive: color,
      emissiveIntensity: 0.65,
      roughness: 0.75
    });
    const flameMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending
    });

    const core = new THREE.Mesh(this.geos.meteorRock, rockMat);
    core.scale.setScalar(radius / 3.0);
    const corona = new THREE.Mesh(this.geos.meteorRock, flameMat);
    corona.scale.setScalar((radius / 3.0) * 1.32);
    root.add(core, corona);

    // Target telegraph ring on the ground!
    const telegraph = new THREE.Mesh(
      this.geos.ringWide,
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide
      })
    );
    telegraph.position.set(targetCenter.x, 0.06, targetCenter.z);
    telegraph.scale.setScalar(radius * 2.2);
    this.group.add(telegraph);

    this.group.add(root);
    this.effects.push({
      kind: 'meteor',
      root,
      telegraph,
      startPos: root.position.clone(),
      targetCenter: targetCenter.clone(),
      radius,
      color,
      impacted: false,
      onImpact,
      life: 0,
      maxLife: 0.92
    });
  }

  // 7. SERPENTINE ELEMENTAL DRAGON (Goku Dragon Fist / Kaido Dragon / Sasuke Kirin / Zoro Tatsumaki / Water Dragon!)
  spawnElementalDragon(origin, dir, range = 26, color = 0xfacc15, onTickHit = null) {
    const root = new THREE.Group();
    const headMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const bodyMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending
    });

    const segments = [];
    const segCount = 14;
    for (let i = 0; i < segCount; i++) {
      const seg = new THREE.Group();
      if (i === 0) {
        // Sculpted Dragon Head with Horns & Snout!
        const snout = new THREE.Mesh(this.geos.dragonJaw, bodyMat);
        snout.rotation.x = Math.PI / 2;
        const inner = new THREE.Mesh(this.geos.dragonSeg, headMat);
        inner.scale.setScalar(0.82);
        const hornL = new THREE.Mesh(this.geos.crystal, headMat);
        hornL.scale.set(0.25, 0.55, 0.25);
        hornL.position.set(-0.55, 0.75, -0.4);
        hornL.rotation.x = -0.6;
        const hornR = hornL.clone();
        hornR.position.x = 0.55;
        seg.add(snout, inner, hornL, hornR);
      } else {
        const s = 1.15 * (1 - (i / segCount) * 0.65);
        const orb = new THREE.Mesh(this.geos.dragonSeg, i % 3 === 0 ? headMat : bodyMat);
        orb.scale.setScalar(s);
        seg.add(orb);
      }
      seg.position.copy(origin);
      root.add(seg);
      segments.push(seg);
    }

    this.group.add(root);
    this.effects.push({
      kind: 'dragon',
      root,
      segments,
      headPos: origin.clone(),
      dir: dir.clone().normalize(),
      speed: 32,
      traveled: 0,
      range,
      color,
      history: [origin.clone()],
      onTickHit,
      life: 0,
      maxLife: range / 32 + 0.35
    });
  }

  // 8. HOLLOW PURPLE DUAL-ORB FUSION (Blue + Red collide into massive Purple Void Eraser!)
  spawnHollowPurpleSequence(caster, getDirFn, onLaunchPurple) {
    const root = new THREE.Group();
    const blueOrb = new THREE.Mesh(
      this.geos.fistMain,
      new THREE.MeshBasicMaterial({ color: 0x0ea5e9, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.92 })
    );
    blueOrb.scale.setScalar(0.45);
    const redOrb = new THREE.Mesh(
      this.geos.fistMain,
      new THREE.MeshBasicMaterial({ color: 0xef4444, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.92 })
    );
    redOrb.scale.setScalar(0.45);
    root.add(blueOrb, redOrb);
    this.group.add(root);

    this.effects.push({
      kind: 'hollow_fusion',
      root,
      blueOrb,
      redOrb,
      caster,
      getDirFn,
      launched: false,
      onLaunchPurple,
      life: 0,
      maxLife: 0.68
    });
  }

  update(dt, time) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const fx = this.effects[i];
      fx.life += dt;
      const t = Math.min(1, fx.life / fx.maxLife);

      if (fx.kind === 'fade') {
        const op = 1 - t;
        fx.root.traverse((c) => {
          if (c.material && c.material.transparent) c.material.opacity = op;
        });
      } else if (fx.kind === 'crater') {
        if (t > 0.65) {
          const fade = 1 - (t - 0.65) / 0.35;
          fx.ringMat.opacity = fade * 0.9;
          fx.root.position.y = 0.03 - (1 - fade) * 0.6;
        }
      } else if (fx.kind === 'spin_vortex') {
        fx.root.rotation.y += dt * fx.spinSpeed;
        const sc = t < 0.12 ? t / 0.12 : t > 0.8 ? (1 - t) / 0.2 : 1;
        fx.root.scale.setScalar(Math.max(0.05, sc));
      } else if (fx.kind === 'glacier') {
        if (t < 0.14) {
          fx.root.scale.y = t / 0.14;
        } else if (t > 0.78) {
          fx.crystalMat.opacity = ((1 - t) / 0.22) * 0.9;
        } else {
          fx.root.scale.y = 1;
        }
      } else if (fx.kind === 'falling_titan') {
        if (t < 0.48) {
          const drop = t / 0.48;
          fx.root.position.y = 24 * (1 - drop * drop) + 2.2;
        } else {
          fx.root.position.y = 2.2;
          if (!fx.impacted) {
            fx.impacted = true;
            this.spawnGroundCrater(fx.targetCenter, 10.5, fx.color, 2.5);
            this.spawnRadialLightning(fx.targetCenter, 11.5, fx.color, 9, 0.42);
            if (fx.onImpact) fx.onImpact(fx.targetCenter);
          }
          if (t > 0.75) {
            fx.root.scale.setScalar(Math.max(0.05, (1 - t) / 0.25));
          }
        }
      } else if (fx.kind === 'meteor') {
        if (t < 0.62) {
          const p = t / 0.62;
          fx.root.position.lerpVectors(fx.startPos, fx.targetCenter, p * p);
          fx.root.rotation.x += dt * 5;
          fx.root.rotation.z += dt * 4;
          if (Math.random() < 0.8) {
            this.engine.particles.spawn({
              kind: 'sphere',
              color: fx.color,
              x: fx.root.position.x + (Math.random() - 0.5) * 2,
              y: fx.root.position.y + 1,
              z: fx.root.position.z + (Math.random() - 0.5) * 2,
              life: 0.35,
              scaleStart: fx.radius * 0.65,
              scaleEnd: 0.1
            });
          }
        } else {
          if (!fx.impacted) {
            fx.impacted = true;
            fx.root.visible = false;
            if (fx.telegraph) {
              this.group.remove(fx.telegraph);
              this._disposeFx(fx.telegraph);
              fx.telegraph = null;
            }
            this.spawnGroundCrater(fx.targetCenter, fx.radius * 2.3, fx.color, 2.6);
            this.spawnRadialLightning(fx.targetCenter, fx.radius * 2.4, fx.color, 8, 0.38);
            if (fx.onImpact) fx.onImpact(fx.targetCenter);
          }
        }
      } else if (fx.kind === 'dragon') {
        const step = fx.speed * dt;
        // Serpentine sine-wave slither along forward trajectory!
        const right = new THREE.Vector3(-fx.dir.z, 0, fx.dir.x).normalize();
        fx.traveled += step;
        const waveX = Math.sin(fx.life * 16) * 1.45;
        const waveY = Math.cos(fx.life * 14) * 0.75 + 1.35;
        const nextHead = fx.headPos
          .addScaledVector(fx.dir, step)
          .clone()
          .addScaledVector(right, waveX * 0.25);
        nextHead.y = Math.max(0.8, waveY);

        fx.history.unshift(nextHead.clone());
        if (fx.history.length > 45) fx.history.pop();

        for (let s = 0; s < fx.segments.length; s++) {
          const histIdx = Math.min(fx.history.length - 1, s * 2);
          fx.segments[s].position.copy(fx.history[histIdx]);
          if (s === 0 && fx.history.length > 1) {
            fx.segments[0].lookAt(nextHead.clone().add(fx.dir));
          }
        }
        if (fx.onTickHit) fx.onTickHit(fx.segments[0].position);
      } else if (fx.kind === 'hollow_fusion') {
        if (fx.caster && !fx.caster.dead) {
          const dir = fx.getDirFn ? fx.getDirFn() : new THREE.Vector3(0, 0, 1);
          const flat = new THREE.Vector3(dir.x, 0, dir.z).normalize();
          const right = new THREE.Vector3(-flat.z, 0, flat.x);
          const center = fx.caster.position
            .clone()
            .add(new THREE.Vector3(0, 1.45, 0))
            .addScaledVector(flat, 1.8);
          const sep = (1 - Math.min(1, t / 0.82)) * 2.1;
          const spin = t * Math.PI * 5;
          fx.root.position.copy(center);
          fx.blueOrb.position.set(
            right.x * Math.cos(spin) * sep,
            Math.sin(spin) * sep * 0.6,
            right.z * Math.cos(spin) * sep
          );
          fx.redOrb.position.set(-fx.blueOrb.position.x, -fx.blueOrb.position.y, -fx.blueOrb.position.z);

          if (t >= 0.85 && !fx.launched) {
            fx.launched = true;
            this.spawnRadialLightning(center, 6.5, 0xa855f7, 8, 0.35);
            if (fx.onLaunchPurple) fx.onLaunchPurple(center, dir);
          }
        }
      }

      if (fx.life >= fx.maxLife) {
        if (fx.telegraph) {
          this.group.remove(fx.telegraph);
          this._disposeFx(fx.telegraph);
        }
        this.group.remove(fx.root);
        this._disposeFx(fx.root);
        this.effects.splice(i, 1);
      }
    }
  }
}
