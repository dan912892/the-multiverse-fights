// THE MULTIVERSE FIGHTS - Progression, Save System (localStorage), Missions, Achievements, Upgrades & Inventory
import { CHARACTER_REGISTRY } from '../characters/CharacterRegistry.js';

const SAVE_KEY = 'the_multiverse_fights_save_v1';

export const RELIC_ITEMS = [
  { id: 'arc_core', name: 'Núcleo Reator Arc Mk-X', slot: 'Energia', bonus: { energy: 25 }, cost: 220, desc: '+25 Energia Máxima' },
  { id: 'senzu_pouch', name: 'Bolsa de Sementes dos Deuses', slot: 'Vitalidade', bonus: { hp: 110 }, cost: 260, desc: '+110 Vida Máxima' },
  { id: 'kryptonian_cape', name: 'Manto Solar Kryptoniano', slot: 'Defesa', bonus: { defense: 14 }, cost: 280, desc: '+14 Defesa' },
  { id: 'speed_force_ring', name: 'Anel da Força de Aceleração', slot: 'Velocidade', bonus: { speed: 12 }, cost: 300, desc: '+12 Velocidade' },
  { id: 'infinity_shard', name: 'Fragmento Cósmico do Poder', slot: 'Força', bonus: { strength: 16 }, cost: 360, desc: '+16 Força de Ataque' },
  { id: 'nichirin_charm', name: 'Amuleto Carmesim Hashira', slot: 'Híbrido', bonus: { strength: 10, speed: 8 }, cost: 320, desc: '+10 Força & +8 Velocidade' }
];

export const MISSIONS_CATALOG = [
  { id: 'm_kills_15', title: 'Sentinela Dimensional', desc: 'Elimine 15 inimigos invasores', target: 15, stat: 'kills', rewardCoins: 180, rewardXp: 150 },
  { id: 'm_kills_60', title: 'Purificador de Fendas', desc: 'Elimine 60 inimigos invasores', target: 60, stat: 'kills', rewardCoins: 420, rewardXp: 350 },
  { id: 'm_boss_1', title: 'Caçador de Titãs', desc: 'Derrote 1 Chefe Multiversal', target: 1, stat: 'bossKills', rewardCoins: 320, rewardXp: 280 },
  { id: 'm_boss_5', title: 'Carrasco dos Deuses', desc: 'Derrote 5 Chefes Multiversais', target: 5, stat: 'bossKills', rewardCoins: 750, rewardXp: 600 },
  { id: 'm_wave_5', title: 'Linha de Frente', desc: 'Alcance a Onda 5 em qualquer modo', target: 5, stat: 'highestWave', rewardCoins: 250, rewardXp: 220 },
  { id: 'm_combo_20', title: 'Mestre dos Combos', desc: 'Alcance um Combo de 20 golpes', target: 20, stat: 'bestCombo', rewardCoins: 240, rewardXp: 200 }
];

export const ACHIEVEMENTS_CATALOG = [
  { id: 'ach_first_blood', title: 'Primeiro Impacto', desc: 'Derrote seu primeiro inimigo no multiverso', check: (s) => s.stats.kills >= 1 },
  { id: 'ach_boss_slayer', title: 'Queda de um Deus', desc: 'Derrote um Chefe Multiversal em combate', check: (s) => s.stats.bossKills >= 1 },
  { id: 'ach_collector_25', title: 'Aliança Multiversal', desc: 'Desbloqueie 25 personagens jogáveis', check: (s) => s.unlockedCharacters.length >= 25 },
  { id: 'ach_collector_90', title: 'Senhor dos 90 Heróis', desc: 'Desbloqueie todos os 90 personagens do elenco', check: (s) => s.unlockedCharacters.length >= 90 },
  { id: 'ach_level_10', title: 'Veterano Cósmico', desc: 'Alcance o Nível de Conta 10', check: (s) => s.level >= 10 },
  { id: 'ach_wave_10', title: 'Sobrevivente Imortal', desc: 'Alcance a Onda 10', check: (s) => s.stats.highestWave >= 10 }
];

export class ProgressionManager {
  constructor() {
    this.state = this._loadOrInit();
  }

  _defaultState() {
    const defaultUnlocked = CHARACTER_REGISTRY.filter((c) => c.unlockedByDefault).map((c) => c.id);
    return {
      level: 1,
      xp: 0,
      coins: 950,
      unlockedCharacters: defaultUnlocked,
      favorites: ['iron_man', 'goku', 'superman', 'doctor_doom', 'darkseid_playable', 'galactus_playable'],
      selectedSkins: {}, // charId -> skinIndex (0..3)
      characterLevels: {}, // charId -> upgrade level (1..10)
      inventory: ['arc_core'], // owned relic IDs
      equippedRelics: ['arc_core'], // up to 3 active relics
      claimedMissions: [],
      achievements: [],
      hudLayout: null,
      settings: {
        quality: /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) ? 'medium' : 'high',
        fov: 68,
        cameraDistance: 10.5,
        lookSensitivity: 1.0,
        masterVolume: 0.78,
        musicVolume: 0.36,
        sfxVolume: 0.8,
        uiVolume: 0.6
      },
      stats: {
        kills: 0,
        bossKills: 0,
        matchesPlayed: 0,
        highestWave: 1,
        bestCombo: 0,
        totalDamageDealt: 0
      }
    };
  }

  _loadOrInit() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return this._defaultState();
      const parsed = JSON.parse(raw);
      const def = this._defaultState();
      // Ensure any newly added unlockedByDefault characters are automatically unlocked in existing saves
      const mergedUnlocked = Array.from(
        new Set([...(parsed.unlockedCharacters || []), ...def.unlockedCharacters])
      );
      return {
        ...def,
        ...parsed,
        unlockedCharacters: mergedUnlocked,
        selectedSkins: { ...(parsed.selectedSkins || {}) },
        settings: { ...def.settings, ...(parsed.settings || {}) },
        stats: { ...def.stats, ...(parsed.stats || {}) }
      };
    } catch {
      return this._defaultState();
    }
  }

  save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }

  xpForNextLevel(lvl = this.state.level) {
    return Math.round(160 * Math.pow(1.22, lvl - 1));
  }

  addRewards(coins = 0, xp = 0) {
    this.state.coins += Math.max(0, Math.round(coins));
    this.state.xp += Math.max(0, Math.round(xp));
    let leveledUp = false;
    while (this.state.xp >= this.xpForNextLevel(this.state.level)) {
      this.state.xp -= this.xpForNextLevel(this.state.level);
      this.state.level++;
      this.state.coins += 120;
      leveledUp = true;
    }
    this._evaluateAchievements();
    this.save();
    return leveledUp;
  }

  recordKill(isBoss = false, currentWave = 1) {
    this.state.stats.kills++;
    if (isBoss) this.state.stats.bossKills++;
    if (currentWave > this.state.stats.highestWave) {
      this.state.stats.highestWave = currentWave;
    }
    this._evaluateAchievements();
    this.save();
  }

  recordCombo(hits) {
    if (hits > this.state.stats.bestCombo) {
      this.state.stats.bestCombo = hits;
      this.save();
    }
  }

  isUnlocked(charId) {
    return this.state.unlockedCharacters.includes(charId);
  }

  unlockCharacter(charData) {
    if (this.isUnlocked(charData.id)) return { ok: true };
    const cost = charData.unlockCost || 300;
    if (this.state.coins < cost) {
      return { ok: false, reason: `Moedas insuficientes (${this.state.coins}/${cost})` };
    }
    this.state.coins -= cost;
    this.state.unlockedCharacters.push(charData.id);
    this._evaluateAchievements();
    this.save();
    return { ok: true };
  }

  unlockAllCharacters() {
    this.state.unlockedCharacters = CHARACTER_REGISTRY.map((c) => c.id);
    this._evaluateAchievements();
    this.save();
  }

  toggleFavorite(charId) {
    const idx = this.state.favorites.indexOf(charId);
    if (idx >= 0) {
      this.state.favorites.splice(idx, 1);
    } else {
      this.state.favorites.push(charId);
    }
    this.save();
    return this.state.favorites.includes(charId);
  }

  getCharacterLevel(charId) {
    return this.state.characterLevels[charId] || 1;
  }

  getUpgradeCost(charId) {
    const lvl = this.getCharacterLevel(charId);
    return 150 * lvl;
  }

  upgradeCharacter(charId) {
    const lvl = this.getCharacterLevel(charId);
    if (lvl >= 10) return { ok: false, reason: 'Nível máximo atingido (Nv. 10)' };
    const cost = this.getUpgradeCost(charId);
    if (this.state.coins < cost) return { ok: false, reason: 'Moedas insuficientes' };
    this.state.coins -= cost;
    this.state.characterLevels[charId] = lvl + 1;
    this.save();
    return { ok: true, newLevel: lvl + 1 };
  }

  // Computes final stats combining base character stats + character evolution level + equipped inventory relics
  getEffectiveCharacterData(charData) {
    const lvl = this.getCharacterLevel(charData.id);
    const mult = 1 + (lvl - 1) * 0.07;
    const stats = {
      hp: Math.round(charData.stats.hp * mult),
      energy: Math.round(charData.stats.energy * (1 + (lvl - 1) * 0.04)),
      speed: Math.round(charData.stats.speed + (lvl - 1) * 1.2),
      strength: Math.round(charData.stats.strength * mult),
      defense: Math.round(charData.stats.defense * mult)
    };

    for (const relicId of this.state.equippedRelics) {
      const item = RELIC_ITEMS.find((r) => r.id === relicId);
      if (item && item.bonus) {
        for (const [k, v] of Object.entries(item.bonus)) {
          if (stats[k] !== undefined) stats[k] += v;
        }
      }
    }

    return {
      ...charData,
      stats
    };
  }

  buyOrToggleRelic(relicId) {
    const item = RELIC_ITEMS.find((r) => r.id === relicId);
    if (!item) return { ok: false };
    if (!this.state.inventory.includes(relicId)) {
      if (this.state.coins < item.cost) {
        return { ok: false, reason: 'Moedas insuficientes' };
      }
      this.state.coins -= item.cost;
      this.state.inventory.push(relicId);
      if (this.state.equippedRelics.length < 3) {
        this.state.equippedRelics.push(relicId);
      }
      this.save();
      return { ok: true, action: 'bought' };
    }

    // Toggle equip (max 3 slots)
    const idx = this.state.equippedRelics.indexOf(relicId);
    if (idx >= 0) {
      this.state.equippedRelics.splice(idx, 1);
    } else {
      if (this.state.equippedRelics.length >= 3) {
        this.state.equippedRelics.shift();
      }
      this.state.equippedRelics.push(relicId);
    }
    this.save();
    return { ok: true, action: 'toggled' };
  }

  claimMission(missionId) {
    if (this.state.claimedMissions.includes(missionId)) return false;
    const m = MISSIONS_CATALOG.find((x) => x.id === missionId);
    if (!m) return false;
    if ((this.state.stats[m.stat] || 0) < m.target) return false;
    this.state.claimedMissions.push(missionId);
    this.addRewards(m.rewardCoins, m.rewardXp);
    return true;
  }

  _evaluateAchievements() {
    for (const ach of ACHIEVEMENTS_CATALOG) {
      if (!this.state.achievements.includes(ach.id) && ach.check(this.state)) {
        this.state.achievements.push(ach.id);
      }
    }
  }
}
