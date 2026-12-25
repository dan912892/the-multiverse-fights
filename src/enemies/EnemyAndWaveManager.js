// THE MULTIVERSE FIGHTS - Tactical Enemy AI, 10 Enemy Categories, Multi-Phase Boss AI & 6 Game Modes
// Categories: soldier, brawler, giant, flyer, shooter, assassin, shielder, caster, miniboss, boss.
// Modes: survival, infinite, boss_rush, invasion, training, challenge.
import * as THREE from '../../vendor/three.module.js';
import { FighterEntity } from '../combat/CombatSystem.js';
import { BOSS_CATALOG } from '../bosses/BossCatalog.js';

export const ENEMY_ARCHETYPES = {
  soldier: {
    id: 'soldier',
    name: 'Soldado Dimensional',
    role: 'melee',
    stats: { hp: 105, energy: 60, speed: 42, strength: 30, defense: 26 },
    rewardCoins: 14,
    rewardXp: 20,
    visual: { primaryColor: 0x334155, secondaryColor: 0x1e293b, accentColor: 0xef4444, helmet: true, glowEyes: true, scale: 0.96 },
    skills: [{ name: 'Golpe Tático', mechanic: 'dash_assault', damage: 13, range: 6.5, cooldown: 6.5, color: 0xef4444 }]
  },
  brawler: {
    id: 'brawler',
    name: 'Lutador Marcial do Vazio',
    role: 'flanker',
    stats: { hp: 145, energy: 80, speed: 48, strength: 38, defense: 34 },
    rewardCoins: 18,
    rewardXp: 26,
    visual: { primaryColor: 0x991b1b, secondaryColor: 0x111827, accentColor: 0xf97316, hairStyle: 'spiky', bareArms: true, scale: 1.0 },
    skills: [{ name: 'Combo Furioso', mechanic: 'melee_flurry', damage: 16, range: 4.8, cooldown: 6.0, color: 0xf97316 }]
  },
  shooter: {
    id: 'shooter',
    name: 'Atirador de Plasma',
    role: 'ranged',
    stats: { hp: 90, energy: 100, speed: 44, strength: 34, defense: 22 },
    rewardCoins: 17,
    rewardXp: 24,
    visual: { primaryColor: 0x0f766e, secondaryColor: 0x0f172a, accentColor: 0x22d3ee, helmet: true, metallic: true, scale: 0.95 },
    skills: [{ name: 'Disparo de Plasma', mechanic: 'projectile', damage: 14, range: 24, speed: 17, cooldown: 3.8, color: 0x22d3ee }]
  },
  assassin: {
    id: 'assassin',
    name: 'Assassino Sombrio',
    role: 'assassin',
    stats: { hp: 100, energy: 90, speed: 60, strength: 42, defense: 22 },
    rewardCoins: 22,
    rewardXp: 30,
    visual: { primaryColor: 0x090d16, secondaryColor: 0x312e81, accentColor: 0xf43f5e, weapon: 'katana', glowEyes: true, scale: 0.96 },
    skills: [{ name: 'Emboscada Sombria', mechanic: 'teleport_strike', damage: 18, range: 14, cooldown: 6.0, color: 0xf43f5e }]
  },
  shielder: {
    id: 'shielder',
    name: 'Guardião Blindado',
    role: 'shielder',
    hasFrontShield: true,
    stats: { hp: 195, energy: 70, speed: 36, strength: 36, defense: 68 },
    rewardCoins: 24,
    rewardXp: 32,
    visual: { primaryColor: 0x1e3a8a, secondaryColor: 0x94a3b8, accentColor: 0x38bdf8, helmet: true, metallic: true, weapon: 'shield', bulk: 1.18 },
    skills: [{ name: 'Escudo Repulsor', mechanic: 'shield_barrier', damage: 14, range: 5, duration: 4, cooldown: 9, color: 0x38bdf8 }]
  },
  flyer: {
    id: 'flyer',
    name: 'Invasor Alado',
    role: 'flyer',
    canFly: true,
    stats: { hp: 110, energy: 100, speed: 52, strength: 36, defense: 28 },
    rewardCoins: 22,
    rewardXp: 30,
    visual: { primaryColor: 0x3730a3, secondaryColor: 0x0f172a, accentColor: 0x38bdf8, wings: true, helmet: true, scale: 0.98 },
    skills: [{ name: 'Bombardeio Aéreo', mechanic: 'projectile', damage: 15, range: 26, speed: 18, cooldown: 4.0, color: 0x38bdf8 }]
  },
  caster: {
    id: 'caster',
    name: 'Feiticeiro da Fenda',
    role: 'caster',
    stats: { hp: 120, energy: 140, speed: 42, strength: 44, defense: 30 },
    rewardCoins: 26,
    rewardXp: 36,
    visual: { primaryColor: 0x4c1d95, secondaryColor: 0x111827, accentColor: 0xf59e0b, cape: true, capeColor: 0x3b0764, glowEyes: true },
    skills: [
      { name: 'Feixe Arcano', mechanic: 'beam', damage: 18, range: 20, width: 0.55, duration: 0.65, cooldown: 6.5, color: 0xf59e0b },
      { name: 'Poço Sombrio', mechanic: 'gravity_well', damage: 14, range: 13, cooldown: 9, color: 0xa855f7 }
    ]
  },
  giant: {
    id: 'giant',
    name: 'Colosso Destruidor',
    role: 'giant',
    superArmor: true,
    stats: { hp: 350, energy: 90, speed: 32, strength: 58, defense: 64 },
    rewardCoins: 42,
    rewardXp: 56,
    visual: { primaryColor: 0x451a03, secondaryColor: 0x78350f, accentColor: 0xf97316, hairStyle: 'horns', bareArms: true, scale: 1.45, bulk: 1.42 },
    skills: [{ name: 'Pisada Colossal', mechanic: 'area_nova', damage: 24, aoeRadius: 6.5, cooldown: 7.0, color: 0xf97316 }]
  },
  miniboss: {
    id: 'miniboss',
    name: 'Campeão Arauto Dimensional',
    role: 'miniboss',
    isMiniBoss: true,
    stats: { hp: 660, energy: 140, speed: 52, strength: 62, defense: 68 },
    rewardCoins: 95,
    rewardXp: 130,
    visual: { primaryColor: 0x111827, secondaryColor: 0xfacc15, accentColor: 0xef4444, cape: true, capeColor: 0x991b1b, armorChest: true, metallic: true, weapon: 'sword', scale: 1.24, bulk: 1.2 },
    skills: [
      { name: 'Corte Dimensional', mechanic: 'sniper_pierce', damage: 24, range: 26, pierce: true, cooldown: 5.5, color: 0xef4444 },
      { name: 'Nova do Arauto', mechanic: 'area_nova', damage: 28, aoeRadius: 7.0, cooldown: 7.5, color: 0xfacc15 }
    ]
  }
};

export const GAME_MODES = [
  { id: 'survival', name: 'Survival Mode', badge: '15 ONDAS', desc: 'Sobreviva a 15 ondas progressivas com mini-chefes e confrontos contra chefes.' },
  { id: 'infinite', name: 'Infinite Mode', badge: 'SEM LIMITE', desc: 'Ondas infinitas com escalonamento contínuo de IA, poder e chefes periódicos.' },
  { id: 'boss_rush', name: 'Boss Rush', badge: '10 CHEFES', desc: 'Enfrente consecutivamente os 10 maiores vilões e deuses do multiverso.' },
  { id: 'invasion', name: 'Multiverse Invasion', badge: 'PORTAIS CAÓTICOS', desc: 'Fendas dimensionais abrem ao redor da arena liberando hordas simultâneas.' },
  { id: 'training', name: 'Training Mode', badge: 'LIVRE', desc: 'Treine combos aéreos, teste as 10 habilidades e transformações com energia livre.' },
  { id: 'challenge', name: 'Challenge Mode', badge: 'MISSÕES', desc: 'Cumpra objetivos táticos contra o relógio por grandes recompensas.' }
];

export class EnemyAndWaveManager {
  constructor(engine, arenaManager, combatSystem, powerSystem, audio) {
    this.engine = engine;
    this.arenaManager = arenaManager;
    this.combatSystem = combatSystem;
    this.powerSystem = powerSystem;
    this.audio = audio;

    this.enemies = [];
    this.activeBoss = null;

    this.mode = 'survival';
    this.wave = 1;
    this.waveInProgress = false;
    this.betweenWaveTimer = 0;
    this.difficultyMultiplier = 1.0;
    this.spawnCountMultiplier = 1.0;
    this.enemyScaleMultiplier = 1.0;
    this.aiEnabled = true;

    this.challengeTimer = 0;
    this.challengeGoalKills = 0;
    this.waveKills = 0;
    this.totalKills = 0;

    this.onWaveAnnouncement = null;
    this.onBossSpawned = null;
    this.onBossDefeated = null;
    this.onMatchVictory = null;
  }

  clearEnemies() {
    for (let i = 0; i < this.enemies.length; i++) {
      this.enemies[i].destroy();
    }
    this.enemies = [];
    this.activeBoss = null;
  }

  startMode(modeId, startWave = 1) {
    this.clearEnemies();
    this.mode = modeId;
    this.wave = startWave;
    this.totalKills = 0;
    this.waveKills = 0;
    this.betweenWaveTimer = 0.8;
    this.waveInProgress = false;

    if (modeId === 'training') {
      this._spawnTrainingDummies();
      if (this.onWaveAnnouncement) {
        this.onWaveAnnouncement('MODO TREINO', 'Bonecos táticos prontos — Energia regenerada rapidamente');
      }
    } else if (modeId === 'challenge') {
      this.challengeTimer = 120;
      this.challengeGoalKills = 20;
    }
  }

  _spawnTrainingDummies() {
    const types = ['soldier', 'shielder', 'giant'];
    types.forEach((t, idx) => {
      const e = this.spawnEnemy(t, new THREE.Vector3((idx - 1) * 6, 0, -10));
      if (e) {
        e.isTrainingDummy = true;
        e.maxHp = 2500;
        e.hp = 2500;
      }
    });
  }

  spawnEnemy(archetypeId, customPos = null) {
    const maxAllowed = this.engine.quality.maxEnemies || 20;
    if (this.enemies.length >= maxAllowed + 4) return null;

    const tpl = ENEMY_ARCHETYPES[archetypeId] || ENEMY_ARCHETYPES.soldier;
    const waveScale = 1 + (this.wave - 1) * 0.14 * this.difficultyMultiplier;

    const scaledData = {
      ...tpl,
      stats: {
        hp: Math.round(tpl.stats.hp * waveScale),
        energy: tpl.stats.energy,
        speed: Math.min(76, tpl.stats.speed + (this.wave - 1) * 0.65),
        strength: Math.round(tpl.stats.strength * (1 + (this.wave - 1) * 0.08 * this.difficultyMultiplier)),
        defense: tpl.stats.defense
      }
    };

    const castShadow = this.engine.quality.shadows && this.enemies.length < 10;
    const enemy = new FighterEntity(scaledData, this.engine.scene, false, castShadow);
    enemy.archetypeId = tpl.id;
    enemy.role = tpl.role;
    enemy.hasFrontShield = Boolean(tpl.hasFrontShield);
    enemy.superArmor = Boolean(tpl.superArmor);
    enemy.isMiniBoss = Boolean(tpl.isMiniBoss);
    enemy.rewardCoins = Math.round((tpl.rewardCoins || 15) * (1 + this.wave * 0.08));
    enemy.rewardXp = Math.round((tpl.rewardXp || 20) * (1 + this.wave * 0.08));

    if (this.enemyScaleMultiplier !== 1.0) {
      enemy.setCustomScale(this.enemyScaleMultiplier);
    }

    // Spawn position around perimeter + portal FX
    const arenaR = (this.arenaManager.currentArena?.radius || 50) - 7;
    const ang = Math.random() * Math.PI * 2;
    const dist = 18 + Math.random() * Math.max(10, arenaR - 18);
    const pos = customPos || new THREE.Vector3(Math.cos(ang) * dist, tpl.canFly ? 3.5 : 0, Math.sin(ang) * dist);
    enemy.position.copy(pos);
    if (tpl.canFly) enemy.isFlying = true;

    // AI Tactical Brain State (more breathing room between enemy attacks)
    enemy.ai = {
      strafeDir: Math.random() < 0.5 ? 1 : -1,
      strafeSwitchTimer: 1.8 + Math.random() * 2.5,
      attackCooldown: 1.3 + Math.random() * 1.4,
      skillCooldown: 3.4 + Math.random() * 3.0,
      dodgeCooldown: 3.0,
      flankAngle: (Math.random() - 0.5) * 1.8,
      phase: 1
    };

    if (this.mode === 'invasion' || tpl.isMiniBoss) {
      this.arenaManager.spawnInvasionPortal(pos, tpl.visual.accentColor ?? 0x38bdf8);
    }

    this.enemies.push(enemy);
    return enemy;
  }

  spawnBoss(bossIdOrIndex = null) {
    let bossTpl;
    if (typeof bossIdOrIndex === 'string') {
      bossTpl = BOSS_CATALOG.find((b) => b.id === bossIdOrIndex) || BOSS_CATALOG[0];
    } else if (typeof bossIdOrIndex === 'number') {
      bossTpl = BOSS_CATALOG[bossIdOrIndex % BOSS_CATALOG.length];
    } else {
      const idx = Math.floor((this.wave - 1) / 3) % BOSS_CATALOG.length;
      bossTpl = BOSS_CATALOG[idx];
    }

    const waveScale = 1 + Math.max(0, this.wave - 1) * 0.14 * this.difficultyMultiplier;
    const bossData = {
      ...bossTpl,
      stats: {
        hp: Math.round(bossTpl.stats.hp * waveScale),
        energy: bossTpl.stats.energy,
        speed: Math.round(bossTpl.stats.speed * 0.68),
        strength: Math.round(bossTpl.stats.strength * 0.78 * (1 + (this.wave - 1) * 0.08 * this.difficultyMultiplier)),
        defense: bossTpl.stats.defense
      }
    };

    const boss = new FighterEntity(bossData, this.engine.scene, false, this.engine.quality.shadows);
    boss.isBoss = true;
    boss.superArmor = true;
    boss.bossPhase = 1;
    boss.maxPhases = 3;
    boss.rewardCoins = Math.round(bossTpl.rewardCoins * waveScale);
    boss.rewardXp = Math.round(bossTpl.rewardXp * waveScale);

    if (this.enemyScaleMultiplier !== 1.0) {
      boss.setCustomScale(this.enemyScaleMultiplier);
    }

    const spawnPos = new THREE.Vector3(0, 0, -20);
    boss.position.copy(spawnPos);
    this.arenaManager.spawnInvasionPortal(spawnPos, bossTpl.visual.accentColor ?? 0xef4444);
    this.engine.particles.shockwave(spawnPos, bossTpl.visual.accentColor ?? 0xef4444, 14, 0.7);
    this.audio.playBossHorn();
    this.audio.setMusicMode('boss');

    boss.ai = {
      strafeDir: 1,
      strafeSwitchTimer: 2.2,
      attackCooldown: 1.6,
      skillCooldown: 3.4,
      dodgeCooldown: 3.6,
      flankAngle: 0,
      phase: 1
    };

    this.enemies.push(boss);
    this.activeBoss = boss;
    if (this.onBossSpawned) this.onBossSpawned(boss);
    return boss;
  }

  _startNextWave() {
    this.waveInProgress = true;
    this.waveKills = 0;

    if (this.mode === 'boss_rush') {
      const bossIndex = this.wave - 1;
      if (bossIndex >= BOSS_CATALOG.length) {
        if (this.onMatchVictory) this.onMatchVictory('BOSS RUSH CONCLUÍDO!');
        return;
      }
      const b = this.spawnBoss(bossIndex);
      if (this.onWaveAnnouncement) {
        this.onWaveAnnouncement(`CHEFE ${this.wave}/${BOSS_CATALOG.length}`, `${b.data.name} — ${b.data.title}`);
      }
      return;
    }

    // Survival / Infinite / Invasion / Challenge wave composition
    const maxCap = this.engine.quality.maxEnemies || 18;
    const baseCount = Math.min(maxCap, Math.round((3 + this.wave * 1.7) * this.spawnCountMultiplier));

    // Unlock smarter & tougher enemy categories progressively
    const pool = ['soldier', 'brawler'];
    if (this.wave >= 2) pool.push('shooter', 'assassin');
    if (this.wave >= 3) pool.push('shielder', 'flyer');
    if (this.wave >= 4) pool.push('caster', 'giant');

    for (let i = 0; i < baseCount; i++) {
      const pick = pool[i % pool.length];
      this.spawnEnemy(pick);
    }

    // Periodic Mini-Boss every 2 waves, Full Boss every 5 waves (or wave 3 in early game!)
    let subtitle = `${baseCount} invasores detectados`;
    if (this.wave % 5 === 0 || this.wave === 3) {
      const boss = this.spawnBoss(Math.floor(this.wave / 3) % BOSS_CATALOG.length);
      subtitle = `ALERTA DE CHEFE: ${boss.data.name}!`;
    } else if (this.wave % 2 === 0) {
      this.spawnEnemy('miniboss');
      subtitle += ' + Mini-Chefe Arauto';
    }

    if (this.onWaveAnnouncement) {
      this.onWaveAnnouncement(`ONDA ${this.wave}`, subtitle);
    }
  }

  handleEnemyKilled(enemy, player) {
    this.totalKills++;
    this.waveKills++;

    if (enemy.isBoss) {
      // Cinematic Boss Defeat Shockwave & Audio
      this.engine.particles.shockwave(enemy.position, 0xfacc15, 18, 0.85);
      this.engine.particles.burst(
        enemy.position.clone().add(new THREE.Vector3(0, 1.5, 0)),
        enemy.data.visual.accentColor ?? 0xef4444,
        36,
        16,
        1.6
      );
      this.audio.playExplosion(1.6);
      this.audio.setMusicMode('combat');
      if (this.activeBoss === enemy) this.activeBoss = null;
      if (this.onBossDefeated) this.onBossDefeated(enemy);
    }

    if (this.mode === 'training' && enemy.isTrainingDummy) {
      // Auto-respawn dummy in training mode
      setTimeout(() => {
        if (this.mode === 'training') {
          const respawned = this.spawnEnemy(enemy.archetypeId, enemy.position.clone());
          if (respawned) {
            respawned.isTrainingDummy = true;
            respawned.maxHp = 2500;
            respawned.hp = 2500;
          }
        }
      }, 1500);
    }
  }

  skipToWave(targetWave) {
    this.clearEnemies();
    this.wave = Math.max(1, targetWave);
    this.waveInProgress = false;
    this.betweenWaveTimer = 0.4;
  }

  update(dt, time, player) {
    // Rebuild Spatial Hash for fast O(1) collision queries
    this.engine.spatialHash.clear();
    for (let i = 0; i < this.enemies.length; i++) {
      this.engine.spatialHash.insert(this.enemies[i]);
    }

    // Challenge mode timer check
    if (this.mode === 'challenge' && !player?.dead) {
      this.challengeTimer = Math.max(0, this.challengeTimer - dt);
      if (this.totalKills >= this.challengeGoalKills) {
        if (this.onMatchVictory) this.onMatchVictory('DESAFIO CONCLUÍDO COM SUCESSO!');
        this.challengeGoalKills = 999999;
      }
    }

    // Training mode infinite quick energy restore
    if (this.mode === 'training' && player && !player.dead) {
      player.energy = Math.min(player.maxEnergy, player.energy + 35 * dt);
      player.hp = Math.min(player.maxHp, player.hp + 40 * dt);
    }

    // Wave progression lifecycle
    const aliveCount = this.enemies.filter((e) => !e.dead).length;
    if (this.mode !== 'training') {
      if (!this.waveInProgress) {
        this.betweenWaveTimer -= dt;
        if (this.betweenWaveTimer <= 0) {
          this._startNextWave();
        }
      } else if (aliveCount === 0) {
        this.waveInProgress = false;
        if (this.mode === 'survival' && this.wave >= 15) {
          if (this.onMatchVictory) this.onMatchVictory('MODO SURVIVAL VENCIDO (15 ONDAS)!');
          return;
        }
        this.wave++;
        this.betweenWaveTimer = 2.4;
      }
    }

    // Continuous portal reinforcements in Multiverse Invasion mode
    if (this.mode === 'invasion' && this.waveInProgress && aliveCount < (this.engine.quality.maxEnemies || 16) * 0.65) {
      if (Math.random() < dt * 0.35) {
        const types = ['soldier', 'assassin', 'shooter', 'flyer', 'caster'];
        this.spawnEnemy(types[Math.floor(Math.random() * types.length)]);
      }
    }

    // Update each enemy's Tactical AI, LOD, and Physics
    const lodDistSq = (this.engine.quality.lodDistance || 40) ** 2;

    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];

      if (e.dead) {
        e.stateTimer += dt;
        this.combatSystem.updateFighter(e, dt, time, null);
        if (e.stateTimer >= 1.1) {
          e.destroy();
          this.enemies.splice(i, 1);
        }
        continue;
      }

      // Boss Multi-Phase Transitions (Phase 2 @ 65% HP, Phase 3 Enrage @ 30% HP)
      if (e.isBoss) {
        const hpRatio = e.hp / e.maxHp;
        if (hpRatio <= 0.65 && e.bossPhase === 1) {
          e.bossPhase = 2;
          e.transformMultiplier = 1.18;
          this.engine.particles.shockwave(e.position, e.data.visual.accentColor ?? 0xef4444, 12, 0.55);
          this.audio.playTransform();
        } else if (hpRatio <= 0.32 && e.bossPhase === 2) {
          e.bossPhase = 3;
          e.transformMultiplier = 1.35;
          this.engine.particles.shockwave(e.position, 0xfacc15, 15, 0.65);
          this.audio.playBossHorn();
        }
      }

      let moveVec = null;
      if (this.aiEnabled && player && !player.dead && !e.isTrainingDummy) {
        moveVec = this._computeTacticalAI(e, player, dt, time, i);
      }

      // LOD Optimization: simplify aura/secondary updates if far from camera
      const distSqToPlayer = player ? e.position.distanceToSquared(player.position) : 0;
      if (distSqToPlayer > lodDistSq && e.rig.capePivot) {
        e.rig.capePivot.visible = false;
      } else if (e.rig.capePivot) {
        e.rig.capePivot.visible = true;
      }

      this.combatSystem.updateFighter(e, dt, time, moveVec);
    }
  }

  // Tactical Group & Role-Based AI (Balanced pacing, curved flanking, clear telegraph intervals)
  _computeTacticalAI(e, player, dt, time, indexInGroup) {
    const ai = e.ai;
    ai.attackCooldown = Math.max(0, ai.attackCooldown - dt);
    ai.skillCooldown = Math.max(0, ai.skillCooldown - dt);
    ai.dodgeCooldown = Math.max(0, ai.dodgeCooldown - dt);
    ai.strafeSwitchTimer -= dt;
    if (ai.strafeSwitchTimer <= 0) {
      ai.strafeDir *= -1;
      ai.strafeSwitchTimer = 1.8 + Math.random() * 2.4;
    }

    const toPlayer = player.position.clone().sub(e.position);
    const flatToPlayer = new THREE.Vector3(toPlayer.x, 0, toPlayer.z);
    const dist = Math.max(0.01, flatToPlayer.length());
    const dirToPlayer = flatToPlayer.clone().divideScalar(dist);
    const perp = new THREE.Vector3(-dirToPlayer.z * ai.strafeDir, 0, dirToPlayer.x * ai.strafeDir);

    // Reactive Defense / Dodge if player is swinging or firing nearby
    if (
      dist < 5.2 &&
      (player.state === 'heavy' || player.state === 'skill_cast' || player.state === 'skill_beam') &&
      ai.dodgeCooldown <= 0
    ) {
      ai.dodgeCooldown = e.isBoss ? 3.2 : 4.8;
      if (e.role === 'shielder' || (e.isBoss && Math.random() < 0.38)) {
        e.isBlocking = true;
        e.blockStartTime = performance.now() * 0.001;
        setTimeout(() => {
          if (!e.dead) e.isBlocking = false;
        }, 600);
      } else if (e.role === 'assassin' || e.isMiniBoss || Math.random() < 0.35) {
        this.combatSystem.performDodge(e, perp, time);
        return null;
      }
    }

    // Separation force from nearby allies (group coordination & surround ring)
    const sep = new THREE.Vector3();
    for (let j = 0; j < this.enemies.length; j++) {
      const other = this.enemies[j];
      if (other === e || other.dead) continue;
      const dx = e.position.x - other.position.x;
      const dz = e.position.z - other.position.z;
      const dSq = dx * dx + dz * dz;
      if (dSq < 6.4 && dSq > 0.001) {
        const inv = 1 / Math.sqrt(dSq);
        sep.x += dx * inv * 0.72;
        sep.z += dz * inv * 0.72;
      }
    }

    const lowHp = e.hp / e.maxHp < 0.24 && !e.isBoss && e.role !== 'giant';
    const move = new THREE.Vector3();

    // Role-specific movement & attack decisions
    if (e.role === 'ranged' || e.role === 'caster' || e.role === 'flyer') {
      const idealMin = 11.5;
      const idealMax = 18.5;
      if (dist < idealMin || lowHp) {
        move.addScaledVector(dirToPlayer, -0.75).addScaledVector(perp, 0.55);
      } else if (dist > idealMax) {
        move.addScaledVector(dirToPlayer, 0.72).addScaledVector(perp, 0.35);
      } else {
        move.addScaledVector(perp, 0.75);
      }

      if (e.isFlying) {
        const targetY = 3.2 + Math.sin(time * 2 + indexInGroup) * 1.1;
        e.velocity.y += (targetY - e.position.y) * 3.5 * dt;
      }

      if (ai.skillCooldown <= 0 && dist < 26) {
        const aim = player.position
          .clone()
          .add(new THREE.Vector3(0, 1.0, 0))
          .sub(e.position.clone().add(new THREE.Vector3(0, 1.2, 0)))
          .normalize();
        const slot = Math.floor(Math.random() * e.skills.length);
        e.energy = e.maxEnergy;
        e.cooldowns[slot] = 0;
        this.combatSystem.useSkillSlot(e, slot, aim, [player]);
        ai.skillCooldown = 3.8 + Math.random() * 2.4;
      }
    } else if (e.isBoss || e.isMiniBoss) {
      const phaseRate = e.bossPhase === 3 ? 0.7 : e.bossPhase === 2 ? 0.85 : 1.0;
      if (dist > 3.8) {
        move.addScaledVector(dirToPlayer, 0.78).addScaledVector(perp, 0.38);
      } else {
        move.addScaledVector(perp, 0.42);
      }

      if (ai.skillCooldown <= 0 && e.skills.length > 0) {
        const slot = Math.floor(Math.random() * e.skills.length);
        const aim = player.position.clone().sub(e.position).normalize();
        e.energy = e.maxEnergy;
        e.cooldowns[slot] = 0;
        this.combatSystem.useSkillSlot(e, slot, aim, [player]);
        ai.skillCooldown = (3.8 + Math.random() * 1.8) * phaseRate;
      } else if (dist <= 4.2 * e.scaleMultiplier && ai.attackCooldown <= 0) {
        const atk = Math.random() < 0.3 ? 'heavy' : Math.random() < 0.5 ? 'kick' : 'punch';
        this.combatSystem.performMelee(e, atk, dirToPlayer, [player]);
        ai.attackCooldown = 1.65 * phaseRate;
      }
    } else {
      // Only 2 enemies engage closely at a time; others circle tactically around the player!
      const waitPerimeter = indexInGroup >= 2 && dist < 8.5 && dist > 4.2;
      if (lowHp && dist < 8) {
        move.addScaledVector(dirToPlayer, -0.65).addScaledVector(perp, 0.65);
      } else if (waitPerimeter) {
        move.addScaledVector(perp, 0.82);
      } else if (dist > 2.6 * e.scaleMultiplier) {
        move.addScaledVector(dirToPlayer, 0.74).addScaledVector(perp, 0.44);
      }

      if (ai.skillCooldown <= 0 && dist < 12 && e.skills.length > 0) {
        e.energy = e.maxEnergy;
        e.cooldowns[0] = 0;
        this.combatSystem.useSkillSlot(e, 0, dirToPlayer, [player]);
        ai.skillCooldown = 6.0 + Math.random() * 3.0;
      } else if (dist <= 2.9 * e.scaleMultiplier && ai.attackCooldown <= 0) {
        const atk = e.role === 'giant' ? 'heavy' : Math.random() < 0.35 ? 'kick' : 'punch';
        this.combatSystem.performMelee(e, atk, dirToPlayer, [player]);
        ai.attackCooldown = e.role === 'assassin' ? 1.35 : 1.95;
      }
    }

    move.add(sep);
    if (move.lengthSq() > 0.72) move.normalize().multiplyScalar(0.84);
    e.rotationY = Math.atan2(dirToPlayer.x, dirToPlayer.z);
    return move;
  }
}
