// THE MULTIVERSE FIGHTS - Fighter Entity & Fluid Hybrid Melee/Aerial/Power Combat System
// Implements: Punch, Kick, Heavy Attack, Chain Combos (Punch -> Punch -> Kick -> Special -> Aerial -> Finisher),
// Block, Perfect Counter-Attack, Dodge I-Frames, Jump, Aerial Combat, Dash, Throw/Grapple, Charged Attacks,
// Finishers, Transformations, and Hitbox/Hurtbox resolution.
import * as THREE from '../../vendor/three.module.js';
import {
  buildCharacterRig,
  animateCharacterRig,
  applySkinToRig,
  applyFormMorphToRig
} from '../animations/CharacterModel3D.js';
import { getTransformedLoadout } from '../powers/TransformationLoadouts.js';

export class FighterEntity {
  constructor(charData, scene, isPlayer = true, castShadow = true, skinOverride = null) {
    this.data = charData;
    this.scene = scene;
    this.isPlayer = isPlayer;
    this.skinOverride = skinOverride;

    this.stats = { ...charData.stats };
    this.maxHp = this.stats.hp;
    this.hp = this.maxHp;
    this.maxEnergy = this.stats.energy;
    this.energy = this.maxEnergy;
    this.maxStamina = 100;
    this.stamina = 100;

    this.position = new THREE.Vector3(0, 0, 0);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.rotationY = 0;

    this.radius = (charData.visual?.bulk || 1) * 0.65;
    this.height = (charData.visual?.scale || 1) * 1.9;
    this.scaleMultiplier = charData.visual?.scale || 1.0;

    this.state = 'idle';
    this.stateTimer = 0;
    this.stateDuration = 0;
    this.isMoving = false;
    this.isGrounded = true;
    this.isFlying = false;
    this.isBlocking = false;
    this.blockStartTime = 0;
    this.invulnTimer = 0;
    this.shieldTimer = 0;
    this.shieldAbsorb = 0;
    this.speedBuffTimer = 0;
    this.slowTimer = 0;
    this.dead = false;

    // Hybrid Combo Chain & Melee Cooldowns (Punch & Kick cooldowns!)
    this.comboStep = 0;
    this.comboResetTimer = 0;
    this.comboHits = 0;
    this.comboDisplayTimer = 0;
    this.chargeTime = 0;
    this.isChargingHeavy = false;
    this.punchCooldown = 0;
    this.punchMaxCooldown = 0.44;
    this.kickCooldown = 0;
    this.kickMaxCooldown = 0.92;

    // Base & Active Skill Loadouts (10 skills: slots 0..7 + ultimate slot 8 + passive/finisher slot 9)
    this.baseSkills = charData.baseSkills || charData.skills || [];
    this.skills = [...this.baseSkills];
    this.cooldowns = new Array(this.skills.length).fill(0);

    // Transformation System
    this.transformIndex = -1; // -1 = Base form
    this.transformMultiplier = 1.0;
    this.transformTimer = 0;

    // Multipliers controlled by Upgrades & Dev Menu
    this.damageMultiplier = 1.0;
    this.defenseMultiplier = 1.0;
    this.speedMultiplier = 1.0;

    this.rig = buildCharacterRig(charData.visual, castShadow, skinOverride);
    this.scene.add(this.rig.root);
  }

  setHitboxVisible(visible) {
    if (this.rig && this.rig.hitboxMesh) {
      this.rig.hitboxMesh.visible = visible;
    }
  }

  setCustomScale(mult) {
    this.scaleMultiplier = (this.data.visual?.scale || 1) * mult;
    this.height = 1.9 * this.scaleMultiplier;
    this.radius = 0.65 * (this.data.visual?.bulk || 1) * mult;
    if (this.rig) {
      this.rig.root.scale.setScalar(this.scaleMultiplier);
    }
  }

  activateTransformation(particles, audio) {
    const forms = this.data.transformations || [];
    if (forms.length === 0) {
      this.transformIndex = this.transformIndex === 0 ? -1 : 0;
      if (this.transformIndex === 0) {
        this.transformMultiplier = 1.38;
        this.state = 'transform';
        this.stateTimer = 0;
        this.stateDuration = 0.65;
        this.hp = Math.min(this.maxHp, this.hp + this.maxHp * 0.15);
        this.energy = this.maxEnergy;
        const synthForm = {
          name: 'Despertar Multiversal',
          auraColor: this.data.visual?.accentColor ?? 0xfacc15
        };
        this.skills = getTransformedLoadout(this.data, 0, synthForm);
        this.cooldowns = new Array(this.skills.length).fill(0);
        if (particles) {
          particles.shockwave(this.position, synthForm.auraColor, 8.5, 0.52);
          particles.burst(this.position.clone().add(new THREE.Vector3(0, 1, 0)), synthForm.auraColor, 24, 12, 1.25);
        }
        if (audio) audio.playTransform();
        return { active: true, name: 'Despertar Multiversal', skillsChanged: true };
      } else {
        this.transformMultiplier = 1.0;
        this.skills = [...this.baseSkills];
        this.cooldowns = new Array(this.skills.length).fill(0);
        applyFormMorphToRig(this.rig, this.data.visual, null, this.skinOverride);
        return { active: false, name: 'Forma Base', skillsChanged: true };
      }
    }

    // Cycle through all canonical stages & swap ENTIRE 10-skill loadout for that form!
    this.transformIndex++;
    if (this.transformIndex >= forms.length) {
      this.transformIndex = -1;
      this.transformMultiplier = 1.0;
      this.setCustomScale(1.0);
      this.skills = [...this.baseSkills];
      this.cooldowns = new Array(this.skills.length).fill(0);
      applyFormMorphToRig(this.rig, this.data.visual, null, this.skinOverride);
      return { active: false, name: 'Forma Base', skillsChanged: true };
    }

    const form = forms[this.transformIndex];
    this.transformMultiplier = form.multiplier || 1.5;
    this.state = 'transform';
    this.stateTimer = 0;
    this.stateDuration = 0.72;
    this.invulnTimer = 0.85;
    this.hp = Math.min(this.maxHp, this.hp + this.maxHp * 0.22);
    this.energy = this.maxEnergy;

    // Swap full 10-skill loadout to the new transformation's exclusive powers!
    this.skills = getTransformedLoadout(this.data, this.transformIndex, form);
    this.cooldowns = new Array(this.skills.length).fill(0);

    this.setCustomScale(form.scaleBoost || 1.0);
    applyFormMorphToRig(this.rig, this.data.visual, form, this.skinOverride);

    if (particles) {
      const c = form.auraColor ?? this.data.visual.accentColor ?? 0xfacc15;
      particles.shockwave(this.position, c, 10.5, 0.58);
      particles.shockwave(this.position, 0xffffff, 6.5, 0.4);
      particles.burst(this.position.clone().add(new THREE.Vector3(0, 1.15, 0)), c, 32, 14, 1.4);
    }
    if (audio) audio.playTransform();
    return {
      active: true,
      name: `${form.name} (${this.transformIndex + 1}/${forms.length})`,
      skillsChanged: true
    };
  }

  destroy() {
    if (this.rig && this.rig.root) {
      this.scene.remove(this.rig.root);
    }
  }
}

export class CombatSystem {
  constructor(engine, arenaManager, powerSystem, audio) {
    this.engine = engine;
    this.arenaManager = arenaManager;
    this.powerSystem = powerSystem;
    this.audio = audio;

    this.gravity = -24;
    this.devFlags = {
      invincible: false,
      infiniteHp: false,
      infiniteEnergy: false,
      infiniteStamina: false,
      freeFlight: false,
      superSpeed: false,
      superJump: false,
      zeroCooldown: false
    };

    this.onDamageNumber = null;
    this.onEnemyKilled = null;
    this.onComboUpdated = null;
    this.onScreenShake = null;
  }

  getCallbacks() {
    return {
      onHitTarget: (attacker, target, damage, knockbackVec, color) => {
        this.applyDamage(attacker, target, damage, knockbackVec, color);
      },
      onScreenShake: (intensity, dur) => {
        if (this.onScreenShake) this.onScreenShake(intensity, dur);
      }
    };
  }

  // Core Melee Actions with Real Punch & Kick Cooldowns + Martial Arts Choreography!
  performMelee(fighter, type, aimDir, targets) {
    if (!fighter || fighter.dead) return false;
    if (fighter.state === 'hit' || fighter.state === 'dodge') return false;

    const zeroCd = fighter.isPlayer && this.devFlags.zeroCooldown;
    if (type === 'punch' && !zeroCd && fighter.punchCooldown > 0) return false;
    if (type === 'kick' && !zeroCd && fighter.kickCooldown > 0) return false;

    const flatDir = new THREE.Vector3(aimDir.x, 0, aimDir.z);
    if (flatDir.lengthSq() < 0.001) {
      flatDir.set(Math.sin(fighter.rotationY), 0, Math.cos(fighter.rotationY));
    }
    flatDir.normalize();
    fighter.rotationY = Math.atan2(flatDir.x, flatDir.z);

    let damage = (fighter.stats.strength || 80) * 0.44;
    let range = 3.1 * fighter.scaleMultiplier;
    let knockback = 7.5;
    let anim = 'punch1';
    let duration = 0.32;
    let color = fighter.data?.visual?.accentColor ?? 0x38bdf8;

    if (type === 'punch') {
      if (fighter.comboResetTimer > 0 && fighter.comboStep === 1) {
        anim = 'punch2';
        fighter.comboStep = 2;
        damage *= 1.25;
        fighter.punchMaxCooldown = 0.58;
        fighter.punchCooldown = zeroCd ? 0.05 : 0.58;
      } else {
        anim = 'punch1';
        fighter.comboStep = 1;
        fighter.punchMaxCooldown = 0.36;
        fighter.punchCooldown = zeroCd ? 0.05 : 0.36;
      }
      fighter.comboResetTimer = 1.25;
      duration = 0.32;
      fighter.position.addScaledVector(flatDir, 0.62);
      this.audio.playPunch(false);
    } else if (type === 'kick') {
      anim = 'kick';
      duration = 0.38;
      range = 3.7 * fighter.scaleMultiplier;
      damage *= fighter.comboStep >= 2 ? 1.55 : 1.32;
      knockback = fighter.comboStep >= 2 ? 13.5 : 9.8;
      fighter.kickMaxCooldown = 0.92;
      fighter.kickCooldown = zeroCd ? 0.05 : 0.92;

      if (!fighter.isGrounded) {
        damage *= 1.32;
        fighter.velocity.y = Math.max(fighter.velocity.y, 4.8);
      }
      const isLauncher = fighter.comboStep >= 2;
      fighter.comboStep = 3;
      fighter.comboResetTimer = 1.3;
      fighter.position.addScaledVector(flatDir, 0.82);
      this.audio.playPunch(true);
      this.engine.particles.shockwave(
        fighter.position.clone().add(new THREE.Vector3(0, 0.95, 0)),
        isLauncher ? 0xfacc15 : color,
        2.9,
        0.26
      );

      if (isLauncher) {
        color = 0xfacc15;
      }
    } else if (type === 'heavy') {
      anim = 'heavy';
      duration = 0.38;
      range = 4.2 * fighter.scaleMultiplier;
      const chargeBonus = 1 + Math.min(1.2, fighter.chargeTime * 0.9);
      fighter.chargeTime = 0;
      damage *= 1.95 * chargeBonus;
      knockback = 16.5;
      this.audio.playPunch(true);
      this.engine.particles.shockwave(
        fighter.position.clone().addScaledVector(flatDir, 1.6),
        color,
        3.8,
        0.3
      );
    } else if (type === 'throw') {
      anim = 'punch2';
      duration = 0.34;
      range = 2.6 * fighter.scaleMultiplier;
      damage *= 1.65;
      knockback = 21;
      this.audio.playPunch(true);
    } else if (type === 'finisher') {
      anim = 'finisher';
      duration = 0.48;
      range = 4.8 * fighter.scaleMultiplier;
      damage *= 2.6;
      knockback = 22;
      color = 0xf43f5e;
      this.audio.playExplosion(0.9);
      this.engine.particles.shockwave(fighter.position, color, 5.5, 0.42);
      fighter.comboStep = 0;
    }

    fighter.state = anim;
    fighter.stateTimer = 0;
    fighter.stateDuration = duration;
    this.arenaManager.clampToArena(fighter.position);

    // Hitbox center in front of fighter
    const hitCenter = fighter.position
      .clone()
      .addScaledVector(flatDir, range * 0.55)
      .add(new THREE.Vector3(0, 1.0 * fighter.scaleMultiplier, 0));

    // Query targets via spatial hash if player, otherwise direct list
    const candidates =
      fighter.isPlayer && targets.length > 10
        ? this.engine.spatialHash.queryRadius(hitCenter, range)
        : targets;

    let landed = false;
    for (let i = 0; i < candidates.length; i++) {
      const t = candidates[i];
      if (!t || t.dead || t === fighter) continue;
      const tCenter = t.position.clone().add(new THREE.Vector3(0, (t.height || 1.9) * 0.5, 0));
      if (tCenter.distanceTo(hitCenter) <= range * 0.72 + (t.radius || 0.7)) {
        const upLift = type === 'kick' && fighter.comboStep === 3 ? 7.5 : 2.2;
        const kbVec = flatDir.clone().multiplyScalar(knockback);
        kbVec.y = upLift;
        const totalDmg =
          damage * (fighter.damageMultiplier || 1) * (fighter.transformMultiplier || 1);
        this.applyDamage(fighter, t, totalDmg, kbVec, color);
        landed = true;
      }
    }

    // Break destructible arena props with melee strikes too
    this.arenaManager.damageDestructiblesInRadius(
      hitCenter,
      range * 0.7,
      damage * 1.5,
      this.engine.particles,
      this.audio
    );

    if (landed && fighter.isPlayer) {
      // Restore energy on melee hits (encourages hybrid melee + power combos!)
      fighter.energy = Math.min(fighter.maxEnergy, fighter.energy + 7);
    }
    return landed;
  }

  performDodge(fighter, moveDir, time) {
    if (!fighter || fighter.dead) return false;
    const cost = this.devFlags.infiniteStamina && fighter.isPlayer ? 0 : 18;
    if (fighter.stamina < cost) return false;
    fighter.stamina -= cost;

    const dir = moveDir.lengthSq() > 0.01
      ? moveDir.clone().normalize()
      : new THREE.Vector3(Math.sin(fighter.rotationY), 0, Math.cos(fighter.rotationY));

    fighter.state = 'dodge';
    fighter.stateTimer = 0;
    fighter.stateDuration = 0.28;
    fighter.invulnTimer = 0.34;
    fighter.velocity.x = dir.x * 22;
    fighter.velocity.z = dir.z * 22;

    this.audio.playPower('teleport');
    this.engine.particles.shockwave(
      fighter.position,
      fighter.data?.visual?.accentColor ?? 0x38bdf8,
      2.4,
      0.22
    );
    return true;
  }

  performJump(fighter) {
    if (!fighter || fighter.dead) return;
    if (fighter.isFlying || (fighter.isPlayer && this.devFlags.freeFlight)) {
      fighter.velocity.y = 11;
      return;
    }
    if (fighter.isGrounded) {
      const jumpPower = fighter.isPlayer && this.devFlags.superJump ? 22 : 12.2;
      fighter.velocity.y = jumpPower;
      fighter.isGrounded = false;
      fighter.state = 'jump';
      fighter.stateTimer = 0;
      fighter.stateDuration = 0.35;
      this.audio.playUI(320);
    } else if (fighter.data.canFly) {
      // Double-tap jump in air activates flight for flight-capable heroes!
      fighter.isFlying = true;
      fighter.velocity.y = 3;
      this.audio.playPower('teleport');
    }
  }

  // Supports HOLD-TO-CHARGE powers when button/key is pressed down & released!
  beginSkillPress(fighter, slotIndex, aimDir, targets) {
    if (!fighter || fighter.dead) return false;
    const skill = fighter.skills[slotIndex];
    if (!skill) return false;

    const zeroCd = fighter.isPlayer && this.devFlags.zeroCooldown;
    if (!zeroCd && fighter.cooldowns[slotIndex] > 0) return false;

    const infEn = fighter.isPlayer && this.devFlags.infiniteEnergy;
    const cost = infEn ? 0 : skill.energyCost || 15;
    if (fighter.energy < cost) return false;

    // If skill is holdable (Kamehameha, Rasenshuriken, Hollow Purple, Meteor, Colossal Fist, Black Hole, World Slash), start charging!
    if (skill.holdable && slotIndex !== 8) {
      return this.powerSystem.beginHoldSkill(fighter, slotIndex, skill);
    }

    // Otherwise fire immediately on press
    return this.useSkillSlot(fighter, slotIndex, aimDir, targets);
  }

  endSkillPress(fighter, slotIndex, getAimDir, targets) {
    if (!this.powerSystem.activeCharge) return false;
    if (this.powerSystem.activeCharge.slotIndex !== slotIndex) return false;

    return this.powerSystem.releaseHoldSkill(
      getAimDir,
      targets,
      this.getCallbacks(),
      (caster, idx, sk) => {
        const zeroCd = caster.isPlayer && this.devFlags.zeroCooldown;
        const infEn = caster.isPlayer && this.devFlags.infiniteEnergy;
        const cost = infEn ? 0 : sk.energyCost || 15;
        if (caster.energy < cost) return false;
        caster.energy -= cost;
        caster.cooldowns[idx] = zeroCd ? 0.05 : sk.cooldown || 4;
        const aim = getAimDir();
        const flatDir = new THREE.Vector3(aim.x, 0, aim.z);
        if (flatDir.lengthSq() > 0.001) {
          caster.rotationY = Math.atan2(flatDir.x, flatDir.z);
        }
        caster.state = sk.mechanic === 'beam' ? 'skill_beam' : 'skill_cast';
        caster.stateTimer = 0;
        caster.stateDuration = sk.mechanic === 'beam' ? (sk.duration || 1.3) : 0.45;
        return true;
      }
    );
  }

  useSkillSlot(fighter, slotIndex, aimDir, targets) {
    if (!fighter || fighter.dead) return false;
    const skill = fighter.skills[slotIndex];
    if (!skill) return false;

    const zeroCd = fighter.isPlayer && this.devFlags.zeroCooldown;
    if (!zeroCd && fighter.cooldowns[slotIndex] > 0) return false;

    const infEn = fighter.isPlayer && this.devFlags.infiniteEnergy;
    const cost = infEn ? 0 : skill.energyCost || 15;
    if (fighter.energy < cost) return false;

    fighter.energy -= cost;
    fighter.cooldowns[slotIndex] = zeroCd ? 0.05 : skill.cooldown || 4;

    const flatDir = new THREE.Vector3(aimDir.x, 0, aimDir.z);
    if (flatDir.lengthSq() > 0.001) {
      fighter.rotationY = Math.atan2(flatDir.x, flatDir.z);
    }

    fighter.state = skill.mechanic === 'beam' ? 'skill_beam' : 'skill_cast';
    fighter.stateTimer = 0;
    fighter.stateDuration = skill.mechanic === 'beam' ? (skill.duration || 0.7) : 0.36;

    // Chain combo bonus if triggered right after melee combo!
    const comboMult = fighter.comboResetTimer > 0 && fighter.comboStep > 0 ? 1.25 : 1.0;
    const prevDmgMult = fighter.damageMultiplier;
    fighter.damageMultiplier *= comboMult;

    this.powerSystem.executeSkill(fighter, skill, aimDir, targets, this.getCallbacks());

    fighter.damageMultiplier = prevDmgMult;
    return true;
  }

  applyDamage(attacker, target, rawDamage, knockbackVec, vfxColor = 0xef4444) {
    if (!target || target.dead) return;

    // Player Dev Invincibility / Dodge I-frames
    if (target.isPlayer && (this.devFlags.invincible || this.devFlags.infiniteHp)) {
      if (this.onDamageNumber) this.onDamageNumber(target.position, 0, 'IMUNE', 0x38bdf8);
      return;
    }
    if (target.invulnTimer > 0) {
      if (this.onDamageNumber) this.onDamageNumber(target.position, 0, 'ESQUIVA!', 0x38bdf8);
      return;
    }

    let dmg = rawDamage;

    // Defense stat & multiplier reduction
    const defFactor = 100 / (100 + (target.stats.defense || 50) * (target.defenseMultiplier || 1) * 0.65);
    dmg *= defFactor;

    // Blocking & Perfect Counter-Attack (< 0.28s window!)
    if (target.isBlocking) {
      const blockElapsed = performance.now() * 0.001 - target.blockStartTime;
      if (blockElapsed <= 0.3 && attacker && attacker !== target && !attacker.dead) {
        // PERFECT COUNTER-ATTACK!
        dmg = 0;
        this.audio.playTransform();
        this.engine.particles.shockwave(target.position, 0xfacc15, 4.5, 0.35);
        if (this.onDamageNumber) this.onDamageNumber(target.position, 0, 'CONTRA-ATAQUE!', 0xfacc15);
        const counterPush = attacker.position
          .clone()
          .sub(target.position)
          .setY(0.3)
          .normalize()
          .multiplyScalar(15);
        this.applyDamage(target, attacker, (target.stats.strength || 85) * 1.15, counterPush, 0xfacc15);
        return;
      }
      dmg *= 0.22;
      if (knockbackVec) knockbackVec.multiplyScalar(0.25);
    }

    // Energy Shield Barrier absorption
    if (target.shieldTimer > 0 && target.shieldAbsorb > 0) {
      const absorbed = Math.min(target.shieldAbsorb, dmg);
      target.shieldAbsorb -= absorbed;
      dmg -= absorbed;
      if (target.shieldAbsorb <= 0) target.shieldTimer = 0;
    }

    // Enemy shield archetype frontal guard
    if (target.hasFrontShield && !target.shieldBroken && attacker) {
      dmg *= 0.45;
      target.shieldHp = (target.shieldHp || 90) - rawDamage;
      if (target.shieldHp <= 0) {
        target.shieldBroken = true;
        this.engine.particles.shockwave(target.position, 0x38bdf8, 3.5, 0.3);
      }
    }

    dmg = Math.max(1, Math.round(dmg));
    target.hp = Math.max(0, target.hp - dmg);

    // Knockback & hit reaction
    if (knockbackVec && !target.superArmor) {
      const kbResist = target.isBoss ? 0.22 : target.isMiniBoss ? 0.45 : 1.0;
      target.velocity.x += knockbackVec.x * kbResist;
      target.velocity.z += knockbackVec.z * kbResist;
      if (knockbackVec.y > 0) {
        target.velocity.y = Math.min(13, target.velocity.y + knockbackVec.y * kbResist);
        target.isGrounded = false;
      }
      if (!target.isBoss) {
        target.state = 'hit';
        target.stateTimer = 0;
        target.stateDuration = 0.22;
      }
    }

    // Impact VFX & SFX
    const hitPos = target.position.clone().add(new THREE.Vector3(0, (target.height || 1.8) * 0.55, 0));
    this.engine.particles.burst(
      hitPos,
      vfxColor,
      Math.max(4, Math.round(7 * this.engine.quality.particleScale)),
      7,
      0.75
    );
    this.audio.playImpact(0.65);

    if (attacker && attacker.isPlayer) {
      attacker.comboHits++;
      attacker.comboDisplayTimer = 2.6;
      if (this.onComboUpdated) this.onComboUpdated(attacker.comboHits);
      if (this.onScreenShake && dmg > 45) this.onScreenShake(0.24, 0.14);
    } else if (target.isPlayer && this.onScreenShake) {
      this.onScreenShake(0.32, 0.18);
    }

    if (this.onDamageNumber) {
      this.onDamageNumber(hitPos, dmg, null, target.isPlayer ? 0xef4444 : vfxColor);
    }

    if (target.hp <= 0 && !target.dead) {
      target.dead = true;
      target.state = 'death';
      target.stateTimer = 0;
      target.stateDuration = 0.85;
      this.engine.particles.burst(hitPos, vfxColor, 16, 10, 1.1);
      if (!target.isPlayer && this.onEnemyKilled) {
        this.onEnemyKilled(target);
      }
    }
  }

  updateFighter(fighter, dt, time, moveVec = null) {
    if (!fighter) return;

    // Cooldowns & timers (Skills + Punch & Kick cooldowns)
    for (let i = 0; i < fighter.cooldowns.length; i++) {
      if (fighter.cooldowns[i] > 0) {
        fighter.cooldowns[i] = Math.max(0, fighter.cooldowns[i] - dt);
      }
    }
    if (fighter.punchCooldown > 0) fighter.punchCooldown = Math.max(0, fighter.punchCooldown - dt);
    if (fighter.kickCooldown > 0) fighter.kickCooldown = Math.max(0, fighter.kickCooldown - dt);
    if (fighter.invulnTimer > 0) fighter.invulnTimer -= dt;
    if (fighter.shieldTimer > 0) fighter.shieldTimer -= dt;
    if (fighter.speedBuffTimer > 0) fighter.speedBuffTimer -= dt;
    if (fighter.slowTimer > 0) fighter.slowTimer -= dt;
    if (fighter.comboResetTimer > 0) {
      fighter.comboResetTimer -= dt;
      if (fighter.comboResetTimer <= 0) fighter.comboStep = 0;
    }
    if (fighter.comboDisplayTimer > 0) {
      fighter.comboDisplayTimer -= dt;
      if (fighter.comboDisplayTimer <= 0 && fighter.comboHits > 0) {
        fighter.comboHits = 0;
        if (fighter.isPlayer && this.onComboUpdated) this.onComboUpdated(0);
      }
    }

    // Passive Energy & Stamina regeneration
    if (!fighter.dead) {
      if (fighter.isPlayer && this.devFlags.infiniteHp) fighter.hp = fighter.maxHp;
      if (fighter.isPlayer && this.devFlags.infiniteEnergy) fighter.energy = fighter.maxEnergy;
      if (fighter.isPlayer && this.devFlags.infiniteStamina) fighter.stamina = fighter.maxStamina;

      fighter.energy = Math.min(fighter.maxEnergy, fighter.energy + 6.5 * dt);
      fighter.stamina = Math.min(fighter.maxStamina, fighter.stamina + (fighter.isBlocking ? 6 : 22) * dt);
    }

    // Movement input application
    const lockedInAction =
      fighter.state === 'heavy' ||
      fighter.state === 'transform' ||
      fighter.state === 'finisher' ||
      fighter.state === 'death';

    if (moveVec && !fighter.dead && !lockedInAction) {
      const mag = Math.min(1, Math.hypot(moveVec.x, moveVec.z));
      fighter.isMoving = mag > 0.08;
      if (fighter.isMoving && fighter.state !== 'dodge') {
        let baseSpeed = (fighter.stats.speed || 80) * 0.125;
        baseSpeed *= fighter.speedMultiplier * fighter.transformMultiplier;
        if (fighter.speedBuffTimer > 0) baseSpeed *= 1.4;
        if (fighter.slowTimer > 0) baseSpeed *= 0.5;
        if (fighter.isBlocking) baseSpeed *= 0.35;
        if (fighter.isPlayer && this.devFlags.superSpeed) baseSpeed *= 2.4;

        fighter.position.x += moveVec.x * baseSpeed * dt;
        fighter.position.z += moveVec.z * baseSpeed * dt;
        fighter.rotationY = Math.atan2(moveVec.x, moveVec.z);
      }
    } else {
      fighter.isMoving = false;
    }

    // Physics & Flight / Gravity
    const flying =
      !fighter.dead && (fighter.isFlying || (fighter.isPlayer && this.devFlags.freeFlight));

    if (flying) {
      fighter.velocity.y *= Math.pow(0.08, dt);
      fighter.position.y += fighter.velocity.y * dt;
      fighter.position.y = Math.max(1.2, Math.min(24, fighter.position.y));
      fighter.isGrounded = false;
    } else {
      fighter.velocity.y += this.gravity * dt;
      fighter.position.y += fighter.velocity.y * dt;
      if (fighter.position.y <= 0) {
        fighter.position.y = 0;
        fighter.velocity.y = 0;
        fighter.isGrounded = true;
      } else {
        fighter.isGrounded = false;
      }
    }

    // Horizontal knockback/dodge friction
    fighter.position.x += fighter.velocity.x * dt;
    fighter.position.z += fighter.velocity.z * dt;
    const damping = Math.pow(0.002, dt);
    fighter.velocity.x *= damping;
    fighter.velocity.z *= damping;

    this.arenaManager.clampToArena(fighter.position);

    // State machine transitions
    if (fighter.stateDuration > 0) {
      fighter.stateTimer += dt;
      if (fighter.stateTimer >= fighter.stateDuration && !fighter.dead) {
        fighter.stateDuration = 0;
        fighter.stateTimer = 0;
        fighter.state = 'idle';
      }
    }

    if (!fighter.dead && fighter.stateDuration === 0) {
      if (fighter.isBlocking) {
        fighter.state = 'block';
      } else if (flying) {
        fighter.state = 'fly';
      } else if (!fighter.isGrounded) {
        fighter.state = fighter.velocity.y > 0.5 ? 'jump' : 'fall';
      } else if (fighter.isMoving) {
        fighter.state = 'run';
      } else {
        fighter.state = 'idle';
      }
    }

    // Sync 3D transform & animate procedural skeletal rig
    fighter.rig.root.position.copy(fighter.position);
    fighter.rig.root.rotation.y = fighter.rotationY;

    const progress =
      fighter.stateDuration > 0 ? Math.min(1, fighter.stateTimer / fighter.stateDuration) : 0;

    animateCharacterRig(fighter.rig, fighter.state, time, dt, {
      stateProgress: progress,
      moving: fighter.isMoving,
      auraActive: fighter.transformIndex >= 0 || fighter.speedBuffTimer > 0,
      shieldActive: fighter.shieldTimer > 0 || fighter.isBlocking
    });
  }
}
