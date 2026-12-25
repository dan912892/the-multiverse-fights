// THE MULTIVERSE FIGHTS — V5 (Opus) SIGNATURE ANIME / BLOX-FRUITS TECHNIQUES
// Every technique has distinct multi-stage 3D choreography, shader meshes, GPU particles, streaks,
// ground fissures, rock debris, dynamic lights, hitstop, camera shake & distinct combat mechanics.
import * as THREE from '../../vendor/three.module.js';
import {
  registerTechniques,
  FRAME,
  lighten,
  darken,
  makeEnergyMaterial,
  makeFlowMaterial,
  getTex
} from './TechniqueKit.js';

const UP = new THREE.Vector3(0, 1, 0);

// Helper: build a 3D Malevolent Shrine Torii Gate / Pagoda for Sukuna's Domain Expansion
function buildShrineAltar(fx, center, scale = 1) {
  const g = new THREE.Group();
  g.position.set(center.x, 0, center.z);
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x16090c, roughness: 0.75, metalness: 0.25 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, emissive: 0x7f1d1d, emissiveIntensity: 0.65, roughness: 0.45 });
  const boneMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.85 });

  // Bone & skull mound base
  const base = new THREE.Mesh(new THREE.CylinderGeometry(3.2 * scale, 4.6 * scale, 1.1 * scale, 16), boneMat);
  base.position.y = 0.55 * scale;
  g.add(base);

  // 4 crimson pillars
  const offsets = [
    [-1.8, -1.6],
    [1.8, -1.6],
    [-1.8, 1.6],
    [1.8, 1.6]
  ];
  offsets.forEach(([ox, oz]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * scale, 0.34 * scale, 5.4 * scale, 12), redMat);
    p.position.set(ox * scale, 3.1 * scale, oz * scale);
    g.add(p);
  });

  // Curved pagoda roofs + crossbeams
  const roof1 = new THREE.Mesh(new THREE.ConeGeometry(4.8 * scale, 1.7 * scale, 4), darkMat);
  roof1.position.y = 6.2 * scale;
  roof1.rotation.y = Math.PI * 0.25;
  const roof2 = new THREE.Mesh(new THREE.ConeGeometry(3.6 * scale, 1.4 * scale, 4), darkMat);
  roof2.position.y = 8.0 * scale;
  roof2.rotation.y = Math.PI * 0.25;
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(5.8 * scale, 0.42 * scale, 0.55 * scale), redMat);
  lintel.position.set(0, 5.1 * scale, 1.6 * scale);
  g.add(roof1, roof2, lintel);

  // Horned demonic mouth glow inside the shrine
  const core = new THREE.Mesh(
    fx.geo.sphereLo,
    new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
  );
  core.scale.set(1.5 * scale, 2.0 * scale, 1.2 * scale);
  core.position.y = 3.0 * scale;
  g.add(core);
  return g;
}

registerTechniques([
  // =========================================================================
  // 1. RASENSHURIKEN — 4-Bladed Cellular Wind Vortex -> Massive Wind Dome!
  // =========================================================================
  {
    id: 'rasenshuriken',
    holdable: true,
    run(ctx) {
      ctx.sfx('beam');
      ctx.pose('skill_cast', 0.48);
      const R = 1.65 * Math.sqrt(ctx.charge);
      const shuriken = ctx.orb(R * 0.62, ctx.color, { intensity: 2.3, swirl: 2.4 });

      // 4 curved wind blades + high-speed outer wind ring
      const bladeMat = makeFlowMaterial(lighten(ctx.color, 0.45), {
        scroll: 9,
        twist: 0.8,
        intensity: 2.2,
        white: 0.6
      });
      const bladeGeo = new THREE.BoxGeometry(R * 4.2, 0.08, R * 0.85);
      const b1 = new THREE.Mesh(bladeGeo, bladeMat);
      const b2 = new THREE.Mesh(bladeGeo, bladeMat);
      b2.rotation.y = Math.PI / 2;
      const haloRing = ctx.ring(R * 2.2, 0xffffff, 0.09, 0.9);
      haloRing.rotation.x = Math.PI / 2;
      shuriken.add(b1, b2, haloRing);

      ctx.fx.shockRing(ctx.pos, 4.2 * ctx.charge, ctx.color, 0.35);
      ctx.fx.sparks(ctx.origin, { count: 22, color: ctx.color2, speed: 20 });

      const explode = (impactPos) => {
        const blastR = 9.2 * Math.sqrt(ctx.charge);
        ctx.sfx('boom', 1.45);
        ctx.shake(0.65, 0.42);
        ctx.flash(ctx.color2, 0.35, 0.22);
        ctx.hitStop(0.045);

        const groundP = new THREE.Vector3(impactPos.x, 0.08, impactPos.z);
        ctx.fx.explosion(groundP, 1.35 * Math.sqrt(ctx.charge), {
          core: 0xffffff,
          main: ctx.color,
          dark: darken(ctx.color, 0.45),
          spark: ctx.color2
        });

        // Expanding Cellular Wind-Blade Dome + Swirling Tornado Cone!
        const domeMat = makeEnergyMaterial(ctx.color, { intensity: 2.4, freq: 3.4, speed: 5, swirl: 3 });
        const dome = new THREE.Mesh(ctx.fx.geo.sphere, domeMat);
        dome.position.copy(groundP);
        const coneMat = makeFlowMaterial(ctx.color2, { scroll: 10, twist: 2.6, intensity: 2.0 });
        const cone = new THREE.Mesh(ctx.fx.geo.cone, coneMat);
        cone.position.copy(groundP);
        const grp = new THREE.Group();
        grp.add(dome, cone);

        ctx.fx.add({
          obj: grp,
          life: 1.25,
          update: (e, t, dt) => {
            domeMat.uniforms.uTime.value += dt;
            coneMat.uniforms.uTime.value += dt;
            const grow = 1 - Math.pow(1 - Math.min(1, t * 2.2), 3);
            const fade = t > 0.65 ? 1 - (t - 0.65) / 0.35 : 1;
            dome.scale.setScalar(0.6 + blastR * 0.85 * grow);
            cone.scale.set(blastR * 0.7 * grow, (8 + 4 * ctx.charge) * grow, blastR * 0.7 * grow);
            cone.rotation.y += dt * 14;
            domeMat.uniforms.uOpacity.value = 0.88 * fade;
            coneMat.uniforms.uOpacity.value = 0.78 * fade;

            // Cellular wind needle streaks orbiting the dome
            if (Math.random() < 0.75) {
              const a = Math.random() * Math.PI * 2;
              const rr = blastR * (0.35 + Math.random() * 0.65);
              const p0 = new THREE.Vector3(groundP.x + Math.cos(a) * rr, 0.4 + Math.random() * 4.5, groundP.z + Math.sin(a) * rr);
              const p1 = p0.clone().add(new THREE.Vector3(-Math.sin(a) * 2.6, (Math.random() - 0.3) * 1.8, Math.cos(a) * 2.6));
              ctx.fx.streaks.segment(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z, new THREE.Color(0xffffff), {
                width: 0.14,
                life: 0.14,
                uniform: true
              });
            }
          }
        });

        // Initial burst + multi-hit cellular wind shred ticks
        ctx.hitRadial(groundP, blastR, 1.05, 6, { pull: true, lift: 4 });
        ctx.ticker(0.18, 1.05, (i) => {
          ctx.hitRadial(groundP, blastR, 0.24, i === 4 ? 18 : 3, {
            pull: i < 4,
            lift: i === 4 ? 9 : 2.5
          });
        });
      };

      ctx.projectile({
        mesh: shuriken,
        speed: 31,
        radius: R * 1.3,
        range: Math.max(30, ctx.range + 6),
        homing: 5.5,
        spin: 26,
        update: (obj, dt) => {
          shuriken.userData.tick(dt);
          bladeMat.uniforms.uTime.value += dt;
        },
        trail: (pos) => {
          ctx.fx.burst(pos, {
            count: 3,
            frame: FRAME.glow,
            color: 0xffffff,
            color2: ctx.color,
            speed: 5,
            size: R * 1.3,
            size2: 0.2,
            life: 0.32,
            orbit: 12
          });
        },
        onHit: (t, pos, p) => {
          explode(pos);
          p.done = true;
        },
        onEnd: (pos, reason) => {
          if (reason !== 'hit') explode(pos);
        }
      });
    }
  },

  // =========================================================================
  // 2. HOLLOW PURPLE (VAZIO ROXO 200%) — Blue + Red Dual Orbs Collide & Fuse!
  // =========================================================================
  {
    id: 'hollow_purple',
    holdable: true,
    run(ctx) {
      ctx.sfx('transform');
      ctx.pose('skill_cast', 0.85);
      const scale = Math.sqrt(ctx.charge);

      // Phase 1 (0 -> 0.42s): Blue Orb (Left) + Red Orb (Right) orbit inward & collide!
      const blueOrb = ctx.orb(0.95 * scale, 0x0ea5e9, { intensity: 2.5 });
      const redOrb = ctx.orb(0.95 * scale, 0xef4444, { intensity: 2.5 });
      const fuseGrp = new THREE.Group();
      fuseGrp.add(blueOrb, redOrb);

      ctx.fx.add({
        obj: fuseGrp,
        life: 0.42,
        update: (e, t, dt) => {
          if (!ctx.alive()) return;
          const aim = ctx.aim();
          const front = ctx.muzzle(aim).addScaledVector(aim, 1.35);
          const right = new THREE.Vector3().crossVectors(aim, UP).normalize();
          const sep = (1 - t * t) * 2.5;
          const spinA = t * Math.PI * 3.0;
          const off = right.clone().multiplyScalar(Math.cos(spinA) * sep).add(new THREE.Vector3(0, Math.sin(spinA) * sep * 0.45, 0));
          blueOrb.position.copy(front).add(off);
          redOrb.position.copy(front).sub(off);
          blueOrb.userData.tick(dt);
          redOrb.userData.tick(dt);
          if (Math.random() < 0.7) {
            ctx.fx.lightning(blueOrb.position, redOrb.position, t < 0.5 ? 0x38bdf8 : 0xa855f7, {
              segments: 6,
              width: 0.11,
              life: 0.1
            });
          }
        },
        onEnd: () => {
          if (!ctx.alive()) return;
          // Phase 2: Fusion Flash + Colossal Eraser Sphere tearing trench across the arena!
          const launchDir = ctx.aim().clone().normalize();
          const launchPos = ctx.muzzle(launchDir).addScaledVector(launchDir, 1.5);
          const R = 2.65 * scale;

          ctx.sfx('boom', 1.7);
          ctx.flash(0xc084fc, 0.55, 0.28);
          ctx.speedLines(0.55, 0xc084fc);
          ctx.shake(0.8, 0.45);
          ctx.hitStop(0.055);
          ctx.fx.shockRing(launchPos, 7.5 * scale, 0xa855f7, 0.4, { vertical: true, facing: launchDir });

          const purple = ctx.orb(R, 0x9333ea, { core: 0x0b021a, intensity: 2.6, freq: 3.0, swirl: 2.8 });
          const ringA = ctx.ring(R * 1.45, 0xf0abfc, 0.1, 0.95);
          const ringB = ctx.ring(R * 1.75, 0x38bdf8, 0.07, 0.85);
          ringB.rotation.x = Math.PI * 0.4;
          purple.add(ringA, ringB);

          let trenchAcc = 0;
          ctx.projectile({
            mesh: purple,
            origin: launchPos,
            dir: launchDir,
            speed: 35,
            radius: R * 1.25,
            range: 46,
            pierce: true,
            groundY: -2,
            update: (obj, dt) => {
              purple.userData.tick(dt);
              ringA.rotation.z += dt * 12;
              ringB.rotation.y += dt * 15;
              trenchAcc += dt;
              if (trenchAcc >= 0.065) {
                trenchAcc = 0;
                const gp = new THREE.Vector3(obj.position.x, 0.08, obj.position.z);
                ctx.fx.crackDecal(gp, R * 1.7, 0xa855f7, 2.4);
                ctx.fx.rocks(gp, 3, 11, 0.75, { radius: R });
                ctx.fx.lightning(
                  obj.position,
                  gp.clone().add(new THREE.Vector3((Math.random() - 0.5) * 6, 0.3, (Math.random() - 0.5) * 6)),
                  0xd8b4fe,
                  { segments: 6, width: 0.14, life: 0.18 }
                );
              }
            },
            trail: (pos) => {
              ctx.fx.burst(pos, {
                count: 5,
                frame: FRAME.flame,
                color: 0xf5d0fe,
                color2: 0x7e22ce,
                speed: 8,
                size: R * 1.4,
                size2: 0.3,
                life: 0.45
              });
              ctx.fx.sparks(pos, { count: 4, color: 0xe9d5ff, speed: 24, life: 0.35 });
            },
            onHit: (t, pos) => {
              ctx.hit(t, 1.85, launchDir.clone().multiplyScalar(22).setY(6), {
                color: 0xa855f7,
                status: { stun: 0.6 }
              });
              ctx.fx.flashSphere(pos, R * 1.2, 0xd8b4fe, 0.22);
            },
            onEnd: (pos) => {
              ctx.sfx('boom', 1.4);
              ctx.fx.explosion(new THREE.Vector3(pos.x, Math.max(0.4, pos.y), pos.z), 1.55 * scale, {
                core: 0xffffff,
                main: 0xa855f7,
                dark: 0x3b0764,
                spark: 0xf5d0fe
              });
              ctx.hitRadial(pos, 8.5 * scale, 0.85, 18);
            }
          });
        }
      });
    }
  },

  // =========================================================================
  // 3. ARMY SUMMON — Dimensional Sigils + Marching/Flying 3D Doombots / Clones!
  // =========================================================================
  {
    id: 'army_summon',
    holdable: false,
    run(ctx) {
      ctx.sfx('transform');
      ctx.sfx('horn');
      ctx.pose('transform', 0.62);
      const count = Math.min(6, ctx.skill.armyCount || 5);
      const armyType = ctx.skill.armyType || 'clone';

      // Grand Summoning Magic Circle beneath the commander
      const sigilMat = new THREE.MeshBasicMaterial({
        map: getTex('sigil'),
        color: ctx.color,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const sigil = new THREE.Mesh(ctx.fx.geo.ground, sigilMat);
      sigil.position.set(ctx.pos.x, 0.08, ctx.pos.z);
      ctx.fx.add({
        obj: sigil,
        life: 1.5,
        update: (e, t, dt) => {
          const s = 9.5 * (1 - Math.pow(1 - Math.min(1, t * 4), 3));
          sigil.scale.setScalar(s);
          sigil.rotation.y += dt * 2.2;
          sigilMat.opacity = t > 0.7 ? 1 - (t - 0.7) / 0.3 : 0.95;
        }
      });

      ctx.fx.shockRing(ctx.pos, 8.5, ctx.color, 0.55);
      ctx.shake(0.45, 0.3);

      // Shockwave push on nearby enemies when the legion arrives
      ctx.hitRadial(ctx.pos, 6.2, 0.55, 12);

      ctx.summon(armyType, count, {
        radius: 3.6,
        stagger: 0.1,
        dmgMult: 0.54,
        color: ctx.color,
        spawnFx: (p) => {
          // Vertical portal pillar + lightning + smoke puff per soldier!
          const pillarMat = makeFlowMaterial(ctx.color, { scroll: 12, intensity: 2.3 });
          const pillar = new THREE.Mesh(ctx.fx.geo.cyl, pillarMat);
          pillar.position.set(p.x, 0, p.z);
          ctx.fx.add({
            obj: pillar,
            life: 0.45,
            update: (e, t, dt) => {
              pillarMat.uniforms.uTime.value += dt;
              const w = 1.15 * (1 - t * 0.65);
              pillar.scale.set(w, 6.5, w);
              pillarMat.uniforms.uOpacity.value = 1 - t;
            }
          });
          ctx.fx.shockRing(p, 3.2, ctx.color2, 0.38);
          ctx.fx.burst(p, {
            smoke: true,
            count: 10,
            frame: FRAME.smoke,
            color: 0xe2e8f0,
            color2: 0x475569,
            speed: 4,
            size: 1.8,
            size2: 3.4,
            life: 0.75,
            alpha: 0.65
          });
          ctx.fx.sparks(p.clone().add(new THREE.Vector3(0, 1, 0)), { count: 14, color: ctx.color2, speed: 16 });
        }
      });
    }
  },

  // =========================================================================
  // 4. METEOR RAIN (TENGAI SHINSEI / FUJITORA / AKAINU) — Flaming Sky Meteors!
  // =========================================================================
  {
    id: 'meteor_rain',
    holdable: true,
    run(ctx) {
      ctx.sfx('horn');
      ctx.pose('skill_cast', 0.65);
      const { point: center } = ctx.targetPoint(28, 13);
      const count = ctx.charge > 1.45 ? 4 : ctx.charge > 1.15 ? 3 : 2;
      const scale = Math.sqrt(ctx.charge);

      for (let m = 0; m < count; m++) {
        ctx.fx.delay(m * 0.26, () => {
          if (!ctx.alive()) return;
          const off =
            m === 0
              ? new THREE.Vector3()
              : new THREE.Vector3((Math.random() - 0.5) * 9, 0, (Math.random() - 0.5) * 9);
          const target = center.clone().add(off);
          target.y = 0;
          ctx.ps.arenaManager.clampToArena(target);

          const R = (2.5 + (m === 0 ? 0.6 : 0)) * scale;
          const start = target.clone().add(new THREE.Vector3((Math.random() - 0.5) * 10, 26 + m * 3, -8));

          // Ground warning magic sigil + pulsing ring before impact
          const warnMat = new THREE.MeshBasicMaterial({
            map: getTex('sigil'),
            color: ctx.color,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          });
          const warn = new THREE.Mesh(ctx.fx.geo.ground, warnMat);
          warn.position.set(target.x, 0.07, target.z);

          // Sculpted molten meteor rock + burning plasma sheath
          const meteorGrp = new THREE.Group();
          const rock = new THREE.Mesh(
            ctx.fx.geo.ico,
            new THREE.MeshStandardMaterial({
              color: 0x291811,
              emissive: ctx.color,
              emissiveIntensity: 0.85,
              roughness: 0.9
            })
          );
          rock.scale.setScalar(R * 0.88);
          const plasma = ctx.orb(R * 1.18, ctx.color, { intensity: 2.3, freq: 3.2, speed: 5 });
          meteorGrp.add(rock, plasma);
          meteorGrp.position.copy(start);

          const holder = new THREE.Group();
          holder.add(warn, meteorGrp);

          ctx.fx.add({
            obj: holder,
            life: 0.62,
            update: (e, t, dt) => {
              const k = t * t;
              meteorGrp.position.lerpVectors(start, target, k);
              rock.rotation.x += dt * 4.5;
              rock.rotation.z += dt * 3.8;
              plasma.userData.tick(dt);
              warn.scale.setScalar(R * 4.2 * (0.55 + 0.45 * t));
              warn.rotation.y += dt * 3;
              warnMat.opacity = 0.4 + 0.6 * t;

              ctx.fx.burst(meteorGrp.position, {
                count: 5,
                frame: FRAME.flame,
                color: 0xffffff,
                color2: ctx.color,
                speed: 7,
                size: R * 1.5,
                size2: R * 2.4,
                life: 0.45
              });
              ctx.fx.burst(meteorGrp.position, {
                smoke: true,
                count: 3,
                frame: FRAME.smoke,
                color: 0x292524,
                color2: 0x0c0a09,
                speed: 4,
                size: R * 1.6,
                size2: R * 3.4,
                life: 0.9,
                alpha: 0.7
              });
            },
            onEnd: () => {
              if (!ctx.alive()) return;
              ctx.sfx('boom', 1.6);
              ctx.shake(0.75, 0.42);
              ctx.flash(ctx.color, 0.32, 0.2);
              ctx.hitStop(0.04);
              ctx.fx.explosion(target, 1.45 * scale, {
                core: 0xffffff,
                main: ctx.color,
                dark: darken(ctx.color, 0.5),
                spark: ctx.color2
              });
              ctx.hitRadial(target, R * 3.2, m === 0 ? 1.15 : 0.75, 17, {
                lift: 7.5,
                status: { burn: { dps: ctx.dmg * 0.16, dur: 2.2, color: ctx.color } }
              });
            }
          });
        });
      }
    }
  },

  // =========================================================================
  // 5. COLOSSAL FIST (BAJRANG GUN / BUDDHA / HULKBUSTER / SERIOUS PUNCH!)
  // =========================================================================
  {
    id: 'colossal_fist',
    holdable: true,
    run(ctx) {
      ctx.sfx('transform');
      ctx.pose('heavy', 0.65);
      const { point: target } = ctx.targetPoint(22, 9.5);
      const scale = Math.sqrt(ctx.charge);
      const R = 3.1 * scale;

      // Build sculpted 3D Colossal God Fist + Forearm + Haki/Energy Aura!
      const fistGrp = new THREE.Group();
      const fistMat = new THREE.MeshStandardMaterial({
        color: darken(ctx.color, 0.25),
        emissive: ctx.color,
        emissiveIntensity: 0.75,
        metalness: 0.45,
        roughness: 0.3
      });
      const palm = new THREE.Mesh(new THREE.BoxGeometry(R * 1.45, R * 1.15, R * 1.25), fistMat);
      fistGrp.add(palm);
      for (let k = 0; k < 4; k++) {
        const kn = new THREE.Mesh(ctx.fx.geo.sphereLo, fistMat);
        kn.scale.set(R * 0.26, R * 0.3, R * 0.34);
        kn.position.set((k - 1.5) * R * 0.34, -R * 0.56, R * 0.22);
        fistGrp.add(kn);
      }
      const forearm = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.52, R * 0.62, R * 2.8, 16), fistMat);
      forearm.position.y = R * 1.85;
      const auraShell = ctx.orb(R * 1.15, ctx.color, { intensity: 2.2 });
      fistGrp.add(forearm, auraShell);

      const startPos = target.clone().add(new THREE.Vector3(0, 21, 0));
      fistGrp.position.copy(startPos);

      // Cloud portal ring overhead where the Titan Fist emerges!
      ctx.fx.shockRing(startPos.clone().setY(18), R * 2.6, ctx.color2, 0.6);
      ctx.fx.shockRing(target, R * 2.5, ctx.color, 0.45);

      ctx.fx.add({
        obj: fistGrp,
        life: 0.58,
        update: (e, t, dt) => {
          auraShell.userData.tick(dt);
          if (t < 0.72) {
            const dropT = Math.pow(t / 0.72, 2.4);
            fistGrp.position.lerpVectors(startPos, target.clone().add(new THREE.Vector3(0, R * 0.62, 0)), dropT);
            if (Math.random() < 0.65) {
              ctx.fx.lightning(
                fistGrp.position,
                fistGrp.position.clone().add(new THREE.Vector3((Math.random() - 0.5) * R * 3, -R, (Math.random() - 0.5) * R * 3)),
                ctx.color2,
                { segments: 5, width: 0.16, life: 0.14 }
              );
            }
          } else {
            const fade = 1 - (t - 0.72) / 0.28;
            fistGrp.scale.setScalar(1 + (1 - fade) * 0.15);
            fistMat.opacity = fade;
            fistMat.transparent = true;
          }

          if (!e._slammed && t >= 0.72) {
            e._slammed = true;
            ctx.sfx('boom', 1.75);
            ctx.shake(0.92, 0.48);
            ctx.flash(ctx.color2, 0.45, 0.24);
            ctx.hitStop(0.06);

            ctx.fx.explosion(target, 1.6 * scale, {
              core: 0xffffff,
              main: ctx.color,
              dark: darken(ctx.color, 0.55),
              spark: ctx.color2
            });
            // Haki / Thunder radial lightning bolts erupting across the crater!
            for (let b = 0; b < 8; b++) {
              const a = (b / 8) * Math.PI * 2;
              const end = target
                .clone()
                .add(new THREE.Vector3(Math.cos(a) * R * 3.1, 1.5 + Math.random() * 4.5, Math.sin(a) * R * 3.1));
              ctx.fx.lightning(target.clone().setY(0.5), end, ctx.color2, {
                segments: 8,
                width: 0.2,
                life: 0.34
              });
            }
            ctx.hitRadial(target, R * 2.9, 1.55, 20, { lift: 8.5, status: { stun: 0.75 } });
          }
        }
      });
    }
  },

  // =========================================================================
  // 6. DRAGON SERPENT (DRAGON FIST / KAIDO / RYUSOKEN / CULVERIN)
  // =========================================================================
  {
    id: 'dragon_serpent',
    holdable: true,
    run(ctx) {
      ctx.sfx('transform');
      ctx.sfx('beam');
      ctx.pose('skill_cast', 0.55);

      const segCount = 16;
      const scale = Math.sqrt(ctx.charge);
      const dragonGrp = new THREE.Group();
      const segs = [];
      const history = [];

      // Sculpted Dragon Head (snout + glowing eyes + horns + whiskers) + 15 articulated body orbs
      const headGrp = new THREE.Group();
      const headOrb = ctx.orb(1.35 * scale, ctx.color, { intensity: 2.5 });
      const snout = new THREE.Mesh(
        new THREE.ConeGeometry(0.95 * scale, 2.4 * scale, 8),
        makeEnergyMaterial(ctx.color2, { intensity: 2.4 })
      );
      snout.rotation.x = Math.PI / 2;
      snout.position.z = 1.1 * scale;
      const hornGeo = new THREE.ConeGeometry(0.22 * scale, 1.5 * scale, 6);
      const hornMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const hL = new THREE.Mesh(hornGeo, hornMat);
      hL.position.set(-0.55 * scale, 0.85 * scale, -0.3 * scale);
      hL.rotation.x = -0.55;
      const hR = hL.clone();
      hR.position.x = 0.55 * scale;
      headGrp.add(headOrb, snout, hL, hR);
      dragonGrp.add(headGrp);

      for (let i = 0; i < segCount; i++) {
        const taper = 1 - (i / segCount) * 0.68;
        const s = ctx.orb(1.08 * scale * taper, i % 2 === 0 ? ctx.color : ctx.color2, { intensity: 2.1 });
        s.position.copy(ctx.origin);
        dragonGrp.add(s);
        segs.push(s);
      }

      const headPos = ctx.origin.clone();
      const moveDir = ctx.aim().clone().normalize();
      let tickAcc = 0;

      ctx.fx.shockRing(ctx.origin, 5.2 * scale, ctx.color2, 0.38, { vertical: true, facing: moveDir });

      ctx.fx.add({
        obj: dragonGrp,
        life: 1.45,
        update: (e, t, dt) => {
          // Homing curve toward nearest enemy + sinusoidal serpentine slither!
          const tgt = ctx.nearest(headPos, 28);
          if (tgt) {
            const want = tgt.position.clone().add(new THREE.Vector3(0, 1.2, 0)).sub(headPos).normalize();
            moveDir.lerp(want, Math.min(1, dt * 5.2)).normalize();
          }
          const right = new THREE.Vector3().crossVectors(moveDir, UP).normalize();
          const slither = right
            .multiplyScalar(Math.cos(e.age * 16) * 7.5)
            .add(new THREE.Vector3(0, Math.sin(e.age * 12) * 3.2, 0));

          headPos.addScaledVector(moveDir, 28 * dt).addScaledVector(slither, dt);
          headPos.y = Math.max(0.85, headPos.y);
          headGrp.position.copy(headPos);
          headGrp.lookAt(headPos.clone().add(moveDir));
          headOrb.userData.tick(dt);

          history.unshift(headPos.clone());
          if (history.length > segCount * 4) history.pop();

          for (let i = 0; i < segs.length; i++) {
            const hIdx = Math.min(history.length - 1, (i + 1) * 2);
            segs[i].position.copy(history[hIdx]);
            segs[i].userData.tick(dt);
          }

          ctx.fx.burst(headPos, {
            count: 3,
            frame: FRAME.flame,
            color: 0xffffff,
            color2: ctx.color,
            speed: 6,
            size: 1.6 * scale,
            size2: 0.25,
            life: 0.35
          });

          tickAcc += dt;
          if (tickAcc >= 0.1) {
            tickAcc = 0;
            const hits = ctx.hitRadial(headPos, 3.2 * scale, 0.38, 12, { lift: 4.5 });
            if (hits.length > 0) {
              ctx.sfx('impact', 0.75);
              ctx.fx.sparks(headPos, { count: 10, color: 0xffffff, speed: 20 });
            }
          }
        },
        onEnd: () => {
          ctx.sfx('boom', 1.2);
          ctx.fx.explosion(headPos, 1.2 * scale, {
            core: 0xffffff,
            main: ctx.color,
            dark: darken(ctx.color, 0.5),
            spark: ctx.color2
          });
          ctx.hitRadial(headPos, 6.2 * scale, 0.75, 16);
        }
      });
    }
  },

  // =========================================================================
  // 7. SLASH HURRICANE (MALEVOLENT DISMANTLE / SANTORYU TATSUMAKI / THOUSAND CUTS)
  // =========================================================================
  {
    id: 'slash_hurricane',
    holdable: false,
    run(ctx) {
      ctx.sfx('beam');
      ctx.pose('kick', 0.55);
      const R = 7.4 * Math.sqrt(ctx.charge);
      const center = ctx.targets.some((t) => !t.dead && t.position.distanceTo(ctx.pos) < 8)
        ? ctx.pos.clone()
        : ctx.targetPoint(18, 6.5).point;

      const grp = new THREE.Group();
      grp.position.set(center.x, 0, center.z);

      const wallMat = makeFlowMaterial(ctx.color, { scroll: 11, twist: 3.0, intensity: 2.0, opacity: 0.78 });
      const wall = new THREE.Mesh(ctx.fx.geo.cone, wallMat);
      wall.scale.set(R * 0.78, 8.5, R * 0.78);
      grp.add(wall);

      // 7 glowing 3D crescent sword waves orbiting at staggered heights & tilts!
      const blades = [];
      for (let i = 0; i < 7; i++) {
        const cr = ctx.crescent(R * (0.55 + (i % 3) * 0.2), 1.05, i % 2 ? ctx.color2 : ctx.color);
        cr.position.y = 0.7 + i * 0.95;
        cr.rotation.x = (i % 2 === 0 ? 1 : -1) * 0.28;
        cr.rotation.y = (i / 7) * Math.PI * 2;
        grp.add(cr);
        blades.push(cr);
      }

      ctx.fx.crackDecal(center, R * 0.95, ctx.color, 2.5);
      ctx.fx.shockRing(center, R * 1.15, ctx.color2, 0.45);
      ctx.shake(0.45, 0.3);

      let tickAcc = 0;
      ctx.fx.add({
        obj: grp,
        life: 1.65,
        update: (e, t, dt) => {
          wallMat.uniforms.uTime.value += dt;
          const fade = t > 0.78 ? 1 - (t - 0.78) / 0.22 : 1;
          wallMat.uniforms.uOpacity.value = 0.75 * fade;
          wall.rotation.y += dt * 13;

          blades.forEach((b, idx) => {
            b.rotation.y += dt * (15 + idx * 1.6);
            b.userData.mat.uniforms.uTime.value += dt;
            b.userData.mat.uniforms.uOpacity.value = fade;
          });

          // Rapid cross-slash flash streaks inside the vortex
          const a = Math.random() * Math.PI * 2;
          const rr = R * 0.85;
          const y0 = 0.4 + Math.random() * 5.2;
          ctx.fx.streaks.segment(
            center.x + Math.cos(a) * rr,
            y0,
            center.z + Math.sin(a) * rr,
            center.x - Math.cos(a + 0.5) * rr,
            y0 + (Math.random() - 0.5) * 2.4,
            center.z - Math.sin(a + 0.5) * rr,
            new THREE.Color(0xffffff),
            { width: 0.16, life: 0.13, uniform: true }
          );

          tickAcc += dt;
          if (tickAcc >= 0.17) {
            tickAcc = 0;
            ctx.sfx('impact', 0.55);
            const finalTick = t > 0.82;
            ctx.hitRadial(center, R, 0.26, finalTick ? 17 : 4, {
              pull: !finalTick,
              lift: finalTick ? 8.5 : 2.8
            });
          }
        }
      });
    }
  },

  // =========================================================================
  // 8. WORLD SLASH (GETSUGA TENSHOU / WORLD-CUTTING DISMANTLE / EXCALIBUR)
  // =========================================================================
  {
    id: 'world_slash',
    holdable: true,
    run(ctx) {
      ctx.sfx('beam');
      ctx.pose('finisher', 0.42);
      const scale = Math.sqrt(ctx.charge);
      const R = 3.8 * scale;

      // Twin intersecting giant crescent waves (vertical + angled cross like Getsuga Jujishou when charged!)
      const slashGrp = new THREE.Group();
      const mainArc = ctx.crescent(R, 1.45 * scale, ctx.color, Math.PI * 1.05, 0xffffff);
      mainArc.rotation.z = Math.PI * 0.5;
      slashGrp.add(mainArc);

      let crossArc = null;
      if (ctx.charge >= 1.2) {
        crossArc = ctx.crescent(R * 0.92, 1.2 * scale, ctx.color2, Math.PI * 1.0, 0xffffff);
        crossArc.rotation.z = Math.PI * 0.12;
        slashGrp.add(crossArc);
      }

      const dir = ctx.aim().clone();
      dir.y = Math.max(-0.22, Math.min(0.25, dir.y));
      dir.normalize();

      ctx.fx.shockRing(ctx.origin, 5.2 * scale, ctx.color2, 0.32, { vertical: true, facing: dir });
      ctx.fx.sparks(ctx.origin, { count: 24, color: 0xffffff, speed: 24, dir });
      ctx.shake(0.42 * scale, 0.24);

      let fissureAcc = 0;
      ctx.projectile({
        mesh: slashGrp,
        origin: ctx.origin.clone().setY(Math.max(1.2, ctx.origin.y)),
        dir,
        speed: 38,
        radius: R * 0.92,
        range: Math.max(36, ctx.range + 10),
        pierce: true,
        faceVel: true,
        groundY: -3,
        update: (obj, dt) => {
          mainArc.userData.mat.uniforms.uTime.value += dt;
          if (crossArc) crossArc.userData.mat.uniforms.uTime.value += dt;
          fissureAcc += dt;
          if (fissureAcc >= 0.06 && obj.position.y < 4.5) {
            fissureAcc = 0;
            const gp = new THREE.Vector3(obj.position.x, 0.06, obj.position.z);
            ctx.fx.crackDecal(gp, R * 0.95, ctx.color, 2.2);
            ctx.fx.rocks(gp, 2, 9, 0.6, { radius: 1.2 });
            ctx.fx.sparks(gp, { count: 5, color: ctx.color2, speed: 15, life: 0.3 });
          }
        },
        trail: (pos) => {
          ctx.fx.burst(pos, {
            count: 3,
            frame: FRAME.flame,
            color: 0xffffff,
            color2: ctx.color,
            speed: 5,
            size: 1.6 * scale,
            size2: 0.2,
            life: 0.32
          });
        },
        onHit: (t, pos) => {
          ctx.sfx('impact', 0.95);
          ctx.hitStop(0.035);
          ctx.hit(t, 1.48, dir.clone().multiplyScalar(17).setY(5));
          ctx.fx.sparks(pos, { count: 16, color: 0xffffff, speed: 24 });
        }
      });
    }
  },

  // =========================================================================
  // 9. GLACIER ERUPTION (TODOROKI ICE WALL / AOKIJI / EARTH & CRYSTAL SPIRES!)
  // =========================================================================
  {
    id: 'glacier_eruption',
    holdable: true,
    run(ctx) {
      ctx.sfx('boom', 1.15);
      ctx.pose('heavy', 0.5);
      const scale = Math.sqrt(ctx.charge);
      const rows = 6;
      const stepDist = 2.6 * scale;
      const hitSet = new Set();

      const crystalMat = new THREE.MeshStandardMaterial({
        color: lighten(ctx.color, 0.25),
        emissive: ctx.color,
        emissiveIntensity: 0.55,
        roughness: 0.18,
        metalness: 0.35,
        transparent: true,
        opacity: 0.92
      });

      for (let r = 1; r <= rows; r++) {
        ctx.fx.delay((r - 1) * 0.065, () => {
          if (!ctx.alive()) return;
          const dist = r * stepDist;
          const rowCenter = ctx.pos.clone().addScaledVector(ctx.flat, dist);
          rowCenter.y = 0;
          ctx.ps.arenaManager.clampToArena(rowCenter);

          const rowGrp = new THREE.Group();
          rowGrp.position.copy(rowCenter);
          const countInRow = Math.min(5, 1 + Math.floor(r * 0.8));
          const spreadW = r * 1.15 * scale;
          const maxH = (2.4 + r * 0.72) * scale;

          for (let c = 0; c < countInRow; c++) {
            const lat = countInRow === 1 ? 0 : ((c / (countInRow - 1)) * 2 - 1) * spreadW;
            const sp = new THREE.Mesh(ctx.fx.geo.spike, crystalMat.clone());
            const h = maxH * (0.8 + Math.random() * 0.35);
            const w = (0.85 + r * 0.16) * scale;
            sp.position.addScaledVector(ctx.right, lat);
            sp.scale.set(w, 0.05, w);
            sp.rotation.x = 0.18 + (Math.random() - 0.5) * 0.2;
            sp.rotation.z = (Math.random() - 0.5) * 0.35;
            sp.userData.targetH = h;
            sp.userData.w = w;
            rowGrp.add(sp);
          }

          ctx.fx.crackDecal(rowCenter, 2.8 * scale, ctx.color, 2.4);
          ctx.fx.burst(rowCenter.clone().setY(0.5), {
            count: 10,
            frame: FRAME.shard,
            color: 0xffffff,
            color2: ctx.color,
            speed: 10,
            size: 1.1,
            size2: 0.2,
            life: 0.55
          });

          // Damage & freeze/slow enemies caught in the erupting glacier fan!
          for (const tg of ctx.enemiesIn(rowCenter, spreadW + 1.8)) {
            if (hitSet.has(tg)) continue;
            hitSet.add(tg);
            ctx.hit(tg, 1.38, ctx.flat.clone().multiplyScalar(13).setY(7.5), {
              status: { freeze: 1.35, slow: 2.2 }
            });
          }

          ctx.fx.add({
            obj: rowGrp,
            life: 2.1,
            update: (e, t) => {
              const pop = Math.min(1, t * 9);
              const sink = t > 0.78 ? 1 - (t - 0.78) / 0.22 : 1;
              rowGrp.children.forEach((sp) => {
                sp.scale.set(sp.userData.w, sp.userData.targetH * pop * sink, sp.userData.w);
                sp.material.opacity = 0.92 * sink;
              });
            },
            onEnd: () => {
              ctx.fx.burst(rowCenter.clone().setY(1.0), {
                count: 6,
                frame: FRAME.shard,
                color: 0xffffff,
                color2: ctx.color,
                speed: 8,
                size: 0.9,
                life: 0.4
              });
            }
          });
        });
      }
      ctx.shake(0.45, 0.28);
    }
  },

  // =========================================================================
  // 10. BLACK HOLE PULL (CHIBAKU TENSEI / KUROUZU / GOJO MAXIMUM BLUE!)
  // =========================================================================
  {
    id: 'black_hole_pull',
    holdable: true,
    run(ctx) {
      ctx.sfx('transform');
      ctx.pose('skill_cast', 0.55);
      const scale = Math.sqrt(ctx.charge);
      const { point } = ctx.targetPoint(24, 11);
      const center = point.clone().setY(2.2);
      const pullR = 12.5 * scale;

      const grp = new THREE.Group();
      grp.position.copy(center);

      // Pitch-black event horizon + glowing warped lensing rim + dual swirling accretion discs!
      const voidCore = new THREE.Mesh(
        ctx.fx.geo.sphere,
        new THREE.MeshBasicMaterial({ color: 0x030308 })
      );
      voidCore.scale.setScalar(1.75 * scale);

      const rimMat = makeEnergyMaterial(ctx.color, {
        core: 0x000000,
        intensity: 2.5,
        side: THREE.BackSide
      });
      const rim = new THREE.Mesh(ctx.fx.geo.sphere, rimMat);
      rim.scale.setScalar(2.15 * scale);

      const disc1 = new THREE.Mesh(
        new THREE.RingGeometry(2.0 * scale, 5.4 * scale, 48),
        makeFlowMaterial(ctx.color, { scroll: 7, twist: 2.4, intensity: 2.2 })
      );
      disc1.rotation.x = -Math.PI * 0.42;
      const disc2 = ctx.ring(3.6 * scale, ctx.color2, 0.08, 0.9);
      disc2.rotation.x = Math.PI * 0.28;
      grp.add(voidCore, rim, disc1, disc2);

      let tickAcc = 0;
      ctx.fx.add({
        obj: grp,
        life: 2.45,
        update: (e, t, dt) => {
          rimMat.uniforms.uTime.value += dt;
          disc1.material.uniforms.uTime.value += dt;
          disc1.rotation.z += dt * 7;
          disc2.rotation.y += dt * 9;
          const pulse = 1 + Math.sin(e.age * 18) * 0.08;
          voidCore.scale.setScalar(1.75 * scale * pulse);

          // Inward-spiraling debris & stardust particles!
          const a = Math.random() * Math.PI * 2;
          const r = pullR * (0.5 + Math.random() * 0.5);
          const spawnP = new THREE.Vector3(center.x + Math.cos(a) * r, 0.5 + Math.random() * 3.5, center.z + Math.sin(a) * r);
          const vel = center.clone().sub(spawnP).normalize().multiplyScalar(15);
          ctx.fx.streaks.spark(spawnP.x, spawnP.y, spawnP.z, vel.x, vel.y, vel.z, new THREE.Color(ctx.color2), {
            len: 0.07,
            life: 0.35,
            width: 0.11,
            gravity: 0
          });

          // Continuously drag enemies inward into the singularity!
          for (const tg of ctx.targets) {
            if (!tg || tg.dead) continue;
            const d = tg.position.distanceTo(center);
            if (d <= pullR && d > 0.8) {
              const pullDir = center.clone().sub(tg.position).normalize();
              tg.position.addScaledVector(pullDir, 13.5 * dt);
              tg.position.y = Math.min(2.6, Math.max(0, tg.position.y));
            }
          }

          tickAcc += dt;
          if (tickAcc >= 0.24) {
            tickAcc = 0;
            ctx.hitRadial(center, pullR * 0.78, 0.22, 2, { pull: true, lift: 1.5 });
          }
        },
        onEnd: () => {
          // Supernova collapse detonation!
          ctx.sfx('boom', 1.55);
          ctx.shake(0.75, 0.38);
          ctx.flash(ctx.color2, 0.4, 0.22);
          ctx.fx.explosion(center.clone().setY(0.4), 1.45 * scale, {
            core: 0xffffff,
            main: ctx.color,
            dark: darken(ctx.color, 0.6),
            spark: ctx.color2
          });
          ctx.hitRadial(center, pullR * 0.85, 1.05, 19, { lift: 7 });
        }
      });
    }
  },

  // =========================================================================
  // 11. LIGHTNING KIRIN (SASUKE KIRIN / THOR / ENEL EL THOR / KAMINARI!)
  // =========================================================================
  {
    id: 'lightning_kirin',
    holdable: true,
    run(ctx) {
      ctx.sfx('transform');
      ctx.pose('skill_cast', 0.55);
      const scale = Math.sqrt(ctx.charge);
      const { point: target } = ctx.targetPoint(26, 10.5);
      const skyCenter = target.clone().add(new THREE.Vector3(0, 22, 0));

      // Dark thundercloud vortex + pre-strike static arcs
      ctx.fx.burst(skyCenter.clone().setY(17), {
        smoke: true,
        count: 18,
        frame: FRAME.smoke,
        color: 0x1e293b,
        color2: 0x090d16,
        speed: 6,
        flat: true,
        size: 5.5,
        size2: 8.5,
        life: 1.1,
        alpha: 0.85
      });
      ctx.fx.shockRing(target, 7.2 * scale, ctx.color, 0.3);

      // Massive multi-bolt heaven-to-earth thunder pillar + jagged forks!
      const boltCount = 5;
      for (let b = 0; b < boltCount; b++) {
        ctx.fx.delay(b * 0.055, () => {
          if (!ctx.alive()) return;
          const off =
            b === 0
              ? new THREE.Vector3()
              : new THREE.Vector3((Math.random() - 0.5) * 6.5 * scale, 0, (Math.random() - 0.5) * 6.5 * scale);
          const hitP = target.clone().add(off);
          hitP.y = 0.1;
          ctx.ps.arenaManager.clampToArena(hitP);

          ctx.fx.lightning(hitP.clone().setY(22), hitP, ctx.color, {
            segments: 13,
            jitter: 1.9,
            width: b === 0 ? 0.32 * scale : 0.19 * scale,
            life: 0.34,
            branchChance: 0.45
          });

          if (b === 0) {
            // Glowing plasma thunder column on main Kirin strike
            const colMat = makeFlowMaterial(ctx.color, { scroll: 15, intensity: 2.5, white: 0.7 });
            const col = new THREE.Mesh(ctx.fx.geo.cyl, colMat);
            col.position.copy(hitP);
            ctx.fx.add({
              obj: col,
              life: 0.38,
              update: (e, t, dt) => {
                colMat.uniforms.uTime.value += dt;
                const w = 1.9 * scale * (1 - t * 0.55);
                col.scale.set(w, 22, w);
                colMat.uniforms.uOpacity.value = 1 - t;
              }
            });

            ctx.sfx('boom', 1.5);
            ctx.flash(ctx.color2, 0.48, 0.2);
            ctx.shake(0.72, 0.36);
            ctx.hitStop(0.045);
            ctx.fx.crackDecal(hitP, 6.8 * scale, ctx.color, 2.5);
            ctx.fx.shockRing(hitP, 9.2 * scale, 0xffffff, 0.42);
            ctx.fx.sparks(hitP, { count: 32, color: 0xffffff, speed: 28 });
            ctx.fx.light(hitP.clone().setY(2.5), ctx.color, 18, 0.45, 32);
            ctx.hitRadial(hitP, 8.2 * scale, 1.48, 16, {
              lift: 6.5,
              status: { stun: 0.85 }
            });
          } else {
            ctx.fx.shockRing(hitP, 3.6, ctx.color2, 0.28);
            ctx.hitRadial(hitP, 3.8 * scale, 0.25, 8);
          }
        });
      }
    }
  },

  // =========================================================================
  // 12. CHIDORI RUSH (RAIKIRI / FLASH BLITZ / THUNDERCLAP & FLASH SIXFOLD!)
  // =========================================================================
  {
    id: 'chidori_rush',
    holdable: false,
    run(ctx) {
      ctx.sfx('teleport');
      ctx.speedLines(0.45, ctx.color2);
      const start = ctx.pos.clone();
      const { point: tgtPt, target: locked } = ctx.targetPoint(20, 14);
      const dest = locked
        ? locked.position.clone().addScaledVector(ctx.flat, 2.2)
        : start.clone().addScaledVector(ctx.flat, Math.min(16, ctx.range));

      // Crackling Chidori lightning sphere attached to hand during blitz!
      ctx.fx.shockRing(start, 4.2, ctx.color, 0.3, { vertical: true, facing: ctx.flat });

      ctx.dash(dest, 0.22, {
        anim: 'punch2',
        hitWidth: 2.6,
        hitMult: 1.42,
        kb: 14,
        status: { stun: 0.55 },
        trail: (cur, prev) => {
          ctx.fx.lightning(prev.clone().setY(1.1), cur.clone().setY(1.1), ctx.color, {
            segments: 5,
            width: 0.2,
            life: 0.32
          });
          ctx.fx.sparks(cur.clone().setY(1.1), { count: 6, color: 0xffffff, speed: 18, life: 0.3 });
          ctx.fx.burst(cur.clone().setY(1.0), {
            count: 3,
            frame: FRAME.star,
            color: 0xffffff,
            color2: ctx.color,
            speed: 4,
            size: 1.4,
            life: 0.28
          });
        },
        onArrive: (endPos) => {
          ctx.sfx('boom', 1.05);
          ctx.shake(0.48, 0.24);
          ctx.hitStop(0.04);
          ctx.fx.shockRing(endPos, 5.5, ctx.color2, 0.36);
          ctx.fx.crackDecal(endPos, 3.8, ctx.color, 2.0);
          for (let k = 0; k < 5; k++) {
            const a = (k / 5) * Math.PI * 2;
            ctx.fx.lightning(
              endPos.clone().setY(1.0),
              endPos.clone().add(new THREE.Vector3(Math.cos(a) * 4.5, 1.8, Math.sin(a) * 4.5)),
              ctx.color2,
              { segments: 6, width: 0.15, life: 0.25 }
            );
          }
          ctx.hitRadial(endPos, 4.6, 0.65, 15, { lift: 5 });
        }
      });
    }
  },

  // =========================================================================
  // 13. CONQUEROR HAKI / ALMIGHTY PUSH (RED-BLACK LIGHTNING RADIAL NOVA!)
  // =========================================================================
  {
    id: 'conqueror_haki',
    holdable: true,
    run(ctx) {
      ctx.sfx('horn');
      ctx.sfx('boom', 1.4);
      ctx.pose('transform', 0.52);
      const R = 11.5 * Math.sqrt(ctx.charge);

      ctx.flash(ctx.color, 0.38, 0.22);
      ctx.fx.vignette(ctx.color, 0.5, 0.7);
      ctx.shake(0.75, 0.38);
      ctx.hitStop(0.05);

      ctx.fx.flashSphere(ctx.chest, R * 0.85, ctx.color, 0.42, { intensity: 2.3 });
      ctx.fx.shockRing(ctx.pos, R * 1.15, ctx.color, 0.48);
      ctx.fx.shockRing(ctx.pos, R * 0.75, 0xffffff, 0.32);
      ctx.fx.crackDecal(ctx.pos, R * 0.82, ctx.color, 2.6);
      ctx.fx.rocks(ctx.pos, 10, 12, 0.85, { radius: 2.5 });

      // Signature Conqueror's Haki thick red/accent & white-core lightning arcs!
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + Math.random() * 0.3;
        const dist = R * (0.75 + Math.random() * 0.35);
        const end = ctx.pos.clone().add(new THREE.Vector3(Math.cos(a) * dist, 0.8 + Math.random() * 5.5, Math.sin(a) * dist));
        ctx.fx.lightning(ctx.chest, end, ctx.color, {
          segments: 9,
          width: 0.24,
          life: 0.38,
          branchChance: 0.4
        });
      }

      ctx.fx.sparks(ctx.chest, { count: 36, color: ctx.color2, speed: 30, life: 0.5 });
      ctx.hitRadial(ctx.pos, R, 1.38, 21, { lift: 6.5, status: { stun: 0.9 } });
    }
  },

  // =========================================================================
  // 14. ORBITAL STRIKE (VERONICA SATELLITE / LATVERIA ORBITAL LASER / MOTHER FLAME)
  // =========================================================================
  {
    id: 'orbital_strike',
    holdable: false,
    run(ctx) {
      ctx.sfx('teleport');
      ctx.pose('skill_cast', 0.5);
      const { point: center } = ctx.targetPoint(26, 12);

      // Spawn 3 tactical satellite lock-on beams tracking outward / converging!
      const offsets = [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(4.2, 0, 2.8),
        new THREE.Vector3(-4.2, 0, 2.8)
      ];

      offsets.forEach((off, idx) => {
        const pt = center.clone().add(off);
        pt.y = 0;
        ctx.ps.arenaManager.clampToArena(pt);

        // Tactical holographic target lock reticle on ground
        const lockMat = new THREE.MeshBasicMaterial({
          map: getTex('sigil'),
          color: ctx.color,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const lock = new THREE.Mesh(ctx.fx.geo.ground, lockMat);
        lock.position.set(pt.x, 0.08, pt.z);
        ctx.fx.add({
          obj: lock,
          life: 0.45 + idx * 0.14,
          update: (e, t, dt) => {
            lock.scale.setScalar(6.5 * (1 - t * 0.35));
            lock.rotation.y += dt * 5;
            lockMat.opacity = 0.9;
          },
          onEnd: () => {
            if (!ctx.alive()) return;
            ctx.sfx('boom', 1.35);
            ctx.shake(0.55, 0.3);

            // Sky-piercing plasma laser column!
            const beamMat = makeFlowMaterial(ctx.color, { scroll: 14, twist: 1.2, intensity: 2.6, white: 0.65 });
            const col = new THREE.Mesh(ctx.fx.geo.cyl, beamMat);
            col.position.copy(pt);
            const coreCol = new THREE.Mesh(
              ctx.fx.geo.cyl,
              new THREE.MeshBasicMaterial({
                color: 0xffffff,
                transparent: true,
                blending: THREE.AdditiveBlending,
                depthWrite: false
              })
            );
            coreCol.position.copy(pt);
            const g = new THREE.Group();
            g.add(col, coreCol);

            ctx.fx.add({
              obj: g,
              life: 0.65,
              update: (e, t, dt) => {
                beamMat.uniforms.uTime.value += dt;
                const fade = t > 0.65 ? 1 - (t - 0.65) / 0.35 : 1;
                const w = (idx === 0 ? 2.4 : 1.75) * (0.85 + Math.sin(e.age * 35) * 0.15) * fade;
                col.scale.set(w, 28, w);
                coreCol.scale.set(w * 0.45, 28, w * 0.45);
                coreCol.material.opacity = fade;
                beamMat.uniforms.uOpacity.value = fade;
              }
            });

            ctx.fx.explosion(pt, idx === 0 ? 1.3 : 1.0, {
              core: 0xffffff,
              main: ctx.color,
              dark: darken(ctx.color, 0.5),
              spark: ctx.color2
            });
            ctx.hitRadial(pt, idx === 0 ? 6.5 : 5.0, idx === 0 ? 1.15 : 0.65, 15, { lift: 6.5 });
          }
        });
      });
    }
  },

  // =========================================================================
  // 15. BEAM (KAMEHAMEHA / UNIBEAM / GRAN REY CERO / HEAT VISION — HOLDABLE!)
  // =========================================================================
  {
    id: 'beam',
    holdable: true,
    run(ctx) {
      const nm = (ctx.skill.name || '').toLowerCase();
      const isOptic = /visão|óptic|olhar|ômega|laser ocular/i.test(nm);
      const isCero = /cero|bijuudama|hakai|vazio/i.test(nm);
      const isTech = /unibeam|canhão|repulsor|arcano|railgun|prótons/i.test(nm);
      const style = isTech ? 'laser' : isCero ? 'cero' : 'ki';

      ctx.sfx('beam');
      ctx.speedLines(0.45, ctx.color2);
      ctx.fx.shockRing(ctx.origin, 4.5 * Math.sqrt(ctx.charge), ctx.color2, 0.35, {
        vertical: true,
        facing: ctx.aim()
      });

      ctx.beam({
        width: (ctx.skill.width || 1.22) * (isOptic ? 0.72 : 1.05),
        length: Math.max(32, ctx.range + 8),
        duration: 1.35,
        style,
        optic: isOptic,
        dpsMult: 1.25,
        kb: 5.5,
        endBlast: (endP) => {
          ctx.sfx('boom', 1.1);
          ctx.fx.explosion(endP, 1.05 * Math.sqrt(ctx.charge), {
            core: 0xffffff,
            main: ctx.color,
            dark: darken(ctx.color, 0.5),
            spark: ctx.color2
          });
        }
      });
    }
  },

  // =========================================================================
  // 16. RAPID BARRAGE (KI VOLLEY / REPULSOR SALVO / YASAKANI / GATLING!)
  // =========================================================================
  {
    id: 'rapid_barrage',
    holdable: false,
    run(ctx) {
      const count = Math.min(10, ctx.skill.count || 7);
      ctx.pose('punch2', 0.65);

      ctx.ticker(0.075, count * 0.075 + 0.02, (i) => {
        if (i >= count) return;
        ctx.sfx('projectile');
        const aim = ctx.aim().clone();
        const spread = 0.14;
        aim.x += (Math.random() - 0.5) * spread;
        aim.y += (Math.random() - 0.35) * spread * 0.7;
        aim.z += (Math.random() - 0.5) * spread;
        aim.normalize();

        const side = (i % 2 === 0 ? 1 : -1) * 0.45;
        const orig = ctx.muzzle(aim).addScaledVector(ctx.right, side);
        const orb = ctx.orb(0.56, i % 2 ? ctx.color2 : ctx.color, { intensity: 2.1 });

        ctx.fx.sparks(orig, { count: 6, color: ctx.color2, speed: 14, dir: aim });

        ctx.projectile({
          mesh: orb,
          origin: orig,
          dir: aim,
          speed: 34,
          radius: 0.9,
          range: Math.max(28, ctx.range + 4),
          homing: 4.2,
          update: (obj, dt) => orb.userData.tick(dt),
          trail: (pos) => {
            ctx.fx.burst(pos, {
              count: 2,
              frame: FRAME.flame,
              color: 0xffffff,
              color2: ctx.color,
              speed: 3,
              size: 0.95,
              size2: 0.15,
              life: 0.25
            });
          },
          onHit: (t, pos) => {
            ctx.sfx('impact', 0.7);
            ctx.hit(t, 0.34, aim.clone().multiplyScalar(6).setY(2));
            ctx.fx.flashSphere(pos, 1.8, ctx.color, 0.22);
            ctx.fx.sparks(pos, { count: 10, color: 0xffffff, speed: 18 });
          },
          onEnd: (pos, reason) => {
            if (reason === 'ground') {
              ctx.fx.flashSphere(pos, 1.6, ctx.color, 0.2);
              ctx.hitRadial(pos, 2.8, 0.25, 6);
            }
          }
        });
      });
    }
  },

  // =========================================================================
  // 17. CHARGED BLAST (GENKI DAMA / BIJUUDAMA / HAKAI SPHERE / BIG BANG!)
  // =========================================================================
  {
    id: 'charged_blast',
    holdable: true,
    run(ctx) {
      ctx.sfx('beam');
      ctx.pose('skill_cast', 0.52);
      const scale = Math.sqrt(ctx.charge);
      const R = 1.95 * scale;

      const sphere = ctx.orb(R, ctx.color, { intensity: 2.4, freq: 2.6, swirl: 2.0 });
      const r1 = ctx.ring(R * 1.45, ctx.color2, 0.08, 0.9);
      const r2 = ctx.ring(R * 1.65, 0xffffff, 0.05, 0.8);
      r2.rotation.x = Math.PI / 2;
      sphere.add(r1, r2);

      const explode = (pos) => {
        ctx.sfx('boom', 1.6);
        ctx.shake(0.75, 0.42);
        ctx.flash(ctx.color2, 0.42, 0.22);
        ctx.hitStop(0.05);
        ctx.fx.explosion(pos, 1.5 * scale, {
          core: 0xffffff,
          main: ctx.color,
          dark: darken(ctx.color, 0.5),
          spark: ctx.color2
        });
        ctx.hitRadial(pos, 8.8 * scale, 1.55, 19, { lift: 7.5 });
      };

      ctx.projectile({
        mesh: sphere,
        speed: 26,
        radius: R * 1.15,
        range: Math.max(32, ctx.range + 8),
        homing: 3.0,
        update: (obj, dt) => {
          sphere.userData.tick(dt);
          r1.rotation.y += dt * 9;
          r2.rotation.z += dt * 11;
          if (Math.random() < 0.45) {
            ctx.fx.lightning(
              obj.position,
              obj.position.clone().add(new THREE.Vector3((Math.random() - 0.5) * R * 3.5, (Math.random() - 0.5) * R * 3.5, (Math.random() - 0.5) * R * 3.5)),
              ctx.color2,
              { segments: 5, width: 0.12, life: 0.14 }
            );
          }
        },
        trail: (pos) => {
          ctx.fx.burst(pos, {
            count: 4,
            frame: FRAME.flame,
            color: 0xffffff,
            color2: ctx.color,
            speed: 6,
            size: R * 1.25,
            size2: 0.25,
            life: 0.38
          });
        },
        onHit: (t, pos, p) => {
          explode(pos);
          p.done = true;
        },
        onEnd: (pos, reason) => {
          if (reason !== 'hit') explode(pos);
        }
      });
    }
  },

  // =========================================================================
  // 18. TELEPORT STRIKE (FLYING RAIJIN / INSTANT TRANSMISSION / AMENOTEJIKARA)
  // =========================================================================
  {
    id: 'teleport_strike',
    holdable: false,
    run(ctx) {
      ctx.sfx('teleport');
      const start = ctx.pos.clone();
      const { point: pt, target: locked } = ctx.targetPoint(26, 13);
      const dest = locked
        ? locked.position.clone().addScaledVector(ctx.flat, -1.6)
        : pt;
      dest.y = 0;
      ctx.ps.arenaManager.clampToArena(dest);

      // Departure vanish burst + speed lines
      ctx.fx.shockRing(start, 4.2, ctx.color, 0.32);
      ctx.fx.sparks(start.clone().setY(1.1), { count: 20, color: ctx.color2, speed: 22 });
      ctx.fx.lightning(start.clone().setY(1.1), dest.clone().setY(1.1), ctx.color2, {
        segments: 9,
        width: 0.18,
        life: 0.25
      });

      ctx.caster.position.set(dest.x, Math.max(0, ctx.caster.position.y), dest.z);
      if (locked) {
        const face = locked.position.clone().sub(dest).setY(0);
        if (face.lengthSq() > 0.01) ctx.caster.rotationY = Math.atan2(face.x, face.z);
      }
      ctx.caster.invulnTimer = Math.max(ctx.caster.invulnTimer || 0, 0.4);
      ctx.pose('finisher', 0.42);
      ctx.speedLines(0.35, ctx.color2);

      // Arrival anime cross-slash & thunder burst!
      ctx.sfx('boom', 1.15);
      ctx.shake(0.52, 0.26);
      ctx.hitStop(0.045);
      ctx.fx.flashSphere(dest.clone().setY(1.1), 4.2, ctx.color, 0.3);
      ctx.fx.shockRing(dest, 6.2, ctx.color2, 0.4);
      ctx.fx.crackDecal(dest, 4.2, ctx.color, 2.2);

      // X-shaped dimensional slash arcs at arrival
      for (let k = -1; k <= 1; k += 2) {
        const cr = ctx.crescent(3.8, 1.1, k < 0 ? ctx.color : ctx.color2);
        cr.position.set(dest.x, 1.25, dest.z);
        cr.rotation.y = ctx.caster.rotationY;
        cr.rotation.z = k * 0.65;
        ctx.fx.add({
          obj: cr,
          life: 0.32,
          update: (e, t, dt) => {
            cr.scale.setScalar(0.7 + t * 0.65);
            cr.userData.mat.uniforms.uTime.value += dt;
            cr.userData.mat.uniforms.uOpacity.value = 1 - t;
          }
        });
      }

      ctx.hitRadial(dest, 5.4, 1.42, 16, { lift: 5.5, status: { stun: 0.5 } });
    }
  },

  // =========================================================================
  // 19. SHIELD BARRIER (HEXAGONAL NANO / MUGEN / SUSANOO RIBCAGE DOME)
  // =========================================================================
  {
    id: 'shield_barrier',
    holdable: false,
    run(ctx) {
      ctx.sfx('teleport');
      ctx.pose('block', 0.38);
      const dur = ctx.skill.duration || 6.0;
      ctx.caster.shieldTimer = Math.max(ctx.caster.shieldTimer || 0, dur);
      ctx.caster.shieldAbsorb = (ctx.caster.maxHp || 650) * 0.45;

      // Repel nearby enemies on activation + spawn persistent hexagonal energy barrier following caster!
      ctx.fx.shockRing(ctx.pos, 6.2, ctx.color, 0.4);
      ctx.hitRadial(ctx.pos, 5.4, 0.65, 16, { lift: 4 });

      const hexMat = new THREE.MeshBasicMaterial({
        map: getTex('hex'),
        color: ctx.color,
        transparent: true,
        opacity: 0.48,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      hexMat.map.repeat.set(3, 2);
      const dome = new THREE.Mesh(ctx.fx.geo.sphere, hexMat);
      const ring = ctx.ring(2.1 * ctx.scale, ctx.color2, 0.06, 0.85);
      ring.rotation.x = Math.PI / 2;
      const grp = new THREE.Group();
      grp.add(dome, ring);

      ctx.fx.add({
        obj: grp,
        life: Math.min(dur, 4.5),
        update: (e, t, dt) => {
          if (!ctx.alive() || ctx.caster.shieldTimer <= 0) {
            e.age = e.life;
            return;
          }
          grp.position.copy(ctx.caster.position).add(new THREE.Vector3(0, 1.05 * ctx.scale, 0));
          dome.scale.setScalar(1.85 * ctx.scale * (1 + Math.sin(e.age * 10) * 0.03));
          dome.rotation.y += dt * 1.4;
          ring.position.y = -0.95 * ctx.scale;
          ring.rotation.z += dt * 2.5;
          const fade = t > 0.85 ? 1 - (t - 0.85) / 0.15 : 1;
          hexMat.opacity = 0.45 * fade;
          ring.material.opacity = 0.8 * fade;
        }
      });
    }
  },

  // =========================================================================
  // 20. REGENERATION (REVERSE CURSED TECHNIQUE / SAGE CHAKRA / SOLAR HEAL)
  // =========================================================================
  {
    id: 'regeneration',
    holdable: false,
    run(ctx) {
      ctx.sfx('transform');
      ctx.pose('transform', 0.48);
      const healColor = 0x22c55e;
      ctx.caster.hp = Math.min(ctx.caster.maxHp, ctx.caster.hp + (ctx.caster.maxHp || 650) * 0.32);
      ctx.caster.energy = Math.min(ctx.caster.maxEnergy || 120, (ctx.caster.energy || 0) + 42);

      const sigilMat = new THREE.MeshBasicMaterial({
        map: getTex('sigil'),
        color: healColor,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const sigil = new THREE.Mesh(ctx.fx.geo.ground, sigilMat);
      ctx.fx.add({
        obj: sigil,
        life: 1.35,
        update: (e, t, dt) => {
          if (!ctx.alive()) return;
          sigil.position.set(ctx.caster.position.x, 0.08, ctx.caster.position.z);
          sigil.scale.setScalar(5.8);
          sigil.rotation.y += dt * 3;
          sigilMat.opacity = 1 - t;
          ctx.fx.aura(ctx.caster.position, healColor, {
            radius: 1.2,
            count: 3,
            rise: 6.5,
            size: 1.25,
            life: 0.55
          });
        }
      });
      ctx.fx.burst(ctx.chest, {
        count: 26,
        frame: FRAME.star,
        color: 0xffffff,
        color2: healColor,
        speed: 8,
        size: 1.4,
        life: 0.75
      });
    }
  },

  // =========================================================================
  // 21. FLIGHT BOOST (SUPERSONIC TAKEOFF & AERIAL OVERDRIVE)
  // =========================================================================
  {
    id: 'flight_boost',
    holdable: false,
    run(ctx) {
      ctx.sfx('teleport');
      ctx.caster.isFlying = !ctx.caster.isFlying;
      if (ctx.caster.isFlying) {
        ctx.caster.position.y = Math.max(ctx.caster.position.y + 3.2, 3.6);
        ctx.caster.velocity.y = 0;
        ctx.caster.speedBuffTimer = 8.0;
        ctx.speedLines(0.4, ctx.color2);
      }
      ctx.fx.shockRing(ctx.pos, 6.0, ctx.color, 0.42);
      ctx.fx.sparks(ctx.pos.clone().setY(1.0), { count: 22, color: ctx.color2, speed: 20 });
    }
  },

  // =========================================================================
  // 22. DOMAIN EXPANSION & SUPREME CATACLYSM ULTIMATES (POST-CUTSCENE!)
  //     Tailored 3D environments:
  //     • Malevolent Shrine (3D Torii Altar + Blood Sky + Relentless World Slashes!)
  //     • Infinite Void (Cosmic Starfield Sky + Time-Stop Stun + Starlight Collapse!)
  //     • Inferno / Solar / Battleworld / Cosmic Cataclysm Domains!
  // =========================================================================
  {
    id: 'domain_ultimate',
    holdable: false,
    run(ctx) {
      ctx.sfx('horn');
      ctx.sfx('boom', 1.85);
      ctx.pose('finisher', 0.9);

      const nm = (ctx.skill.name || '').toLowerCase();
      const dType = ctx.skill.domainType || '';
      const isShrine = dType === 'malevolent_shrine' || /santuário malevolente|malevolent/i.test(nm);
      const isVoid = dType === 'infinite_void' || /vazio infinito|muryokusho/i.test(nm);
      const isInferno = /fogo|chama|solar|supernova|baryon|inferno|zanka|meteoro/i.test(nm);
      const isIce = /glacial|gelo|ártic|hakk/i.test(nm);

      const shellStyle = isShrine
        ? 'shrine'
        : isVoid
        ? 'void'
        : isInferno
        ? 'inferno'
        : isIce
        ? 'ice'
        : 'cosmic';

      const R = 19.5;
      const dur = 4.2;
      const center = ctx.pos.clone().setY(0);

      ctx.flash(isShrine ? 0xef4444 : isVoid ? 0x38bdf8 : ctx.color2, 0.72, 0.35);
      ctx.speedLines(0.75, ctx.color2);
      ctx.shake(1.05, 0.65);
      ctx.hitStop(0.075);

      // 1. Envelop the battlefield in the 3D Domain Hemisphere Sky + Rotating Mystic Seal Floor!
      ctx.domainShell(center, R, shellStyle, isShrine ? 0xdc2626 : isVoid ? 0x38bdf8 : ctx.color, dur);
      ctx.fx.shockRing(center, R * 1.1, 0xffffff, 0.6);
      ctx.fx.crackDecal(center, R * 0.88, isShrine ? 0xdc2626 : ctx.color, dur);

      // 2. Domain-specific 3D centerpiece monumento!
      if (isShrine) {
        const shrine = buildShrineAltar(ctx.fx, center.clone().addScaledVector(ctx.flat, -3.5), 1.05);
        ctx.fx.add({
          obj: shrine,
          life: dur,
          update: (e, t) => {
            const pop = Math.min(1, t * 8);
            const fade = t > 0.9 ? 1 - (t - 0.9) / 0.1 : 1;
            shrine.scale.setScalar(pop * fade);
          }
        });
      } else if (isVoid) {
        // Accretion galaxy singularity suspended overhead inside Infinite Void!
        const bh = ctx.orb(3.2, 0x0ea5e9, { core: 0x020617, intensity: 2.6 });
        const acc = ctx.ring(6.8, 0xf8fafc, 0.12, 0.95);
        acc.rotation.x = Math.PI * 0.38;
        bh.add(acc);
        bh.position.set(center.x, 8.5, center.z);
        ctx.fx.add({
          obj: bh,
          life: dur,
          update: (e, t, dt) => {
            bh.userData.tick(dt);
            acc.rotation.z += dt * 4.5;
            const fade = t > 0.9 ? 1 - (t - 0.9) / 0.1 : 1;
            bh.scale.setScalar(fade);
          }
        });
      } else {
        // Towering cataclysm energy obelisk / planetary sphere overhead!
        const sun = ctx.orb(3.8, ctx.color, { intensity: 2.7, swirl: 2.5 });
        sun.position.set(center.x, 9.2, center.z);
        ctx.fx.add({
          obj: sun,
          life: dur,
          update: (e, t, dt) => {
            sun.userData.tick(dt);
            const pulse = 1 + Math.sin(e.age * 14) * 0.1;
            const fade = t > 0.88 ? 1 - (t - 0.88) / 0.12 : 1;
            sun.scale.setScalar(pulse * fade);
          }
        });
      }

      // Opening burst damage + status!
      ctx.hitRadial(center, R, 1.45, 8, {
        lift: 4.5,
        status: isVoid ? { freeze: 2.8, stun: 2.8 } : { stun: 1.0 }
      });

      // 3. Relentless Domain Sure-Hit Barrage over 3.8s + Final Cataclysmic Detonation!
      ctx.ticker(
        0.22,
        dur - 0.25,
        (i) => {
          ctx.sfx('impact', 0.65);
          ctx.shake(0.28, 0.14);

          if (isShrine) {
            // Dozens of razor-white Cleave & Dismantle slash arcs crisscrossing the entire dome!
            for (let s = 0; s < 7; s++) {
              const a = Math.random() * Math.PI * 2;
              const r = Math.random() * (R - 2);
              const p0 = new THREE.Vector3(center.x + Math.cos(a) * r, 0.3 + Math.random() * 5.5, center.z + Math.sin(a) * r);
              const p1 = p0.clone().add(new THREE.Vector3((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 11));
              ctx.fx.streaks.segment(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z, new THREE.Color(s % 2 ? 0xffffff : 0xef4444), {
                width: 0.22,
                life: 0.18,
                uniform: true
              });
            }
          } else if (isVoid) {
            // Cosmic starlight beams & neural overload sparks freezing every target!
            ctx.fx.burst(center.clone().setY(3.5), {
              count: 14,
              frame: FRAME.star,
              color: 0xffffff,
              color2: 0x38bdf8,
              speed: 14,
              radius: R * 0.7,
              size: 1.8,
              life: 0.55
            });
          } else {
            // Lightning + energy pillars erupting randomly across the domain!
            const a = Math.random() * Math.PI * 2;
            const r = Math.random() * R * 0.75;
            const strikeP = new THREE.Vector3(center.x + Math.cos(a) * r, 0.1, center.z + Math.sin(a) * r);
            ctx.fx.lightning(strikeP.clone().setY(14), strikeP, ctx.color2, {
              segments: 8,
              width: 0.22,
              life: 0.24
            });
            ctx.fx.shockRing(strikeP, 4.2, ctx.color, 0.3);
          }

          ctx.hitRadial(center, R, 0.22, 2.5, {
            pull: true,
            lift: 1.8,
            status: isVoid ? { freeze: 0.5 } : undefined
          });
        },
        () => {
          // Grand Finale Detonation as the Domain shatters!
          ctx.sfx('boom', 1.8);
          ctx.flash(0xffffff, 0.55, 0.3);
          ctx.shake(0.95, 0.45);
          ctx.fx.explosion(center.clone().setY(0.5), 2.1, {
            core: 0xffffff,
            main: isShrine ? 0xef4444 : isVoid ? 0x38bdf8 : ctx.color,
            dark: darken(ctx.color, 0.55),
            spark: 0xffffff
          });
          ctx.hitRadial(center, R, 1.25, 24, { lift: 9.5 });
        }
      );
    }
  }
]);
