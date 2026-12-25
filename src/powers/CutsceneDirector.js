// THE MULTIVERSE FIGHTS — V5 (Opus) Widescreen Anime Cutscene Director
// Triggers ONLY on Ultimate / Domain Expansion moves (never on base skills so combat stays fast & fluid).
import * as THREE from '../../vendor/three.module.js';
import { FRAME } from '../fx/FXCore.js';

export class CutsceneDirector {
  constructor(engine, cameraSystem, fxDirector, audio) {
    this.engine = engine;
    this.cameraSystem = cameraSystem;
    this.fx = fxDirector;
    this.audio = audio;

    this.enabled = true;
    this.active = false;
    this.timer = 0;
    this.duration = 1.42;
    this.caster = null;
    this.skill = null;
    this.onComplete = null;
    this._savedCamPos = new THREE.Vector3();
    this._lightningTick = 0;

    this._mountOverlay();
  }

  _mountOverlay() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('ultimate-cutscene-overlay')) return;
    const el = document.createElement('div');
    el.id = 'ultimate-cutscene-overlay';
    el.className = 'ult-cutscene-overlay hidden';
    el.innerHTML = `
      <div class="ult-letterbox top"></div>
      <div class="ult-impact-flash" id="ult-impact-flash"></div>
      <div class="ult-splash-card">
        <span class="ult-caster-tag" id="ult-caster-tag">RYOMEN SUKUNA</span>
        <h2 class="ult-skill-title" id="ult-skill-title">SANTUÁRIO MALEVOLENTE</h2>
      </div>
      <div class="ult-letterbox bottom"></div>
    `;
    document.body.appendChild(el);
  }

  playUltimateCutscene(caster, skill, onExecutePayload) {
    if (!this.enabled || !caster || this.active) {
      onExecutePayload();
      return;
    }

    this.active = true;
    this.timer = 0;
    this.caster = caster;
    this.skill = skill;
    this.onComplete = onExecutePayload;
    this._savedCamPos.copy(this.engine.camera.position);
    this._lightningTick = 0;

    if (caster.rig) caster.rig.root.visible = true;
    this.cameraSystem.fpRig.group.visible = false;

    caster.state = 'transform';
    caster.invulnTimer = Math.max(caster.invulnTimer || 0, this.duration + 0.8);

    const color = skill.color ?? caster.data?.visual?.accentColor ?? 0xfacc15;
    const hexStr = `#${color.toString(16).padStart(6, '0')}`;

    const overlay = document.getElementById('ultimate-cutscene-overlay');
    const casterTag = document.getElementById('ult-caster-tag');
    const titleEl = document.getElementById('ult-skill-title');
    const flashEl = document.getElementById('ult-impact-flash');

    if (casterTag) casterTag.textContent = `${caster.data.name.toUpperCase()} • TÉCNICA SUPREMA`;
    if (titleEl) {
      titleEl.textContent = skill.name.toUpperCase();
      titleEl.style.textShadow = `0 0 28px ${hexStr}, 0 4px 14px rgba(0,0,0,0.95)`;
      titleEl.style.borderColor = hexStr;
    }
    if (flashEl) {
      flashEl.classList.remove('flash-go');
      void flashEl.offsetWidth;
      flashEl.classList.add('flash-go');
    }
    overlay?.classList.remove('hidden');

    this.audio.playTransform();
    this.fx.speedLines(this.duration, color);
    this.fx.shockRing(caster.position, 9.5, color, 0.55);
    this.fx.light(caster.position.clone().add(new THREE.Vector3(0, 1.6, 0)), color, 16, this.duration, 28);
  }

  update(rawDt) {
    if (!this.active || !this.caster) return false;

    this.timer += rawDt;
    const t = Math.min(1, this.timer / this.duration);
    const caster = this.caster;
    const scale = caster.scaleMultiplier || 1;
    const color = this.skill?.color ?? caster.data?.visual?.accentColor ?? 0xfacc15;

    // Dramatic low-angle anime close-up camera orbiting around chest & face!
    const baseYaw = caster.rotationY;
    const sweepAngle = baseYaw + (0.68 - t * 1.18);
    const dist = (2.75 + t * 1.35) * scale;
    const camY = caster.position.y + (1.15 + t * 0.48) * scale;

    this.engine.camera.position.set(
      caster.position.x + Math.sin(sweepAngle) * dist,
      Math.max(0.5, camY),
      caster.position.z + Math.cos(sweepAngle) * dist
    );
    this.engine.camera.lookAt(
      caster.position.x,
      caster.position.y + 1.36 * scale,
      caster.position.z
    );

    // Rising anime aura flames & lightning sparks around hero during close-up!
    this.fx.aura(caster.position, color, { radius: 1.0 * scale, count: 4, rise: 7, size: 1.5 });
    this._lightningTick += rawDt;
    if (this._lightningTick >= 0.18) {
      this._lightningTick = 0;
      const a = Math.random() * Math.PI * 2;
      const p0 = caster.position.clone().add(new THREE.Vector3(0, 1.1 * scale, 0));
      const p1 = caster.position
        .clone()
        .add(new THREE.Vector3(Math.cos(a) * 4.5, 0.3 + Math.random() * 3.8, Math.sin(a) * 4.5));
      this.fx.lightning(p0, p1, color, { segments: 7, width: 0.16, life: 0.22 });
      this.fx.burst(p0, { count: 4, frame: FRAME.star, color: 0xffffff, color2: color, speed: 6, size: 1.3, life: 0.35 });
    }

    if (this.timer >= this.duration) {
      this.active = false;
      document.getElementById('ultimate-cutscene-overlay')?.classList.add('hidden');
      this.cameraSystem._syncPlayerVisibility(caster);
      const cb = this.onComplete;
      this.onComplete = null;
      if (cb) cb();
    }
    return true;
  }
}
