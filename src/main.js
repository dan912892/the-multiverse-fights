// THE MULTIVERSE FIGHTS — Main Studio Application Orchestrator
// Connects Engine3D, 90-Character Registry, 10 Arenas, Dual Cameras, 18-Mechanic PowerSystem,
// Hybrid CombatSystem, Tactical Enemy AI & 10 Bosses, Mobile Multi-Touch HUD, Progression, Audio & 40-Fn Dev Menu.
import * as THREE from '../vendor/three.module.js';
import { Engine3D } from './engine/Engine3D.js';
import {
  buildCharacterRig,
  animateCharacterRig,
  getCharacterSkins,
  applySkinToRig,
  applyFormMorphToRig
} from './animations/CharacterModel3D.js';
import { CameraSystem } from './cameras/CameraSystem.js';
import { AudioEngine } from './audio/AudioEngine.js';
import { ArenaManager, ARENAS_CATALOG } from './arenas/ArenaManager.js';
import { PowerSystem } from './powers/PowerSystem.js';
import { getTransformedLoadout } from './powers/TransformationLoadouts.js';
import { FighterEntity, CombatSystem } from './combat/CombatSystem.js';
import { CHARACTER_REGISTRY, UNIVERSES_LIST, getCharacterById } from './characters/CharacterRegistry.js';
import { EnemyAndWaveManager, GAME_MODES } from './enemies/EnemyAndWaveManager.js';
import {
  ProgressionManager,
  RELIC_ITEMS,
  MISSIONS_CATALOG,
  ACHIEVEMENTS_CATALOG
} from './progression/ProgressionManager.js';
import { DevMenuController } from './devmenu/DevMenuController.js';
import { MobileControls } from './ui/MobileControls.js';

class MultiverseFightsApp {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.previewCanvas = document.getElementById('preview-canvas');

    this.progression = new ProgressionManager();
    this.audio = new AudioEngine();
    this.engine = new Engine3D(this.canvas);

    // Sync saved settings
    const s = this.progression.state.settings;
    this.engine.applyQuality(s.quality || 'high');
    this.audio.setVolume('master', s.masterVolume);
    this.audio.setVolume('music', s.musicVolume);
    this.audio.setVolume('sfx', s.sfxVolume);
    this.audio.setVolume('ui', s.uiVolume);

    this.cameras = new CameraSystem(this.engine.camera, this.canvas);
    this.cameras.setFov(s.fov || 68);
    this.cameras.setDistance(s.cameraDistance || 10.5);
    this.cameras.setSensitivity(s.lookSensitivity || 1.0);
    this.engine.scene.add(this.engine.camera); // Needed so 1st-person hands attached to camera render

    this.arenas = new ArenaManager(this.engine);
    this.powers = new PowerSystem(this.engine, this.arenas, this.audio);
    this.powers.attachCameraSystem(this.cameras);
    this.combat = new CombatSystem(this.engine, this.arenas, this.powers, this.audio);
    this.waveManager = new EnemyAndWaveManager(
      this.engine,
      this.arenas,
      this.combat,
      this.powers,
      this.audio
    );

    // Dedicated WebGL 2D/3D Preview Renderer for Character Selection 360 Showcase
    this.previewRenderer = new THREE.WebGLRenderer({
      canvas: this.previewCanvas,
      alpha: true,
      antialias: true
    });
    this.previewRenderer.outputColorSpace = THREE.SRGBColorSpace;
    this.previewRenderer.setSize(460, 460, false);

    this.selectedCharacterId = 'iron_man';
    this.selectedUniverseFilter = 'Todos';
    this.favoritesOnly = false;
    this.searchQuery = '';
    this.selectedModeId = 'survival';
    this.selectedArenaId = 'multiverse_nexus';

    this.previewRig = null;
    this.previewRotationY = 0.35;
    this.previewAnimState = 'idle';
    this.previewAnimTimer = 0;
    this.previewFormIdx = -1;

    this.player = null;
    this.inMatch = false;
    this.isPaused = false;
    this.clock = new THREE.Clock();
    this.elapsedTime = 0;

    // Load backdrop arena immediately so 3D world is live behind the hub
    this.arenas.loadArena(this.selectedArenaId);

    this._wireCombatCallbacks();
    this._initHubUI();
    this.devMenu = new DevMenuController(this);
    this.mobileControls = new MobileControls(this);

    this.selectCharacter('iron_man');
    this.refreshAccountHeader();
    this.audio.setMusicMode('menu');

    requestAnimationFrame(() => this._gameLoop());
  }

  _wireCombatCallbacks() {
    this.combat.onScreenShake = (intensity, dur) => {
      this.cameras.shake(intensity, dur);
    };

    this.combat.onComboUpdated = (hits) => {
      const el = document.getElementById('combo-counter');
      const num = document.getElementById('combo-hits-num');
      if (!el || !num) return;
      if (hits >= 2) {
        el.classList.remove('hidden');
        num.textContent = String(hits);
        this.progression.recordCombo(hits);
      } else {
        el.classList.add('hidden');
      }
    };

    this.combat.onDamageNumber = (worldPos, dmg, customLabel, hexColor) => {
      this._spawnFloatingText(worldPos, customLabel || String(dmg), hexColor);
      if (dmg > 0) {
        this.progression.state.stats.totalDamageDealt += dmg;
      }
    };

    this.combat.onEnemyKilled = (enemy) => {
      this.waveManager.handleEnemyKilled(enemy, this.player);
      this.progression.recordKill(Boolean(enemy.isBoss), this.waveManager.wave);
      const leveledUp = this.progression.addRewards(enemy.rewardCoins || 15, enemy.rewardXp || 20);
      this.refreshAccountHeader();
      if (leveledUp) {
        this.notifyBanner('SUBIU DE NÍVEL!', `Conta Nível ${this.progression.state.level} (+120 Créditos)`);
      }
    };

    this.waveManager.onWaveAnnouncement = (title, sub) => {
      this.notifyBanner(title, sub);
    };

    this.waveManager.onBossSpawned = (boss) => {
      this.updateBossHud(boss);
      this.notifyBanner(`CHEFE: ${boss.data.name.toUpperCase()}`, boss.data.title || boss.data.universe);
    };

    this.waveManager.onBossDefeated = (boss) => {
      this.updateBossHud(null);
      this.notifyBanner('CHEFE DERROTADO!', `${boss.data.name} caiu! +${boss.rewardCoins} Créditos`);
    };

    this.waveManager.onMatchVictory = (headline) => {
      this.endMatch(true, headline);
    };
  }

  _initHubUI() {
    // Universe Filter Tabs
    const tabsEl = document.getElementById('universe-tabs');
    tabsEl.innerHTML = UNIVERSES_LIST.map(
      (u) =>
        `<button class="uni-tab ${u === 'Todos' ? 'active' : ''}" data-uni="${u}">${u}</button>`
    ).join('');

    tabsEl.querySelectorAll('.uni-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        tabsEl.querySelectorAll('.uni-tab').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedUniverseFilter = btn.getAttribute('data-uni');
        this.audio.playUI(520);
        this.renderRosterGrid();
      });
    });

    // Search & Favorites filter
    document.getElementById('roster-search')?.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this.renderRosterGrid();
    });

    const favFilterBtn = document.getElementById('filter-favorites-btn');
    favFilterBtn?.addEventListener('click', () => {
      this.favoritesOnly = !this.favoritesOnly;
      favFilterBtn.classList.toggle('active', this.favoritesOnly);
      this.audio.playUI(620);
      this.renderRosterGrid();
    });

    // Star / Favorite current character
    document.getElementById('toggle-fav-char-btn')?.addEventListener('click', () => {
      const isFav = this.progression.toggleFavorite(this.selectedCharacterId);
      document.getElementById('toggle-fav-char-btn')?.classList.toggle('fav', isFav);
      this.audio.playUI(700);
      this.renderRosterGrid();
    });

    // 3D Preview Rotation Drag
    let draggingPreview = false;
    let lastPx = 0;
    this.previewCanvas.addEventListener('pointerdown', (e) => {
      draggingPreview = true;
      lastPx = e.clientX;
      this.previewCanvas.setPointerCapture(e.pointerId);
    });
    this.previewCanvas.addEventListener('pointermove', (e) => {
      if (!draggingPreview) return;
      const dx = e.clientX - lastPx;
      lastPx = e.clientX;
      this.previewRotationY += dx * 0.014;
    });
    this.previewCanvas.addEventListener('pointerup', () => {
      draggingPreview = false;
    });

    // Showcase Demo Buttons
    document.getElementById('demo-skill-btn')?.addEventListener('click', () => {
      this.demoPreviewSkill(Math.floor(Math.random() * 10));
    });

    document.getElementById('demo-transform-btn')?.addEventListener('click', () => {
      this.demoPreviewTransformation();
    });

    document.getElementById('upgrade-char-btn')?.addEventListener('click', () => {
      const res = this.progression.upgradeCharacter(this.selectedCharacterId);
      if (res.ok) {
        this.audio.playTransform();
        this.selectCharacter(this.selectedCharacterId);
        this.refreshAccountHeader();
      } else {
        this.audio.playUI(220);
        alert(res.reason);
      }
    });

    // Populate Game Modes & 10 Arenas
    const modeSel = document.getElementById('select-game-mode');
    modeSel.innerHTML = GAME_MODES.map(
      (m) => `<option value="${m.id}">${m.name} (${m.badge})</option>`
    ).join('');
    modeSel.addEventListener('change', (e) => {
      this.selectedModeId = e.target.value;
    });

    const arenaSel = document.getElementById('select-arena');
    arenaSel.innerHTML = ARENAS_CATALOG.map(
      (a) => `<option value="${a.id}" ${a.id === this.selectedArenaId ? 'selected' : ''}>${a.name}</option>`
    ).join('');
    arenaSel.addEventListener('change', (e) => {
      this.selectedArenaId = e.target.value;
      this.arenas.loadArena(this.selectedArenaId);
    });

    // Launch / Unlock Button
    document.getElementById('launch-match-btn')?.addEventListener('click', () => {
      const charData = getCharacterById(this.selectedCharacterId);
      if (!this.progression.isUnlocked(charData.id)) {
        const res = this.progression.unlockCharacter(charData);
        if (!res.ok) {
          this.audio.playUI(200);
          alert(res.reason);
          return;
        }
        this.audio.playTransform();
        this.refreshAccountHeader();
        this.renderRosterGrid();
        this.selectCharacter(charData.id);
        return;
      }
      this.startMatch(charData.id, this.selectedModeId, this.selectedArenaId);
    });

    // Topbar Modals & Dev Menu triggers
    let badgeTaps = 0;
    document.getElementById('version-badge')?.addEventListener('click', () => {
      badgeTaps++;
      if (badgeTaps >= 5) {
        badgeTaps = 0;
        this.devMenu.requestAccess();
      }
    });
    document.querySelectorAll('.dev-trigger').forEach((btn) => {
      btn.addEventListener('click', () => this.devMenu.requestAccess());
    });

    document.getElementById('open-progression-btn')?.addEventListener('click', () => {
      this.renderProgressionModal();
      document.getElementById('progression-modal')?.classList.remove('hidden');
    });
    document.getElementById('close-progression-btn')?.addEventListener('click', () => {
      document.getElementById('progression-modal')?.classList.add('hidden');
    });

    const openSettings = () => {
      document.getElementById('settings-modal')?.classList.remove('hidden');
    };
    document.getElementById('open-settings-btn')?.addEventListener('click', openSettings);
    document.getElementById('hud-camera-settings-btn')?.addEventListener('click', openSettings);
    document.getElementById('close-settings-btn')?.addEventListener('click', () => {
      document.getElementById('settings-modal')?.classList.add('hidden');
    });

    // Camera FOV, 3rd-Person Distance & Look Sensitivity Sliders
    const fovSl = document.getElementById('setting-fov');
    const fovLb = document.getElementById('lbl-cam-fov');
    if (fovSl && fovLb) {
      fovSl.value = String(this.cameras.fov);
      fovLb.textContent = `${Math.round(this.cameras.fov)}°`;
      fovSl.addEventListener('input', (e) => {
        const v = Number(e.target.value);
        this.cameras.setFov(v);
        fovLb.textContent = `${Math.round(v)}°`;
        this.progression.state.settings.fov = v;
        this.progression.save();
      });
    }

    const distSl = document.getElementById('setting-cam-dist');
    const distLb = document.getElementById('lbl-cam-dist');
    if (distSl && distLb) {
      distSl.value = String(this.cameras.distance);
      distLb.textContent = `${this.cameras.distance.toFixed(1)}m`;
      distSl.addEventListener('input', (e) => {
        const v = Number(e.target.value);
        this.cameras.setDistance(v);
        distLb.textContent = `${v.toFixed(1)}m`;
        this.progression.state.settings.cameraDistance = v;
        this.progression.save();
      });
      // Keep slider live-synced when player uses mouse wheel or pinch zoom!
      this.cameras.onCameraConfigChange = () => {
        distSl.value = String(this.cameras.distance);
        distLb.textContent = `${this.cameras.distance.toFixed(1)}m`;
        this.progression.state.settings.cameraDistance = this.cameras.distance;
      };
    }

    const sensSl = document.getElementById('setting-cam-sens');
    const sensLb = document.getElementById('lbl-cam-sens');
    if (sensSl && sensLb) {
      sensSl.value = String(this.cameras.lookSensitivity);
      sensLb.textContent = `${this.cameras.lookSensitivity.toFixed(1)}x`;
      sensSl.addEventListener('input', (e) => {
        const v = Number(e.target.value);
        this.cameras.setSensitivity(v);
        sensLb.textContent = `${v.toFixed(1)}x`;
        this.progression.state.settings.lookSensitivity = v;
        this.progression.save();
      });
    }

    // Quality & Audio Sliders
    const qSel = document.getElementById('setting-quality');
    if (qSel) {
      qSel.value = this.engine.quality.id;
      qSel.addEventListener('change', (e) => {
        this.engine.applyQuality(e.target.value);
        this.progression.state.settings.quality = e.target.value;
        this.progression.save();
      });
    }

    const bindVol = (sliderId, lblId, channel, settingKey) => {
      const sl = document.getElementById(sliderId);
      const lb = document.getElementById(lblId);
      if (!sl || !lb) return;
      sl.value = String(this.audio.volumes[channel]);
      lb.textContent = `${Math.round(this.audio.volumes[channel] * 100)}%`;
      sl.addEventListener('input', (e) => {
        const v = Number(e.target.value);
        this.audio.setVolume(channel, v);
        lb.textContent = `${Math.round(v * 100)}%`;
        this.progression.state.settings[settingKey] = v;
        this.progression.save();
      });
    };
    bindVol('vol-master', 'lbl-vol-master', 'master', 'masterVolume');
    bindVol('vol-music', 'lbl-vol-music', 'music', 'musicVolume');
    bindVol('vol-sfx', 'lbl-vol-sfx', 'sfx', 'sfxVolume');
    bindVol('vol-ui', 'lbl-vol-ui', 'ui', 'uiVolume');

    // Combat HUD Exit & Result Modal Actions
    document.getElementById('hud-exit-btn')?.addEventListener('click', () => {
      this.returnToHub();
    });
    document.getElementById('result-retry-btn')?.addEventListener('click', () => {
      document.getElementById('match-result-modal')?.classList.add('hidden');
      this.restartCurrentMatch();
    });
    document.getElementById('result-hub-btn')?.addEventListener('click', () => {
      document.getElementById('match-result-modal')?.classList.add('hidden');
      this.returnToHub();
    });

    this.renderRosterGrid();
  }

  refreshAccountHeader() {
    const st = this.progression.state;
    document.getElementById('ui-account-level').textContent = String(st.level);
    document.getElementById('ui-account-coins').textContent = String(st.coins);
    const nextXp = this.progression.xpForNextLevel(st.level);
    const pct = Math.min(100, Math.round((st.xp / nextXp) * 100));
    document.getElementById('ui-xp-fill').style.width = `${pct}%`;
    document.getElementById('unlocked-count-label').textContent = `Desbloqueados: ${st.unlockedCharacters.length}/${CHARACTER_REGISTRY.length}`;
  }

  renderRosterGrid() {
    const grid = document.getElementById('roster-grid');
    if (!grid) return;

    const filtered = CHARACTER_REGISTRY.filter((c) => {
      if (this.selectedUniverseFilter !== 'Todos' && c.universe !== this.selectedUniverseFilter) {
        return false;
      }
      if (this.favoritesOnly && !this.progression.state.favorites.includes(c.id)) {
        return false;
      }
      if (
        this.searchQuery &&
        !c.name.toLowerCase().includes(this.searchQuery) &&
        !c.universe.toLowerCase().includes(this.searchQuery)
      ) {
        return false;
      }
      return true;
    });

    document.getElementById('roster-count-label').textContent = `${filtered.length} Personagens`;

    grid.innerHTML = filtered
      .map((c) => {
        const unlocked = this.progression.isUnlocked(c.id);
        const isFav = this.progression.state.favorites.includes(c.id);
        const isSel = c.id === this.selectedCharacterId;
        const pHex = `#${(c.visual.primaryColor ?? 0x2563eb).toString(16).padStart(6, '0')}`;
        const aHex = `#${(c.visual.accentColor ?? 0x38bdf8).toString(16).padStart(6, '0')}`;
        const initials = c.name
          .split(' ')
          .slice(0, 2)
          .map((w) => w[0])
          .join('')
          .toUpperCase();

        return `
          <div class="char-card ${isSel ? 'selected' : ''} ${unlocked ? '' : 'locked'}" data-charid="${c.id}">
            <div class="char-avatar-swatch" style="background: linear-gradient(135deg, ${pHex}, ${aHex}55); border-left: 3px solid ${aHex}">
              <span>${initials}</span>
              <span>${isFav ? '★' : unlocked ? '' : '🔒'}</span>
            </div>
            <div class="char-card-name" title="${c.name}">${c.name}</div>
            <div class="char-card-uni">${c.universe}</div>
          </div>
        `;
      })
      .join('');

    grid.querySelectorAll('.char-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-charid');
        this.audio.playUI(580);
        this.selectCharacter(id);
      });
    });
  }

  getEquippedSkin(charData) {
    const skins = getCharacterSkins(charData);
    const idx = this.progression.state.selectedSkins?.[charData.id] || 0;
    return skins[idx] || skins[0];
  }

  selectCharacter(charId) {
    this.selectedCharacterId = charId;
    const baseData = getCharacterById(charId);
    const effData = this.progression.getEffectiveCharacterData(baseData);
    const unlocked = this.progression.isUnlocked(charId);
    const isFav = this.progression.state.favorites.includes(charId);
    const charLvl = this.progression.getCharacterLevel(charId);
    const skins = getCharacterSkins(baseData);
    const activeSkinIdx = this.progression.state.selectedSkins?.[charId] || 0;
    const activeSkin = skins[activeSkinIdx] || skins[0];

    // Highlight card
    document.querySelectorAll('.char-card').forEach((el) => {
      el.classList.toggle('selected', el.getAttribute('data-charid') === charId);
    });

    // Update 3D Preview Rig with active skin
    if (this.previewRig) {
      this.engine.previewScene.remove(this.previewRig.root);
      this.engine.disposeObject(this.previewRig.root);
    }
    this.previewRig = buildCharacterRig(baseData.visual, false, activeSkin);
    this.engine.previewScene.add(this.previewRig.root);
    this.previewAnimState = 'idle';
    this.previewFormIdx = -1;

    // Render 4 Selectable Skin Swatches
    const skinNameEl = document.getElementById('active-skin-name');
    if (skinNameEl) skinNameEl.textContent = activeSkin.name;
    const swatchesEl = document.getElementById('skin-swatches-row');
    if (swatchesEl) {
      swatchesEl.innerHTML = skins
        .map((sk, idx) => {
          const c1 = `#${(sk.primaryColor ?? 0x2563eb).toString(16).padStart(6, '0')}`;
          const c2 = `#${(sk.secondaryColor ?? 0xfacc15).toString(16).padStart(6, '0')}`;
          return `<button class="skin-swatch-btn ${idx === activeSkinIdx ? 'active' : ''}" data-skinidx="${idx}" title="${sk.name}" style="background:linear-gradient(135deg, ${c1} 50%, ${c2} 50%)">SKIN ${idx + 1}</button>`;
        })
        .join('');

      swatchesEl.querySelectorAll('.skin-swatch-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-skinidx'));
          this.progression.state.selectedSkins[charId] = idx;
          this.progression.save();
          const chosen = skins[idx] || skins[0];
          applySkinToRig(this.previewRig, baseData.visual, chosen);
          if (skinNameEl) skinNameEl.textContent = chosen.name;
          swatchesEl.querySelectorAll('.skin-swatch-btn').forEach((b, bi) => {
            b.classList.toggle('active', bi === idx);
          });
          this.audio.playUI(720);
        });
      });
    }

    // Update Inspector Info
    document.getElementById('info-char-universe').textContent = baseData.universe;
    document.getElementById('info-char-style').textContent = baseData.combatStyle;
    document.getElementById('info-char-name').textContent = baseData.name;
    document.getElementById('info-char-desc').textContent = baseData.description;
    document.getElementById('toggle-fav-char-btn')?.classList.toggle('fav', isFav);

    const upgCost = this.progression.getUpgradeCost(charId);
    document.getElementById('char-lvl-badge').textContent = `${charLvl} (${upgCost}¢)`;

    // Locked badge & CTA
    const lockBadge = document.getElementById('char-locked-badge');
    const launchBtn = document.getElementById('launch-match-btn');
    if (!unlocked) {
      lockBadge?.classList.remove('hidden');
      document.getElementById('char-unlock-price').textContent = `${baseData.unlockCost} Créditos`;
      launchBtn.textContent = `DESBLOQUEAR POR ${baseData.unlockCost} CRÉDITOS`;
    } else {
      lockBadge?.classList.add('hidden');
      launchBtn.textContent = 'SELECIONAR & ENTRAR NA ARENA';
    }

    // Stat Bars
    const setStat = (barId, valId, val, maxRef) => {
      document.getElementById(valId).textContent = String(val);
      document.getElementById(barId).style.width = `${Math.min(100, Math.round((val / maxRef) * 100))}%`;
    };
    setStat('bar-stat-hp', 'val-stat-hp', effData.stats.hp, 1000);
    setStat('bar-stat-en', 'val-stat-en', effData.stats.energy, 220);
    setStat('bar-stat-spd', 'val-stat-spd', effData.stats.speed, 115);
    setStat('bar-stat-str', 'val-stat-str', effData.stats.strength, 115);
    setStat('bar-stat-def', 'val-stat-def', effData.stats.defense, 115);

    // Update Transformation Demo Button label with total canonical forms count
    const formsCount = (baseData.transformations || []).length;
    const demoFormBtn = document.getElementById('demo-transform-btn');
    if (demoFormBtn) {
      demoFormBtn.textContent =
        formsCount > 0 ? `Formas (${formsCount}) • Transformar` : 'Testar Transformação';
    }

    // 10 Skills List (Interactive preview on click!)
    this._renderHubSkillsList(baseData.skills);
  }

  _renderHubSkillsList(skillsArray) {
    const skList = document.getElementById('info-skills-list');
    if (!skList) return;
    skList.innerHTML = skillsArray
      .map(
        (sk, idx) => `
        <button class="skill-inspect-item" data-skidx="${idx}">
          <strong>${idx === 8 ? '★ [ULTIMATE + CUTSCENE] ' : `${idx + 1}. `}${sk.name}${sk.holdable && idx !== 8 ? ' ⚡' : ''}</strong>
          <span>Dano ${sk.damage} • Recarga ${sk.cooldown}s • Energia ${sk.energyCost}${sk.holdable && idx !== 8 ? ' • Segurar p/ 200%' : ''}</span>
        </button>
      `
      )
      .join('');

    skList.querySelectorAll('.skill-inspect-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-skidx'));
        this.demoPreviewSkill(idx);
      });
    });
  }

  demoPreviewSkill(skillIndex) {
    const baseData = getCharacterById(this.selectedCharacterId);
    const forms = baseData.transformations || [];
    const activeSkills =
      this.previewFormIdx >= 0 && forms[this.previewFormIdx]
        ? getTransformedLoadout(baseData, this.previewFormIdx, forms[this.previewFormIdx])
        : baseData.skills;
    const sk = activeSkills[skillIndex] || activeSkills[0];
    if (!sk || !this.previewRig) return;

    const animMap = {
      beam: 'skill_beam',
      colossal_fist: 'heavy',
      chidori_rush: 'punch2',
      slash_hurricane: 'kick',
      domain_ultimate: 'finisher',
      ultimate: 'finisher',
      finisher: 'finisher',
      flight_boost: 'fly',
      regeneration: 'transform'
    };
    this.previewAnimState = animMap[sk.mechanic] || 'skill_cast';
    this.previewAnimTimer = 1.0;
    this.previewRig.auraMat.color.setHex(sk.color ?? 0x38bdf8);
    this.audio.playPower(sk.mechanic === 'beam' ? 'beam' : 'projectile');
  }

  demoPreviewTransformation() {
    const baseData = getCharacterById(this.selectedCharacterId);
    if (!this.previewRig) return;
    const forms = baseData.transformations || [];
    const demoFormBtn = document.getElementById('demo-transform-btn');
    this.previewAnimState = 'transform';
    this.previewAnimTimer = 1.05;
    this.audio.playTransform();

    if (forms.length > 0) {
      this.previewFormIdx = (this.previewFormIdx + 1) % (forms.length + 1);
      if (this.previewFormIdx === forms.length) {
        this.previewFormIdx = -1;
        applyFormMorphToRig(this.previewRig, baseData.visual, null, this.getEquippedSkin(baseData));
        if (demoFormBtn) demoFormBtn.textContent = `Forma Base (0/${forms.length})`;
        this._renderHubSkillsList(baseData.skills);
      } else {
        const f = forms[this.previewFormIdx];
        applyFormMorphToRig(this.previewRig, baseData.visual, f, this.getEquippedSkin(baseData));
        if (demoFormBtn) {
          demoFormBtn.textContent = `${this.previewFormIdx + 1}/${forms.length}: ${f.name.split('(')[0].trim()}`;
        }
        this._renderHubSkillsList(getTransformedLoadout(baseData, this.previewFormIdx, f));
      }
    } else {
      this.previewFormIdx = this.previewFormIdx === 0 ? -1 : 0;
      if (this.previewFormIdx === 0) {
        const synthForm = {
          name: 'Despertar Multiversal',
          auraColor: baseData.visual?.accentColor ?? 0xfacc15
        };
        if (demoFormBtn) demoFormBtn.textContent = 'Despertar Multiversal (1/1)';
        this._renderHubSkillsList(getTransformedLoadout(baseData, 0, synthForm));
      } else {
        if (demoFormBtn) demoFormBtn.textContent = 'Testar Transformação';
        this._renderHubSkillsList(baseData.skills);
      }
    }
  }

  // ==========================================================================
  // MATCH LIFECYCLE & CINEMATIC DIMENSIONAL SPAWN
  // ==========================================================================
  startMatch(charId, modeId, arenaId) {
    this.selectedCharacterId = charId;
    this.selectedModeId = modeId;
    this.selectedArenaId = arenaId;

    // Clean previous match state
    if (this.player) {
      this.player.destroy();
      this.player = null;
    }
    this.powers.clearAll();
    this.waveManager.clearEnemies();
    this.engine.particles.clearAll();
    this.arenas.loadArena(arenaId);

    const baseChar = getCharacterById(charId);
    const effCharData = this.progression.getEffectiveCharacterData(baseChar);
    const equippedSkin = this.getEquippedSkin(baseChar);
    this.player = new FighterEntity(
      effCharData,
      this.engine.scene,
      true,
      this.engine.quality.shadows,
      equippedSkin
    );
    if (this.devMenu.state.showHitboxes) this.player.setHitboxVisible(true);
    this.cameras.setFirstPersonColors(
      equippedSkin.primaryColor ?? effCharData.visual.primaryColor,
      equippedSkin.accentColor ?? effCharData.visual.accentColor
    );

    this.inMatch = true;
    this.isPaused = false;
    this.progression.state.stats.matchesPlayed++;
    this.progression.save();

    // Hide Hub, show Cinematic Character Presentation during 8-Step Portal Descent
    document.getElementById('hub-screen')?.classList.add('hidden');
    document.getElementById('combat-hud')?.classList.add('hidden');

    const introOverlay = document.getElementById('cinematic-intro-overlay');
    document.getElementById('cinematic-universe').textContent = `UNIVERSO ${effCharData.universe.toUpperCase()}`;
    document.getElementById('cinematic-name').textContent = effCharData.name.toUpperCase();
    introOverlay?.classList.remove('hidden');

    this._populateHudSkillLabels(effCharData);
    this.updateBossHud(null);
    this.audio.setMusicMode('combat');

    // Execute 8-Step Cinematic Spawn -> on finish, reveal Combat HUD & start Wave 1!
    this.cameras.startCinematicSpawn(
      this.engine.scene,
      this.player,
      this.engine.particles,
      this.audio,
      () => {
        introOverlay?.classList.add('hidden');
        document.getElementById('combat-hud')?.classList.remove('hidden');
        this.waveManager.startMode(modeId, 1);
      }
    );
  }

  quickStartMatch() {
    if (!this.inMatch) {
      this.startMatch(this.selectedCharacterId, this.selectedModeId, this.selectedArenaId);
    }
  }

  restartCurrentMatch() {
    this.startMatch(this.selectedCharacterId, this.selectedModeId, this.selectedArenaId);
  }

  hotSwapCharacter(charId) {
    this.selectedCharacterId = charId;
    if (!this.inMatch) {
      this.selectCharacter(charId);
      return;
    }
    const prevPos = this.player ? this.player.position.clone() : new THREE.Vector3();
    if (this.player) this.player.destroy();
    const baseChar = getCharacterById(charId);
    const effData = this.progression.getEffectiveCharacterData(baseChar);
    const equippedSkin = this.getEquippedSkin(baseChar);
    this.player = new FighterEntity(
      effData,
      this.engine.scene,
      true,
      this.engine.quality.shadows,
      equippedSkin
    );
    this.player.position.copy(prevPos);
    if (this.devMenu.state.showHitboxes) this.player.setHitboxVisible(true);
    this.cameras.setFirstPersonColors(
      equippedSkin.primaryColor ?? effData.visual.primaryColor,
      equippedSkin.accentColor ?? effData.visual.accentColor
    );
    this._populateHudSkillLabels(effData);
    this.engine.particles.shockwave(prevPos, effData.visual.accentColor ?? 0x38bdf8, 6, 0.4);
    this.notifyBanner('PERSONAGEM ALTERADO', effData.name);
  }

  hotSwapArena(arenaId) {
    this.selectedArenaId = arenaId;
    const arena = this.arenas.loadArena(arenaId);
    if (this.player) this.arenas.clampToArena(this.player.position);
    this.notifyBanner('ARENA CARREGADA', arena.name);
  }

  returnToHub() {
    this.inMatch = false;
    this.powers.clearAll();
    this.waveManager.clearEnemies();
    if (this.player) {
      this.player.destroy();
      this.player = null;
    }
    document.getElementById('combat-hud')?.classList.add('hidden');
    document.getElementById('cinematic-intro-overlay')?.classList.add('hidden');
    document.getElementById('hub-screen')?.classList.remove('hidden');
    this.refreshAccountHeader();
    this.renderRosterGrid();
    this.selectCharacter(this.selectedCharacterId);
    this.audio.setMusicMode('menu');
  }

  endMatch(victory, headline) {
    if (!this.inMatch) return;
    this.isPaused = true;
    const modal = document.getElementById('match-result-modal');
    document.getElementById('result-title').textContent = victory ? 'VITÓRIA MULTIVERSAL!' : 'DERROTADO EM COMBATE';
    document.getElementById('result-subtitle').textContent = headline;
    document.getElementById('result-stats').innerHTML = `
      <div>Onda Alcançada: <strong>${this.waveManager.wave}</strong></div>
      <div>Inimigos Eliminados na Partida: <strong>${this.waveManager.totalKills}</strong></div>
      <div>Créditos Atuais: <strong>${this.progression.state.coins}</strong> • Nível: <strong>${this.progression.state.level}</strong></div>
    `;
    modal?.classList.remove('hidden');
  }

  _populateHudSkillLabels(charData, formLabel = 'FORMA BASE', activeSkills = null) {
    const skills = activeSkills || charData.skills;
    document.getElementById('hud-char-name').textContent = charData.name;
    document.getElementById('hud-form-badge').textContent = formLabel;
    for (let i = 0; i < 8; i++) {
      const el = document.getElementById(`lbl-sk-${i}`);
      const btn = document.getElementById(`btn-power-${i + 1}`);
      if (el && skills[i]) {
        const shortWord = skills[i].name.replace(/^\[.*?\]\s*/, '').split(' ')[0];
        el.textContent = skills[i].holdable ? `${shortWord}⚡` : shortWord;
        if (btn) {
          btn.title = `${skills[i].name} (${i + 1})${skills[i].holdable ? ' • Segure para carregar até 200%' : ''}`;
          btn.classList.toggle('is-holdable', Boolean(skills[i].holdable));
        }
      }
    }
    if (skills[8]) {
      document.getElementById('btn-ultimate').title = `★ ${skills[8].name} (R • Cutscene Cinematográfica)`;
    }
  }

  // ==========================================================================
  // PLAYER COMBAT INPUT DISPATCHERS
  // ==========================================================================
  triggerAction(action) {
    if (
      !this.inMatch ||
      !this.player ||
      this.player.dead ||
      this.cameras.cinematic.active ||
      this.powers.cutscenes?.active
    ) {
      return;
    }

    const aimDir = this.cameras.getAimDirection();
    const targets = this.waveManager.enemies;

    switch (action) {
      case 'punch':
      case 'kick':
      case 'heavy':
      case 'finisher':
        this.cameras.triggerFirstPersonAction();
        this.combat.performMelee(this.player, action, aimDir, targets);
        break;
      case 'jump':
        this.combat.performJump(this.player);
        break;
      case 'dodge': {
        const inp = this.mobileControls.getMoveInput();
        const fwd = this.cameras.getFlatForward();
        const right = this.cameras.getFlatRight();
        const worldMove = new THREE.Vector3()
          .addScaledVector(fwd, -inp.y)
          .addScaledVector(right, inp.x);
        this.combat.performDodge(this.player, worldMove, this.elapsedTime);
        break;
      }
      case 'transform': {
        this.powers.cancelHoldCharge();
        const res = this.player.activateTransformation(this.engine.particles, this.audio);
        // Immediately refresh ALL 8 HUD skill labels + Ultimate to the new form's exclusive loadout!
        this._populateHudSkillLabels(this.player.data, res.name.toUpperCase(), this.player.skills);
        this.powers.fx.shockRing(this.player.position, 11.5, this.player.data?.visual?.accentColor ?? 0xfacc15, 0.55);
        this.powers.fx.speedLines(0.55, this.player.data?.visual?.accentColor ?? 0xfacc15);
        this.cameras.shake(0.58, 0.36);
        this.notifyBanner(
          res.active ? 'TRANSFORMAÇÃO & NOVO LOADOUT!' : 'RETORNO À FORMA BASE',
          `${res.name} • 10 Poderes Atualizados!`
        );
        break;
      }
      case 'ultimate':
        this.triggerSkill(8);
        break;
      case 'camera': {
        const newMode = this.cameras.toggleMode(this.player);
        document.getElementById('hud-cam-label').textContent = newMode === 'first' ? '1ªP' : '3ªP';
        this.audio.playUI(640);
        break;
      }
    }
  }

  beginSkill(slotIndex) {
    if (
      !this.inMatch ||
      !this.player ||
      this.player.dead ||
      this.cameras.cinematic.active ||
      this.powers.cutscenes?.active
    ) {
      return;
    }
    const ok = this.combat.beginSkillPress(
      this.player,
      slotIndex,
      this.cameras.getAimDirection(),
      this.waveManager.enemies
    );
    if (ok) {
      this.cameras.triggerFirstPersonAction();
    }
  }

  releaseSkill(slotIndex) {
    if (!this.inMatch || !this.player || this.player.dead) return;
    const ok = this.combat.endSkillPress(
      this.player,
      slotIndex,
      () => this.cameras.getAimDirection(),
      this.waveManager.enemies
    );
    if (ok) {
      this.cameras.triggerFirstPersonAction();
    }
  }

  triggerSkill(slotIndex) {
    if (
      !this.inMatch ||
      !this.player ||
      this.player.dead ||
      this.cameras.cinematic.active ||
      this.powers.cutscenes?.active
    ) {
      return;
    }
    const ok = this.combat.useSkillSlot(
      this.player,
      slotIndex,
      this.cameras.getAimDirection(),
      this.waveManager.enemies
    );
    if (ok) {
      this.cameras.triggerFirstPersonAction();
    }
  }

  setBlocking(active) {
    if (!this.player || this.player.dead) return;
    if (active && !this.player.isBlocking) {
      this.player.blockStartTime = performance.now() * 0.001;
    }
    this.player.isBlocking = active;
  }

  // ==========================================================================
  // UI NOTIFICATIONS, FLOATING NUMBERS & PROGRESSION RENDERER
  // ==========================================================================
  notifyBanner(title, sub = '') {
    const banner = document.getElementById('wave-banner');
    if (!banner) return;
    document.getElementById('wave-banner-title').textContent = title;
    document.getElementById('wave-banner-sub').textContent = sub;
    banner.classList.remove('hidden');
    clearTimeout(this._bannerTimeout);
    this._bannerTimeout = setTimeout(() => {
      banner.classList.add('hidden');
    }, 2400);
  }

  updateBossHud(boss) {
    const card = document.getElementById('boss-hud-card');
    if (!card) return;
    if (!boss || boss.dead) {
      card.classList.add('hidden');
      return;
    }
    card.classList.remove('hidden');
    document.getElementById('boss-hud-name').textContent = boss.data.name.toUpperCase();
    document.getElementById('boss-hud-phase').textContent = `FASE ${boss.bossPhase || 1}/${boss.maxPhases || 3}`;
    const pct = Math.max(0, Math.min(100, (boss.hp / boss.maxHp) * 100));
    document.getElementById('boss-hp-fill').style.width = `${pct}%`;
  }

  _spawnFloatingText(worldPos, text, hexColor = 0xfacc15) {
    const layer = document.getElementById('floating-combat-layer');
    if (!layer) return;
    const proj = worldPos.clone().project(this.engine.camera);
    if (proj.z > 1) return; // Behind camera
    const x = (proj.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-proj.y * 0.5 + 0.5) * window.innerHeight;

    const el = document.createElement('div');
    el.className = 'dmg-pop';
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.color = `#${hexColor.toString(16).padStart(6, '0')}`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 730);
  }

  renderProgressionModal() {
    const st = this.progression.state;

    // Relics Inventory
    const relEl = document.getElementById('relics-list');
    relEl.innerHTML = RELIC_ITEMS.map((r) => {
      const owned = st.inventory.includes(r.id);
      const equipped = st.equippedRelics.includes(r.id);
      return `
        <div class="list-card">
          <div>
            <strong>${r.name}</strong>
            <div style="color:var(--text-muted);font-size:0.7rem">${r.desc}</div>
          </div>
          <button class="${equipped ? 'btn-primary' : 'btn-secondary'}" data-relic="${r.id}">
            ${!owned ? `Comprar (${r.cost}¢)` : equipped ? 'Equipado ✓' : 'Equipar'}
          </button>
        </div>
      `;
    }).join('');

    relEl.querySelectorAll('[data-relic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = this.progression.buyOrToggleRelic(btn.getAttribute('data-relic'));
        if (!res.ok && res.reason) alert(res.reason);
        this.audio.playUI(640);
        this.refreshAccountHeader();
        this.selectCharacter(this.selectedCharacterId);
        this.renderProgressionModal();
      });
    });

    // Missions
    const misEl = document.getElementById('missions-list');
    misEl.innerHTML = MISSIONS_CATALOG.map((m) => {
      const prog = Math.min(m.target, st.stats[m.stat] || 0);
      const claimed = st.claimedMissions.includes(m.id);
      const ready = prog >= m.target && !claimed;
      return `
        <div class="list-card">
          <div>
            <strong>${m.title} (${prog}/${m.target})</strong>
            <div style="color:var(--text-muted);font-size:0.7rem">${m.desc} • +${m.rewardCoins}¢</div>
          </div>
          <button class="${ready ? 'btn-primary' : 'btn-secondary'}" data-mission="${m.id}" ${!ready ? 'disabled' : ''}>
            ${claimed ? 'Concluída' : ready ? 'Resgatar!' : 'Em Progresso'}
          </button>
        </div>
      `;
    }).join('');

    misEl.querySelectorAll('[data-mission]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.progression.claimMission(btn.getAttribute('data-mission'))) {
          this.audio.playTransform();
          this.refreshAccountHeader();
          this.renderProgressionModal();
        }
      });
    });

    // Stats & Achievements
    document.getElementById('stats-summary-box').innerHTML = `
      <div>Inimigos Eliminados: <strong>${st.stats.kills}</strong> • Chefes Derrotados: <strong>${st.stats.bossKills}</strong></div>
      <div>Maior Onda: <strong>${st.stats.highestWave}</strong> • Maior Combo: <strong>${st.stats.bestCombo} Hits</strong></div>
      <div>Partidas Jogadas: <strong>${st.stats.matchesPlayed}</strong> • Dano Total: <strong>${st.stats.totalDamageDealt}</strong></div>
    `;

    document.getElementById('achievements-list').innerHTML = ACHIEVEMENTS_CATALOG.map((a) => {
      const done = st.achievements.includes(a.id);
      return `
        <div class="list-card" style="opacity:${done ? 1 : 0.5}">
          <div>
            <strong>${done ? '🏆 ' : '🔒 '}${a.title}</strong>
            <div style="color:var(--text-muted);font-size:0.7rem">${a.desc}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==========================================================================
  // MAIN REAL-TIME 60FPS GAME LOOP
  // ==========================================================================
  _gameLoop() {
    requestAnimationFrame(() => this._gameLoop());

    const rawDt = Math.min(0.05, this.clock.getDelta());
    if (this.engine.pausedForVisibility) return;

    this.engine.updateMetrics(rawDt);
    const hitStopScale = this.powers?.hitStopTimer > 0 ? 0.14 : 1.0;
    const dt = rawDt * (this.devMenu?.state.timeScale || 1.0) * hitStopScale;
    this.elapsedTime += dt;

    if (!this.inMatch) {
      // Hub Background 3D Orbit + Character Selection 3D Showcase Render
      const orbitA = this.elapsedTime * 0.14;
      this.engine.camera.position.set(Math.sin(orbitA) * 34, 15, Math.cos(orbitA) * 34);
      this.engine.camera.lookAt(0, 2, 0);
      this.arenas.update(dt);
      this.engine.render();

      if (this.previewRig) {
        if (this.previewAnimTimer > 0) {
          this.previewAnimTimer -= rawDt;
          if (this.previewAnimTimer <= 0) this.previewAnimState = 'idle';
        }
        this.previewRig.root.rotation.y = this.previewRotationY;
        animateCharacterRig(this.previewRig, this.previewAnimState, this.elapsedTime, rawDt, {
          stateProgress: 0.5,
          auraActive: this.previewFormIdx >= 0 || this.previewAnimState !== 'idle'
        });
        this.previewRenderer.render(this.engine.previewScene, this.engine.previewCamera);
      }
      this.devMenu.updateTelemetry();
      return;
    }

    if (this.isPaused) {
      this.engine.render();
      return;
    }

    // Widescreen Anime Ultimate Cutscene Freeze-Frame Orbit!
    if (this.powers.cutscenes?.update(rawDt)) {
      if (this.player) {
        animateCharacterRig(this.player.rig, this.player.state, this.elapsedTime, rawDt, {
          auraActive: true
        });
      }
      this.powers.fx.update(rawDt);
      this.engine.particles.update(rawDt);
      this.engine.render();
      return;
    }

    // Active Match Update
    const moveInput = this.mobileControls.getMoveInput();
    let worldMove = null;
    if (!this.cameras.cinematic.active && this.cameras.mode !== 'free') {
      const fwd = this.cameras.getFlatForward();
      const right = this.cameras.getFlatRight();
      worldMove = new THREE.Vector3()
        .addScaledVector(fwd, -moveInput.y)
        .addScaledVector(right, moveInput.x);
    }

    if (this.player) {
      if (!this.cameras.cinematic.active) {
        this.combat.updateFighter(this.player, dt, this.elapsedTime, worldMove);
      } else {
        animateCharacterRig(this.player.rig, this.player.state, this.elapsedTime, dt, {
          auraActive: true
        });
      }

      if (this.player.dead) {
        this.endMatch(false, `${this.player.data.name} caiu na Onda ${this.waveManager.wave}`);
      }
    }

    if (!this.cameras.cinematic.active) {
      this.waveManager.update(dt, this.elapsedTime, this.player);
    }

    this.powers.update(
      this.powers.hitStopTimer > 0 ? rawDt : dt,
      () => this.cameras.getAimDirection(),
      this.combat.getCallbacks(),
      this.elapsedTime
    );
    this.arenas.update(dt);
    this.engine.particles.update(dt);

    this.cameras.update(
      dt,
      this.elapsedTime,
      this.player,
      this.engine.scene,
      this.engine.particles,
      this.audio,
      moveInput
    );

    this._syncMatchHud();
    this.devMenu.updateTelemetry();

    this.engine.render();
  }

  _syncMatchHud() {
    const p = this.player;
    if (!p) return;

    const hpPct = Math.max(0, Math.min(100, (p.hp / p.maxHp) * 100));
    const enPct = Math.max(0, Math.min(100, (p.energy / p.maxEnergy) * 100));
    const stPct = Math.max(0, Math.min(100, (p.stamina / p.maxStamina) * 100));

    document.getElementById('hud-hp-fill').style.width = `${hpPct}%`;
    document.getElementById('hud-hp-text').textContent = `${Math.ceil(p.hp)} / ${p.maxHp}`;
    document.getElementById('hud-energy-fill').style.width = `${enPct}%`;
    document.getElementById('hud-energy-text').textContent = `${Math.floor(p.energy)} / ${p.maxEnergy}`;
    document.getElementById('hud-stamina-fill').style.width = `${stPct}%`;

    const modeObj = GAME_MODES.find((m) => m.id === this.waveManager.mode);
    document.getElementById('hud-mode-label').textContent = (modeObj?.name || 'SURVIVAL').toUpperCase();
    document.getElementById('hud-wave-label').textContent =
      this.waveManager.mode === 'challenge'
        ? `META ${this.waveManager.totalKills}/${this.waveManager.challengeGoalKills} (${Math.ceil(this.waveManager.challengeTimer)}s)`
        : `ONDA ${this.waveManager.wave}`;

    const alive = this.waveManager.enemies.filter((e) => !e.dead).length;
    document.getElementById('hud-enemies-count').textContent = `Inimigos: ${alive}`;

    if (this.waveManager.activeBoss) {
      this.updateBossHud(this.waveManager.activeBoss);
    }

    this.mobileControls.syncSkillButtons(p);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.multiverseGame = new MultiverseFightsApp();
});
