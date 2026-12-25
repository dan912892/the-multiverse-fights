// THE MULTIVERSE FIGHTS — V5 (Opus) Power, Hold-to-Charge, Status, 3D Army & Technique Engine
// Replaces generic projectile/zone placeholders with GPU-accelerated SignatureTechniques (FXDirector + UnrealBloom),
// interactive Hold-to-Charge supercharging (up to 200% size & power), real 3D articulated armies (Doombots, Iron Legion,
// Shadow Clones, Susanoo Clones, Mahoraga), status effects (burn/freeze/stun), hitstop, and Ultimate Cutscenes.
import * as THREE from '../../vendor/three.module.js';
import { buildCharacterRig, animateCharacterRig } from '../animations/CharacterModel3D.js';
import { FXDirector, FRAME, makeEnergyMaterial } from '../fx/FXCore.js';
import { TechCtx, TECHNIQUES, lighten } from '../fx/TechniqueKit.js';
import '../fx/SignatureTechniques.js';
import { CutsceneDirector } from './CutsceneDirector.js';

// Map legacy/alias mechanic names cleanly onto our 22 signature V5 techniques
const MECHANIC_ALIAS = {
  rasenshuriken: 'rasenshuriken',
  hollow_purple: 'hollow_purple',
  army_summon: 'army_summon',
  summon: 'army_summon',
  meteor_rain: 'meteor_rain',
  colossal_fist: 'colossal_fist',
  melee_flurry: 'colossal_fist',
  dragon_serpent: 'dragon_serpent',
  slash_hurricane: 'slash_hurricane',
  elemental_storm: 'slash_hurricane',
  dimensional_rift: 'slash_hurricane',
  world_slash: 'world_slash',
  sniper_pierce: 'world_slash',
  glacier_eruption: 'glacier_eruption',
  black_hole_pull: 'black_hole_pull',
  gravity_well: 'black_hole_pull',
  lightning_kirin: 'lightning_kirin',
  chidori_rush: 'chidori_rush',
  dash_assault: 'chidori_rush',
  conqueror_haki: 'conqueror_haki',
  area_nova: 'conqueror_haki',
  explosion: 'conqueror_haki',
  orbital_strike: 'orbital_strike',
  beam: 'beam',
  rapid_barrage: 'rapid_barrage',
  projectile: 'rapid_barrage',
  charged_blast: 'charged_blast',
  teleport_strike: 'teleport_strike',
  shield_barrier: 'shield_barrier',
  regeneration: 'regeneration',
  flight_boost: 'flight_boost',
  domain_ultimate: 'domain_ultimate',
  ultimate: 'domain_ultimate',
  finisher: 'domain_ultimate'
};

export class PowerSystem {
  constructor(engine, arenaManager, audio) {
    this.engine = engine;
    this.arenaManager = arenaManager;
    this.audio = audio;

    this.fx = new FXDirector(engine);
    this.vfx = this.fx; // Back-compat alias
    this.cutscenes = null;

    this.group = new THREE.Group();
    this.engine.scene.add(this.group);

    this.alliedUnits = []; // Real 3D articulated army units (Doombots, Clones, Iron Legion, Shikigamis!)
    this.activeStatuses = []; // Active burn / stun / freeze / slow debuffs on fighters
    this.activeCharge = null; // Hold-to-charge state
    this.hitStopTimer = 0;

    // Back-compat telemetry array reference for DevMenu #35
    this.projectiles = this.fx.effects;
    this.beams = [];
    this.zones = [];
  }

  attachCameraSystem(cameraSystem) {
    this.cutscenes = new CutsceneDirector(this.engine, cameraSystem, this.fx, this.audio);
  }

  requestHitStop(sec = 0.05) {
    this.hitStopTimer = Math.max(this.hitStopTimer, sec);
  }

  clearAll() {
    while (this.group.children.length > 0) {
      const c = this.group.children[0];
      this.group.remove(c);
      this.engine.disposeObject(c);
    }
    this.fx.clearAll();
    this.cancelHoldCharge();
    this.alliedUnits = [];
    this.activeStatuses = [];
    this.hitStopTimer = 0;
  }

  _getMuzzleWorldPos(caster, dir, isOptic = false) {
    const scale = caster.scaleMultiplier || 1;
    const flatDir = new THREE.Vector3(dir.x, 0, dir.z);
    if (flatDir.lengthSq() < 0.001) flatDir.set(0, 0, 1);
    flatDir.normalize();

    if (isOptic && caster.rig?.headPivot) {
      const wp = new THREE.Vector3();
      caster.rig.headPivot.getWorldPosition(wp);
      return wp.add(new THREE.Vector3(0, 0.22 * scale, 0)).addScaledVector(flatDir, 0.36 * scale);
    }
    if (caster.rig?.rightArm?.hand) {
      const wp = new THREE.Vector3();
      caster.rig.rightArm.hand.getWorldPosition(wp);
      const forwardChest = caster.position
        .clone()
        .add(new THREE.Vector3(0, 1.3 * scale, 0))
        .addScaledVector(flatDir, 1.0 * scale);
      return wp.lerp(forwardChest, 0.55);
    }
    return caster.position
      .clone()
      .add(new THREE.Vector3(0, 1.3 * scale, 0))
      .addScaledVector(flatDir, 0.95 * scale);
  }

  _pointToSegmentDist(p, a, b) {
    const ab = b.clone().sub(a);
    const ap = p.clone().sub(a);
    const lenSq = ab.lengthSq();
    if (lenSq < 0.0001) return p.distanceTo(a);
    const t = Math.max(0, Math.min(1, ap.dot(ab) / lenSq));
    const closest = a.clone().addScaledVector(ab, t);
    return Math.hypot(p.x - closest.x, p.z - closest.z);
  }

  // ==========================================================================
  // HOLD-TO-CHARGE MECHANIC (Hold P1..P8 / 1..8 to physically grow up to 200%!)
  // ==========================================================================
  beginHoldSkill(caster, slotIndex, skill) {
    if (!caster || caster.dead || !skill) return false;
    this.cancelHoldCharge();

    const color = skill.color ?? caster.data?.visual?.accentColor ?? 0x38bdf8;
    const orbGroup = new THREE.Group();
    const shellMat = makeEnergyMaterial(color, { intensity: 2.3, freq: 2.8, speed: 4.5, swirl: 2.2 });
    const shell = new THREE.Mesh(this.fx.geo.sphere, shellMat);
    const core = new THREE.Mesh(
      this.fx.geo.sphereLo,
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending
      })
    );
    core.scale.setScalar(0.48);
    const ring = new THREE.Mesh(
      this.fx.geo.torus,
      new THREE.MeshBasicMaterial({
        color: lighten(color, 0.5),
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending
      })
    );
    ring.scale.setScalar(1.35);
    orbGroup.add(shell, core, ring);
    this.group.add(orbGroup);

    caster.state = 'charge';
    this.audio.playPower('teleport');

    this.activeCharge = {
      caster,
      slotIndex,
      skill,
      color,
      orbGroup,
      shellMat,
      ring,
      holdTime: 0,
      maxHold: 1.32,
      sparkAccum: 0
    };
    return true;
  }

  cancelHoldCharge() {
    if (!this.activeCharge) return;
    this.group.remove(this.activeCharge.orbGroup);
    this.engine.disposeObject(this.activeCharge.orbGroup);
    this.activeCharge = null;
    const bar = document.getElementById('hold-charge-hud');
    if (bar) bar.classList.add('hidden');
  }

  releaseHoldSkill(getAimDir, targets, combatCallbacks, consumeCallback) {
    if (!this.activeCharge) return false;
    const ch = this.activeCharge;
    const chargeRatio = Math.min(1, ch.holdTime / ch.maxHold);
    const chargeMult = 1 + chargeRatio * 0.95; // Up to ~1.95x (200% visual scale & power!)

    this.group.remove(ch.orbGroup);
    this.engine.disposeObject(ch.orbGroup);
    this.activeCharge = null;

    const bar = document.getElementById('hold-charge-hud');
    if (bar) bar.classList.add('hidden');

    if (!ch.caster || ch.caster.dead) return false;
    if (consumeCallback && !consumeCallback(ch.caster, ch.slotIndex, ch.skill)) {
      return false;
    }

    const aimDir = getAimDir ? getAimDir() : new THREE.Vector3(0, 0, 1);
    const boostedSkill = {
      ...ch.skill,
      width: (ch.skill.width || 1.15) * (1 + chargeRatio * 0.65),
      chargeMult
    };
    return this.executeSkill(ch.caster, boostedSkill, aimDir, targets, combatCallbacks);
  }

  // ==========================================================================
  // ELEMENTAL & CROWD-CONTROL STATUS EFFECTS (Burn, Freeze, Stun, Slow)
  // ==========================================================================
  applyStatus(target, status, ctx) {
    if (!target || target.dead || !status) return;
    if (status.stun || status.freeze) {
      const dur = Math.max(status.stun || 0, status.freeze || 0) * (target.isBoss ? 0.38 : 1.0);
      target.state = 'hit';
      target.stateTimer = 0;
      target.stateDuration = Math.max(target.stateDuration || 0, dur);
      if (status.freeze) {
        this.activeStatuses.push({
          kind: 'freeze',
          target,
          life: 0,
          dur,
          color: 0x38bdf8,
          tick: 0
        });
      }
    }
    if (status.burn) {
      this.activeStatuses.push({
        kind: 'burn',
        target,
        caster: ctx.caster,
        cb: ctx.cb,
        dps: status.burn.dps || 12,
        dur: status.burn.dur || 2.0,
        color: status.burn.color || 0xf97316,
        life: 0,
        tick: 0
      });
    }
  }

  // ==========================================================================
  // MASTER V5 SKILL EXECUTION DISPATCHER
  // ==========================================================================
  executeSkill(caster, skill, aimDir, targets, combatCallbacks) {
    if (!caster || caster.dead || !skill) return false;

    const techId = MECHANIC_ALIAS[skill.mechanic] || 'charged_blast';
    const isUltimateSlot = techId === 'domain_ultimate';

    // Trigger Widescreen Anime Cutscene ONLY on Player's Ultimate / Domain Expansion!
    if (caster.isPlayer && isUltimateSlot && this.cutscenes && !skill._afterCutscene) {
      this.cutscenes.playUltimateCutscene(caster, skill, () => {
        if (!caster || caster.dead) return;
        const liveDir = this.cutscenes.cameraSystem.getAimDirection();
        this.executeSkill(
          caster,
          { ...skill, _afterCutscene: true },
          liveDir,
          targets,
          combatCallbacks
        );
      });
      return true;
    }

    const tech = TECHNIQUES[techId] || TECHNIQUES.charged_blast;
    const ctx = new TechCtx(this, caster, skill, aimDir, targets, combatCallbacks);
    tech.run(ctx);
    return true;
  }

  // ==========================================================================
  // REAL 3D ARTICULATED ALLIED ARMY SPAWNER (Doombots, Clones, Iron Legion, Shikigamis!)
  // ==========================================================================
  _spawnAlliedSoldier(caster, spawnPos, armyType, atkDamage, color, targets) {
    if (this.alliedUnits.length >= 12) {
      const oldest = this.alliedUnits.shift();
      this.group.remove(oldest.rig.root);
      this.engine.disposeObject(oldest.rig.root);
    }

    let unitVisual;
    let canFly = false;
    let firesLasers = false;

    if (armyType === 'doombot') {
      unitVisual = {
        primaryColor: 0x166534,
        secondaryColor: 0xcbd5e1,
        accentColor: 0x22c55e,
        faceplateColor: 0x94a3b8,
        cape: true,
        capeColor: 0x14532d,
        hood: true,
        helmet: true,
        metallic: true,
        armorChest: true,
        glowEyes: true,
        scale: 0.96,
        bulk: 1.04
      };
      canFly = true;
      firesLasers = true;
    } else if (armyType === 'iron_legion') {
      unitVisual = {
        primaryColor: 0x1e3a8a,
        secondaryColor: 0xe2e8f0,
        accentColor: 0x38bdf8,
        faceplateColor: 0xcbd5e1,
        helmet: true,
        metallic: true,
        armorChest: true,
        emblem: 'reactor',
        glowEyes: true,
        scale: 0.96
      };
      canFly = true;
      firesLasers = true;
    } else if (armyType === 'shikigami') {
      unitVisual = {
        primaryColor: 0xf8fafc,
        secondaryColor: 0x1e293b,
        accentColor: 0xfacc15,
        skinColor: 0xf8fafc,
        wings: true,
        halo: true,
        weapon: 'sword',
        bareArms: true,
        scale: 1.24,
        bulk: 1.26
      };
    } else if (armyType === 'susanoo_clone') {
      unitVisual = {
        primaryColor: 0x1d4ed8,
        secondaryColor: 0x38bdf8,
        accentColor: 0x60a5fa,
        helmet: true,
        hairStyle: 'horns',
        armorChest: true,
        weapon: 'sword',
        glowEyes: true,
        scale: 1.22,
        bulk: 1.2
      };
    } else {
      unitVisual = {
        ...(caster.data?.visual || {}),
        scale: (caster.data?.visual?.scale || 1) * 0.96
      };
    }

    const rig = buildCharacterRig(unitVisual, false, armyType === 'clone' ? caster.skinOverride : null);
    this.arenaManager.clampToArena(spawnPos);
    rig.root.position.copy(spawnPos);
    this.group.add(rig.root);

    this.alliedUnits.push({
      owner: caster,
      rig,
      position: spawnPos.clone(),
      rotationY: caster.rotationY,
      state: 'run',
      canFly,
      firesLasers,
      atkDamage,
      color,
      targets,
      atkCooldown: 0.35 + Math.random() * 0.45,
      life: 0,
      duration: 10.0
    });
  }

  // ==========================================================================
  // PER-FRAME UPDATE (FXDirector, Hold-to-Charge, 3D Army AI & Statuses)
  // ==========================================================================
  update(dt, getAimDir, combatCallbacks, elapsedTime = 0) {
    if (this.hitStopTimer > 0) {
      this.hitStopTimer = Math.max(0, this.hitStopTimer - dt);
    }

    this.fx.update(dt);

    // 1. Update Active Hold-to-Charge Sphere, Inward Energy Sparks & HUD Gauge!
    if (this.activeCharge) {
      const ch = this.activeCharge;
      if (!ch.caster || ch.caster.dead) {
        this.cancelHoldCharge();
      } else {
        ch.holdTime = Math.min(ch.maxHold, ch.holdTime + dt);
        const ratio = ch.holdTime / ch.maxHold;
        const aim = getAimDir ? getAimDir() : new THREE.Vector3(0, 0, 1);
        const muzzle = this._getMuzzleWorldPos(ch.caster, aim, false);

        ch.shellMat.uniforms.uTime.value += dt;
        ch.orbGroup.position.copy(muzzle);
        ch.orbGroup.scale.setScalar(0.55 + ratio * 1.95);
        ch.ring.rotation.x += dt * 9;
        ch.ring.rotation.y += dt * 13;
        ch.caster.state = 'charge';

        // Rising aura + inward energy streaks converging into the charging hand!
        this.fx.aura(ch.caster.position, ch.color, {
          radius: 0.9 + ratio * 0.7,
          count: 2,
          rise: 6 + ratio * 4,
          size: 1.2 + ratio * 0.6
        });

        ch.sparkAccum += dt;
        if (ch.sparkAccum >= 0.11) {
          ch.sparkAccum = 0;
          const a = Math.random() * Math.PI * 2;
          const r = 2.6 + ratio * 2.5;
          const p0 = muzzle.clone().add(new THREE.Vector3(Math.cos(a) * r, (Math.random() - 0.3) * 2.2, Math.sin(a) * r));
          this.fx.lightning(p0, muzzle, ch.color, { segments: 5, width: 0.12 + ratio * 0.08, life: 0.14 });
          this.fx.light(muzzle, ch.color, 6 + ratio * 10, 0.18, 22);
        }

        const hud = document.getElementById('hold-charge-hud');
        const fill = document.getElementById('hold-charge-fill');
        const lbl = document.getElementById('hold-charge-label');
        if (hud && fill && lbl) {
          hud.classList.remove('hidden');
          fill.style.width = `${Math.round(ratio * 100)}%`;
          lbl.textContent =
            ratio >= 0.98
              ? `CARGA MÁXIMA 200%! SOLTE PARA DISPARAR (${ch.skill.name})`
              : `SEGURANDO PODER: ${ch.skill.name} (${Math.round(100 + ratio * 100)}%)`;
        }
      }
    }

    // 2. Update Active Status Debuffs (Burn & Freeze visual feedback + DoT)
    for (let i = this.activeStatuses.length - 1; i >= 0; i--) {
      const st = this.activeStatuses[i];
      st.life += dt;
      if (st.life >= st.dur || !st.target || st.target.dead) {
        this.activeStatuses.splice(i, 1);
        continue;
      }
      st.tick += dt;
      if (st.kind === 'burn' && st.tick >= 0.32) {
        const dmg = st.dps * st.tick;
        st.tick = 0;
        this.fx.aura(st.target.position, st.color, { radius: 0.7, count: 3, rise: 5, size: 1.2 });
        if (st.cb?.onHitTarget) {
          st.cb.onHitTarget(st.caster, st.target, dmg, new THREE.Vector3(0, 0.4, 0), st.color);
        }
      } else if (st.kind === 'freeze' && st.tick >= 0.25) {
        st.tick = 0;
        this.fx.burst(st.target.position.clone().setY(1.0), {
          count: 3,
          frame: FRAME.shard,
          color: 0xffffff,
          color2: 0x38bdf8,
          speed: 3,
          size: 0.9,
          life: 0.35
        });
      }
    }

    // 3. Update Allied 3D Army Units (Doombots firing emerald plasma beams, Clones & Mahoraga blitzing!)
    for (let i = this.alliedUnits.length - 1; i >= 0; i--) {
      const u = this.alliedUnits[i];
      u.life += dt;
      if (u.life >= u.duration || !u.owner || u.owner.dead) {
        this.fx.shockRing(u.position, 3.6, u.color, 0.32);
        this.fx.sparks(u.position.clone().setY(1.0), { count: 14, color: u.color, speed: 18 });
        this.group.remove(u.rig.root);
        this.engine.disposeObject(u.rig.root);
        this.alliedUnits.splice(i, 1);
        continue;
      }

      u.atkCooldown = Math.max(0, u.atkCooldown - dt);
      let nearest = null;
      let bestDist = 36;
      for (let j = 0; j < u.targets.length; j++) {
        const t = u.targets[j];
        if (!t || t.dead) continue;
        const d = t.position.distanceTo(u.position);
        if (d < bestDist) {
          bestDist = d;
          nearest = t;
        }
      }

      if (nearest) {
        const toEnemy = nearest.position.clone().sub(u.position).setY(0);
        const dist = Math.max(0.01, toEnemy.length());
        const dir = toEnemy.divideScalar(dist);
        u.rotationY = Math.atan2(dir.x, dir.z);

        const stopRange = u.firesLasers ? 8.5 : 2.3;
        if (dist > stopRange) {
          u.state = u.canFly ? 'fly' : 'run';
          u.position.addScaledVector(dir, 11.0 * dt);
          if (u.canFly) u.position.y = 1.65 + Math.sin(elapsedTime * 4 + i) * 0.35;
        } else {
          u.state = u.firesLasers ? 'skill_beam' : 'punch1';
        }

        if (u.atkCooldown <= 0) {
          if (u.firesLasers && dist <= 24) {
            u.atkCooldown = 0.95;
            const shotOrigin = u.position.clone().add(new THREE.Vector3(0, 1.35, 0));
            const targetHit = nearest.position.clone().add(new THREE.Vector3(0, 1.0, 0));
            // Real glowing plasma laser streak from Doombot / Iron Legion hand to enemy!
            this.fx.streaks.segment(
              shotOrigin.x,
              shotOrigin.y,
              shotOrigin.z,
              targetHit.x,
              targetHit.y,
              targetHit.z,
              new THREE.Color(u.color),
              { width: 0.24, life: 0.2, uniform: true }
            );
            this.fx.streaks.segment(
              shotOrigin.x,
              shotOrigin.y,
              shotOrigin.z,
              targetHit.x,
              targetHit.y,
              targetHit.z,
              new THREE.Color(0xffffff),
              { width: 0.09, life: 0.2, uniform: true }
            );
            this.fx.flashSphere(targetHit, 1.3, u.color, 0.2);
            this.fx.sparks(targetHit, { count: 8, color: lighten(u.color, 0.5), speed: 16 });
            this.audio.playPower('projectile');
            combatCallbacks.onHitTarget(
              u.owner,
              nearest,
              u.atkDamage,
              dir.clone().multiplyScalar(5).setY(1.5),
              u.color
            );
          } else if (dist <= 3.1) {
            u.atkCooldown = 0.72;
            u.state = Math.random() < 0.5 ? 'punch2' : 'kick';
            this.fx.sparks(nearest.position.clone().setY(1.1), { count: 8, color: u.color, speed: 16 });
            combatCallbacks.onHitTarget(
              u.owner,
              nearest,
              u.atkDamage,
              dir.clone().multiplyScalar(7.5).setY(2),
              u.color
            );
          }
        }
      } else {
        u.state = 'idle';
      }

      this.arenaManager.clampToArena(u.position);
      u.rig.root.position.copy(u.position);
      u.rig.root.rotation.y = u.rotationY;
      animateCharacterRig(u.rig, u.state, elapsedTime + i, dt, {
        stateProgress: 0.5,
        moving: u.state === 'run' || u.state === 'fly',
        auraActive: true
      });
    }
  }
}
