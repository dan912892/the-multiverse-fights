// THE MULTIVERSE FIGHTS — V5 (Opus) TECHNIQUE KIT
// Shared context + reusable gameplay builders that every signature technique is composed from:
//   projectile(), beam(), dash(), ticker(), summon(), domain(), hit helpers, status effects, screen FX.
// A technique is: { id, name, holdable, anim, run(ctx) }. Registering a new power never touches combat code.
import * as THREE from '../../vendor/three.module.js';
import { FRAME, makeEnergyMaterial, makeFlowMaterial, makeSlashMaterial, makeCrescentGeometry, getTex } from './FXCore.js';

export const TECHNIQUES = {};

export function registerTechniques(list) {
  list.forEach((t) => {
    TECHNIQUES[t.id] = t;
  });
}

const UP = new THREE.Vector3(0, 1, 0);
const tmpV = new THREE.Vector3();

export function lighten(hex, k = 0.45) {
  return new THREE.Color(hex).lerp(new THREE.Color(0xffffff), k).getHex();
}
export function darken(hex, k = 0.5) {
  return new THREE.Color(hex).lerp(new THREE.Color(0x000000), k).getHex();
}

export class TechCtx {
  constructor(ps, caster, skill, aimDir, targets, cb) {
    this.ps = ps;
    this.fx = ps.fx;
    this.audio = ps.audio;
    this.caster = caster;
    this.skill = skill;
    this.targets = targets || [];
    this.cb = cb;
    this.color = skill.color ?? caster.data?.visual?.accentColor ?? 0x38bdf8;
    this.color2 = skill.color2 ?? lighten(this.color, 0.55);
    this.charge = skill.chargeMult || 1;
    const dmgMult = (caster.damageMultiplier || 1) * (caster.transformMultiplier || 1);
    this.dmg = (skill.damage || 40) * ((caster.stats?.strength || 80) / 80) * dmgMult * this.charge;
    this.range = (skill.range || 22) * (0.85 + this.charge * 0.15);
    this.scale = caster.scaleMultiplier || 1;
    this.dir = aimDir.clone().normalize();
    this.flat = new THREE.Vector3(this.dir.x, 0, this.dir.z);
    if (this.flat.lengthSq() < 0.001) this.flat.set(Math.sin(caster.rotationY || 0), 0, Math.cos(caster.rotationY || 0));
    this.flat.normalize();
    this.right = new THREE.Vector3().crossVectors(this.flat, UP).normalize();
    this.pos = caster.position.clone();
    this.chest = this.pos.clone().add(new THREE.Vector3(0, 1.3 * this.scale, 0));
    this.head = this.pos.clone().add(new THREE.Vector3(0, 1.75 * this.scale, 0));
    this.origin = ps._getMuzzleWorldPos(caster, this.dir, false);
    this.isPlayer = Boolean(caster.isPlayer);
  }

  // live aim (player keeps steering beams/projectiles with the camera)
  aim() {
    if (this.isPlayer && this.ps.cutscenes?.cameraSystem) return this.ps.cutscenes.cameraSystem.getAimDirection();
    return this.dir;
  }
  flatAim() {
    const a = this.aim();
    const f = new THREE.Vector3(a.x, 0, a.z);
    if (f.lengthSq() < 0.001) return this.flat.clone();
    return f.normalize();
  }
  alive() {
    return this.caster && !this.caster.dead;
  }
  muzzle(dir = this.aim(), optic = false) {
    return this.ps._getMuzzleWorldPos(this.caster, dir, optic);
  }
  ground(dist) {
    const p = this.caster.position.clone().addScaledVector(this.flat, dist);
    p.y = 0;
    this.ps.arenaManager.clampToArena(p);
    return p;
  }
  // Best target in front (aim-assist), or a point at `fallback` distance
  targetPoint(maxDist = 26, fallback = 12) {
    let best = null;
    let bestScore = Infinity;
    for (const t of this.targets) {
      if (!t || t.dead) continue;
      tmpV.copy(t.position).sub(this.caster.position);
      const d = tmpV.length();
      if (d > maxDist) continue;
      tmpV.y = 0;
      tmpV.normalize();
      const facing = tmpV.dot(this.flat);
      if (facing < 0.2) continue;
      const score = d * (2 - facing);
      if (score < bestScore) {
        bestScore = score;
        best = t;
      }
    }
    if (best) return { point: best.position.clone().setY(0), target: best };
    return { point: this.ground(fallback), target: null };
  }
  nearest(from, maxDist = 30, exclude = null) {
    let best = null;
    let bd = maxDist;
    for (const t of this.targets) {
      if (!t || t.dead || (exclude && exclude.has(t))) continue;
      const d = t.position.distanceTo(from);
      if (d < bd) {
        bd = d;
        best = t;
      }
    }
    return best;
  }
  enemiesIn(center, radius) {
    return this.targets.filter((t) => t && !t.dead && Math.hypot(t.position.x - center.x, t.position.z - center.z) <= radius + (t.radius || 0.7));
  }

  // -------------------- damage --------------------
  hit(t, mult = 1, kbVec = null, o = {}) {
    if (!t || t.dead) return;
    const kb = kbVec || new THREE.Vector3(0, 2, 0);
    this.cb.onHitTarget(this.caster, t, this.dmg * mult, kb, o.color ?? this.color);
    if (o.status) this.status(t, o.status);
  }
  hitRadial(center, radius, mult = 1, kb = 10, o = {}) {
    const hits = [];
    for (const t of this.targets) {
      if (!t || t.dead) continue;
      const d = Math.hypot(t.position.x - center.x, t.position.z - center.z);
      if (d > radius + (t.radius || 0.7)) continue;
      if (o.minY !== undefined && t.position.y < o.minY) continue;
      const push = t.position.clone().sub(center).setY(0);
      if (push.lengthSq() < 0.01) push.copy(this.flat);
      push.normalize();
      if (o.pull) push.multiplyScalar(-1);
      push.multiplyScalar(kb).setY(o.lift ?? Math.min(9, kb * 0.35));
      const falloff = o.falloff === false ? 1 : 1 - Math.min(0.45, (d / Math.max(0.1, radius)) * 0.45);
      this.hit(t, mult * falloff, push, o);
      hits.push(t);
    }
    this.ps.arenaManager.damageDestructiblesInRadius(center, radius, this.dmg * mult, this.ps.engine.particles, this.audio);
    return hits;
  }
  hitLine(a, b, width, mult = 1, kb = 8, o = {}) {
    const hits = [];
    const dir = b.clone().sub(a).setY(0).normalize();
    for (const t of this.targets) {
      if (!t || t.dead || (o.exclude && o.exclude.has(t))) continue;
      const d = this.ps._pointToSegmentDist(t.position, a, b);
      if (d <= width + (t.radius || 0.7)) {
        const push = dir.clone().multiplyScalar(kb).setY(o.lift ?? 2.5);
        this.hit(t, mult, push, o);
        hits.push(t);
        if (o.exclude) o.exclude.add(t);
      }
    }
    this.ps.arenaManager.damageDestructiblesInRadius(b, width + 1.5, this.dmg * mult, this.ps.engine.particles, this.audio);
    return hits;
  }
  hitCone(origin, dir, range, halfAngle, mult = 1, kb = 12, o = {}) {
    const hits = [];
    const f = new THREE.Vector3(dir.x, 0, dir.z).normalize();
    const cosA = Math.cos(halfAngle);
    for (const t of this.targets) {
      if (!t || t.dead) continue;
      const to = t.position.clone().sub(origin).setY(0);
      const d = to.length();
      if (d > range + (t.radius || 0.7)) continue;
      if (d > 1.2 && to.normalize().dot(f) < cosA) continue;
      this.hit(t, mult, f.clone().multiplyScalar(kb).setY(o.lift ?? 3), o);
      hits.push(t);
    }
    this.ps.arenaManager.damageDestructiblesInRadius(origin.clone().addScaledVector(f, range * 0.6), range * 0.5, this.dmg * mult, this.ps.engine.particles, this.audio);
    return hits;
  }
  // status: { stun: s, slow: s, burn: {dps, dur, color, frame}, lift: s, freeze: s }
  status(t, s) {
    this.ps.applyStatus(t, s, this);
  }

  // -------------------- feel --------------------
  pose(state, dur = 0.45) {
    this.caster.state = state;
    this.caster.stateTimer = 0;
    this.caster.stateDuration = dur;
  }
  shake(i = 0.4, d = 0.25) {
    if (this.cb.onScreenShake) this.cb.onScreenShake(i, d);
  }
  flash(c = 0xffffff, a = 0.5, d = 0.25) {
    if (this.isPlayer || a > 0.6) this.fx.screenFlash(c, a, d);
  }
  speedLines(d = 0.5, c = 0xffffff) {
    if (this.isPlayer) this.fx.speedLines(d, c);
  }
  hitStop(s = 0.06) {
    this.ps.requestHitStop(s);
  }
  sfx(kind, arg) {
    const a = this.audio;
    if (!a) return;
    try {
      if (kind === 'boom') a.playExplosion(arg ?? 1);
      else if (kind === 'impact') a.playImpact(arg ?? 0.8);
      else if (kind === 'transform') a.playTransform();
      else if (kind === 'horn') a.playBossHorn();
      else if (kind === 'punch') a.playPunch(Boolean(arg));
      else a.playPower(kind);
    } catch (err) {
      /* audio is optional */
    }
  }

  // -------------------- builders --------------------
  // Repeated ticks over time: fn(i, t01, e)
  ticker(interval, duration, fn, onEnd) {
    let acc = interval; // fire immediately
    let i = 0;
    return this.fx.add({
      life: duration,
      update: (e, t, dt) => {
        acc += dt;
        while (acc >= interval) {
          acc -= interval;
          if (!this.alive() && !e.persist) {
            e.age = e.life;
            return;
          }
          fn(i++, t, e);
        }
      },
      onEnd
    });
  }

  // Generic projectile. cfg: {origin, dir, speed, radius, range, homing, pierce, mesh(Object3D), spin,
  //  trail(fn(pos, dt)), onHit(t, pos), onEnd(pos, reason), hitMult, kb, gravity, maxHits, steer}
  projectile(cfg) {
    const obj = cfg.mesh || new THREE.Group();
    const pos = (cfg.origin || this.origin).clone();
    obj.position.copy(pos);
    const dir = (cfg.dir || this.aim()).clone().normalize();
    const vel = dir.clone().multiplyScalar(cfg.speed ?? 30);
    const hitSet = new Set();
    let traveled = 0;
    let hits = 0;
    const range = cfg.range ?? this.range + 8;
    const radius = cfg.radius ?? 1;
    const p = {
      obj,
      pos,
      vel,
      dir,
      done: false,
      end: (reason) => {
        if (p.done) return;
        p.done = true;
        if (cfg.onEnd) cfg.onEnd(obj.position.clone(), reason);
        e.age = e.life;
      }
    };
    const e = this.fx.add({
      obj,
      life: cfg.maxLife ?? 6,
      update: (ef, t, dt) => {
        if (p.done) return;
        if (cfg.homing) {
          const tgt = this.nearest(obj.position, cfg.homingRange ?? 24, cfg.pierce ? hitSet : null);
          if (tgt) {
            const want = tgt.position.clone().add(new THREE.Vector3(0, (tgt.height || 1.8) * 0.5, 0)).sub(obj.position).normalize();
            const spd = vel.length();
            vel.normalize().lerp(want, Math.min(1, dt * (cfg.homing === true ? 5 : cfg.homing))).normalize().multiplyScalar(spd);
          }
        }
        if (cfg.steer && this.isPlayer) {
          const spd = vel.length();
          vel.normalize().lerp(this.aim(), Math.min(1, dt * cfg.steer)).normalize().multiplyScalar(spd);
        }
        if (cfg.gravity) vel.y += cfg.gravity * dt;
        if (cfg.accel) vel.multiplyScalar(1 + cfg.accel * dt);
        const step = vel.length() * dt;
        obj.position.addScaledVector(vel, dt);
        traveled += step;
        if (cfg.faceVel) obj.lookAt(obj.position.clone().add(vel));
        if (cfg.spin) obj.rotation.y += cfg.spin * dt;
        if (cfg.update) cfg.update(obj, dt, t, p);
        if (cfg.trail) cfg.trail(obj.position, dt, p);
        // collisions
        for (const tg of this.targets) {
          if (!tg || tg.dead || hitSet.has(tg)) continue;
          const c = tg.position.clone().add(new THREE.Vector3(0, (tg.height || 1.8) * 0.5, 0));
          if (c.distanceTo(obj.position) <= radius + (tg.radius || 0.75)) {
            hitSet.add(tg);
            hits++;
            if (cfg.onHit) cfg.onHit(tg, obj.position.clone(), p);
            else this.hit(tg, cfg.hitMult ?? 1, vel.clone().normalize().multiplyScalar(cfg.kb ?? 10).setY(3));
            if (!cfg.pierce || (cfg.maxHits && hits >= cfg.maxHits)) {
              p.end('hit');
              return;
            }
          }
        }
        if (obj.position.y < (cfg.groundY ?? 0.15)) {
          p.end('ground');
          return;
        }
        if (traveled >= range) p.end('range');
      }
    });
    return p;
  }

  // Energy orb mesh (shader sphere + inner white core + optional rings)
  orb(radius, color = this.color, o = {}) {
    const g = new THREE.Group();
    const mat = makeEnergyMaterial(color, { intensity: o.intensity ?? 1.8, freq: o.freq ?? 2.4, speed: o.speed ?? 3, swirl: o.swirl ?? 1.2, core: o.core });
    const shell = new THREE.Mesh(this.fx.geo.sphere, mat);
    shell.scale.setScalar(radius);
    g.add(shell);
    const coreMat = new THREE.MeshBasicMaterial({ color: o.core ?? 0xffffff, transparent: true, opacity: o.coreOpacity ?? 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    const core = new THREE.Mesh(this.fx.geo.sphereLo, coreMat);
    core.scale.setScalar(radius * (o.coreScale ?? 0.5));
    g.add(core);
    g.userData.shellMat = mat;
    g.userData.shell = shell;
    g.userData.core = core;
    g.userData.tick = (dt) => {
      mat.uniforms.uTime.value += dt;
    };
    return g;
  }

  // Ring (torus) mesh for auras / shock discs
  ring(radius, color, thickness = 0.06, opacity = 1) {
    const m = new THREE.Mesh(
      this.fx.geo.torus,
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    m.scale.set(radius, radius, radius * (thickness / 0.06));
    return m;
  }

  // Crescent slash mesh (flat, in XZ plane; rotate as needed)
  crescent(radius, width, color = this.color, arc = Math.PI * 0.95, edge = 0xffffff) {
    const geo = makeCrescentGeometry(radius, width, arc, 40);
    const mat = makeSlashMaterial(color, { edge });
    const m = new THREE.Mesh(geo, mat);
    m.userData.mat = mat;
    return m;
  }

  // Continuous beam. cfg: {length, width, duration, style:'ki'|'cero'|'laser'|'dark'|'holy', color, color2,
  //  optic, twin, dpsMult, kb, follow(true), originFn, onTick(end, origin), endBlast}
  beam(cfg = {}) {
    const color = cfg.color ?? this.color;
    const color2 = cfg.color2 ?? this.color2;
    const length = cfg.length ?? Math.max(28, this.range + 10);
    const width = (cfg.width ?? 1.2) * Math.sqrt(this.charge);
    const duration = (cfg.duration ?? 1.4) * (0.85 + this.charge * 0.15);
    const style = cfg.style || 'ki';
    const root = new THREE.Group();
    const outerMat = makeFlowMaterial(color, { scroll: style === 'laser' ? 9 : 5, twist: style === 'ki' ? 1.5 : 0.4, repeatU: 2.5, repeatV: 10, intensity: 1.9, white: 0.25 });
    const midMat = makeFlowMaterial(color2, { scroll: 8, twist: -2.0, repeatU: 3, repeatV: 14, intensity: 2.2, white: 0.5 });
    const outer = new THREE.Mesh(this.fx.geo.beam, outerMat);
    const mid = new THREE.Mesh(this.fx.geo.beam, midMat);
    const core = new THREE.Mesh(
      this.fx.geo.beam,
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    root.add(outer, mid, core);
    const muzzleOrb = this.orb(width * 1.25, color, { intensity: 2.2 });
    const endOrb = this.orb(width * 1.6, color, { intensity: 2.4 });
    this.fx.group.add(muzzleOrb, endOrb);
    // spiral rings travelling down the beam (ki style) / pulse discs (cero) / hex rings (laser)
    const rings = [];
    const ringCount = style === 'laser' ? 6 : 5;
    for (let i = 0; i < ringCount; i++) {
      const r = this.ring(width * (style === 'cero' ? 2.2 : 1.6), i % 2 ? color2 : color, style === 'cero' ? 0.12 : 0.07, 0.85);
      root.add(r);
      rings.push(r);
    }
    const hitSet = new Set();
    let tickAcc = 0;
    let groundAcc = 0;
    const self = this;
    const dpsMult = cfg.dpsMult ?? 1.1;
    const curDir = (cfg.dir || this.aim()).clone().normalize();
    this.fx.light(this.origin, color, 10, duration, 30);
    const e = this.fx.add({
      obj: root,
      life: duration,
      update: (ef, t, dt) => {
        if (!self.alive()) {
          ef.age = ef.life;
          return;
        }
        if (cfg.follow !== false) curDir.lerp(self.aim(), Math.min(1, dt * 10)).normalize();
        const origin = cfg.originFn ? cfg.originFn(curDir) : self.muzzle(curDir, cfg.optic);
        let len = length;
        // clamp beam at the ground so it scorches a trench instead of disappearing
        if (curDir.y < -0.02) len = Math.min(length, (origin.y - 0.1) / -curDir.y);
        const end = origin.clone().addScaledVector(curDir, len);
        const grow = Math.min(1, t * 8);
        const fade = t > 0.85 ? 1 - (t - 0.85) / 0.15 : 1;
        const pulse = 1 + Math.sin(ef.age * 40) * 0.08;
        const w = width * grow * fade * pulse;
        root.position.copy(origin);
        root.lookAt(end);
        outer.scale.set(w * 1.0, w * 1.0, len);
        mid.scale.set(w * 0.62, w * 0.62, len);
        core.scale.set(w * 0.28, w * 0.28, len);
        outerMat.uniforms.uTime.value += dt;
        midMat.uniforms.uTime.value += dt;
        outerMat.uniforms.uOpacity.value = fade;
        midMat.uniforms.uOpacity.value = fade;
        rings.forEach((r, i) => {
          const ph = (ef.age * (style === 'laser' ? 2.2 : 1.3) + i / rings.length) % 1;
          r.position.set(0, 0, ph * len);
          const s = style === 'cero' ? w * (1.6 + Math.sin(ph * 6.28) * 0.5) : w * (1.25 + (1 - ph) * 0.6);
          r.scale.set(s, s, s);
          r.material.opacity = (1 - ph) * 0.85 * fade;
          r.rotation.z += dt * 4;
        });
        muzzleOrb.position.copy(origin);
        muzzleOrb.scale.setScalar(grow * fade * (1 + Math.sin(ef.age * 30) * 0.12));
        muzzleOrb.userData.tick(dt);
        endOrb.position.copy(end);
        endOrb.scale.setScalar(grow * fade * (1.1 + Math.sin(ef.age * 24) * 0.2));
        endOrb.userData.tick(dt);
        // particles along beam + impact spray
        self.fx.burst(end, { count: 3, frame: FRAME.flame, color: 0xffffff, color2: color, speed: 9, size: w * 2.2, size2: w * 3, life: 0.4, drag: 2.5 });
        self.fx.sparks(end, { count: 3, color: color2, speed: 22, life: 0.4 });
        const alongT = Math.random();
        const along = origin.clone().lerp(end, alongT);
        self.fx.burst(along, { count: 1, frame: FRAME.glow, color: color2, color2: color, speed: 3, size: w * 1.2, size2: 0.1, life: 0.35 });
        if (style === 'ki' && Math.random() < 0.5) {
          self.fx.lightning(along, along.clone().add(new THREE.Vector3((Math.random() - 0.5) * w * 4, (Math.random() - 0.5) * w * 4, (Math.random() - 0.5) * w * 4)), color2, { segments: 4, width: 0.06, life: 0.1, branches: 0 });
        }
        groundAcc += dt;
        if (end.y < 1.2 && groundAcc > 0.12) {
          groundAcc = 0;
          self.fx.crackDecal(end, w * 2.4, color, 1.8);
          self.fx.rocks(end, 2, 8, 0.6, { radius: w });
          self.fx.burst(end, { smoke: true, count: 3, frame: FRAME.smoke, color: 0x3b3b3b, color2: 0x151515, speed: 4, size: w * 2.5, size2: w * 5, life: 1.2, lift: 2, alpha: 0.6 });
        }
        if (cfg.onTick) cfg.onTick(end, origin, dt);
        tickAcc += dt;
        if (tickAcc >= 0.1) {
          const dmgK = tickAcc;
          tickAcc = 0;
          for (const tg of self.targets) {
            if (!tg || tg.dead) continue;
            const d = self.ps._pointToSegmentDist(tg.position, origin, end);
            if (d <= w + (tg.radius || 0.8)) {
              self.hit(tg, dpsMult * dmgK * 1.6, curDir.clone().multiplyScalar(cfg.kb ?? 4).setY(1.2), { status: cfg.status });
              hitSet.add(tg);
            }
          }
          self.ps.arenaManager.damageDestructiblesInRadius(end, w + 2, self.dmg * dmgK, self.ps.engine.particles, self.audio);
          self.shake(0.12 * Math.min(2, width), 0.1);
        }
      },
      onEnd: () => {
        self.fx.group.remove(muzzleOrb, endOrb);
        self.ps.engine.disposeObject(muzzleOrb);
        self.ps.engine.disposeObject(endOrb);
        if (cfg.endBlast && self.alive()) {
          const o = self.muzzle(curDir, cfg.optic);
          const endP = o.addScaledVector(curDir, length * 0.6);
          if (curDir.y < -0.02) endP.y = Math.max(0.3, endP.y);
          cfg.endBlast(endP);
        }
      }
    });
    this.pose(cfg.anim || 'skill_beam', duration);
    return e;
  }

  // Dash the caster to a point over `dur`, leaving a trail. onArrive(pos)
  dash(to, dur = 0.18, o = {}) {
    const from = this.caster.position.clone();
    const dest = to.clone();
    dest.y = o.keepY ? from.y : Math.max(0, dest.y);
    this.ps.arenaManager.clampToArena(dest);
    const c = this.caster;
    c.invulnTimer = Math.max(c.invulnTimer || 0, dur + 0.15);
    const fl = dest.clone().sub(from).setY(0);
    if (fl.lengthSq() > 0.01) c.rotationY = Math.atan2(fl.x, fl.z);
    const hitSet = new Set();
    this.pose(o.anim || 'dodge', dur + 0.12);
    return this.fx.add({
      life: dur,
      update: (e, t) => {
        if (!this.alive()) return;
        const k = o.ease === false ? t : 1 - Math.pow(1 - t, 2);
        const prev = c.position.clone();
        c.position.lerpVectors(from, dest, k);
        if (o.arc) c.position.y = from.y + Math.sin(t * Math.PI) * o.arc;
        c.velocity.set(0, 0, 0);
        if (o.trail) o.trail(c.position.clone(), prev);
        else {
          this.fx.burst(c.position.clone().add(new THREE.Vector3(0, 1, 0)), { count: 4, frame: FRAME.glow, color: this.color2, color2: this.color, speed: 1.5, size: 1.6, size2: 0.2, life: 0.35 });
        }
        if (o.hitWidth) this.hitLine(prev, c.position.clone(), o.hitWidth, o.hitMult ?? 0.8, o.kb ?? 8, { exclude: hitSet, status: o.status });
      },
      onEnd: () => {
        if (o.onArrive && this.alive()) o.onArrive(c.position.clone());
      }
    });
  }

  // Summons real articulated allies (reuses PowerSystem army AI)
  summon(type, count, o = {}) {
    const n = Math.min(o.max ?? 6, count);
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + (o.angle0 ?? 0);
      const r = o.radius ?? 3.4;
      const p = this.caster.position.clone().add(new THREE.Vector3(Math.cos(ang) * r, 0, Math.sin(ang) * r));
      this.fx.delay(i * (o.stagger ?? 0.12), () => {
        if (!this.alive()) return;
        if (o.spawnFx) o.spawnFx(p.clone());
        this.ps._spawnAlliedSoldier(this.caster, p, type, this.dmg * (o.dmgMult ?? 0.45), o.color ?? this.color, this.targets, o);
      });
    }
  }

  // Hemisphere domain shell with custom shader sky. style: 'void' | 'shrine' | 'cosmic' | 'inferno' | 'ice' | 'holy' | 'blood'
  domainShell(center, radius, style, color, life) {
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(color) }, uStyle: { value: { void: 0, shrine: 1, cosmic: 2, inferno: 3, ice: 4, holy: 5, blood: 6 }[style] ?? 2 }, uOpacity: { value: 0 } },
      vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform float uTime; uniform vec3 uColor; uniform float uStyle; uniform float uOpacity; varying vec3 vP;
        float h(vec3 p){ p = fract(p*0.3183+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float n3(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);
          return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
        float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n3(p); p*=2.1; a*=.5;} return s; }
        void main(){
          vec3 p = vP; vec3 col; float a = 1.0;
          if (uStyle < 0.5) { // INFINITE VOID: deep galaxy with stars & bright core
            float n = fbm(p*3.0 + vec3(uTime*0.05));
            float stars = step(0.985, h(floor(p*220.0)));
            float swirl = fbm(vec3(atan(p.z,p.x)*2.0 + uTime*0.2, p.y*4.0, length(p.xz)*3.0));
            col = mix(vec3(0.01,0.01,0.04), uColor*0.9, pow(swirl,2.5)) + vec3(0.9,0.85,1.0)*stars*2.0 + vec3(1.0)*pow(n,6.0)*2.0;
          } else if (uStyle < 1.5) { // MALEVOLENT SHRINE: blood-red sky with black clouds and slashes
            float n = fbm(p*4.0 + vec3(0.0, uTime*0.3, 0.0));
            float cuts = step(0.97, fract((p.x+p.y*0.7)*14.0 + uTime*0.8)) + step(0.975, fract((p.z-p.y*0.6)*11.0 - uTime*0.6));
            col = mix(vec3(0.35,0.0,0.02), vec3(0.02,0.0,0.0), n) + vec3(1.0,0.9,0.9)*cuts*1.5;
          } else if (uStyle < 2.5) { // COSMIC
            float n = fbm(p*3.5 + vec3(uTime*0.1));
            col = mix(vec3(0.02,0.02,0.06), uColor*1.4, pow(n,2.0)) + vec3(1.0)*step(0.99, h(floor(p*180.0)))*1.5;
          } else if (uStyle < 3.5) { // INFERNO
            float n = fbm(p*4.0 + vec3(0.0,-uTime*0.8,0.0));
            col = mix(vec3(0.15,0.0,0.0), vec3(1.6,0.55,0.08), pow(n,1.6));
          } else if (uStyle < 4.5) { // ICE
            float n = fbm(p*5.0 + vec3(uTime*0.05));
            col = mix(vec3(0.6,0.85,1.0), vec3(0.05,0.2,0.45), n) * 1.2;
          } else if (uStyle < 5.5) { // HOLY
            float n = fbm(p*3.0 + vec3(0.0,uTime*0.2,0.0));
            col = mix(vec3(1.4,1.25,0.8), uColor, n*0.6);
          } else { // BLOOD
            float n = fbm(p*4.0 + vec3(uTime*0.2));
            col = mix(vec3(0.3,0.0,0.05), vec3(1.2,0.05,0.2), pow(n,2.0));
          }
          gl_FragColor = vec4(col, a * uOpacity);
        }`,
      transparent: true,
      depthWrite: false,
      side: THREE.BackSide
    });
    const geo = new THREE.SphereGeometry(radius, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const dome = new THREE.Mesh(geo, mat);
    dome.position.set(center.x, 0, center.z);
    dome.renderOrder = 2;
    const floorMat = new THREE.MeshBasicMaterial({ map: getTex('sigil'), color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const floor = new THREE.Mesh(this.fx.geo.ground, floorMat);
    floor.scale.setScalar(radius * 1.8);
    floor.position.set(center.x, 0.07, center.z);
    const g = new THREE.Group();
    g.add(dome, floor);
    return this.fx.add({
      obj: g,
      life,
      update: (e, t, dt) => {
        mat.uniforms.uTime.value += dt;
        const o = t < 0.08 ? t / 0.08 : t > 0.9 ? (1 - t) / 0.1 : 1;
        mat.uniforms.uOpacity.value = o * 0.96;
        floorMat.opacity = o * 0.8;
        floor.rotation.y += dt * 0.4;
        const s = t < 0.08 ? 0.2 + (t / 0.08) * 0.8 : 1;
        dome.scale.setScalar(s);
      }
    });
  }
}

export { FRAME, makeEnergyMaterial, makeFlowMaterial, makeSlashMaterial, makeCrescentGeometry, getTex };
