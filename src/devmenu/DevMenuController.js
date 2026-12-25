// THE MULTIVERSE FIGHTS - Protected Developer Menu with ALL 40 Functional Capabilities
// Access Gate: Secret code "MULTIVERSE" (or "DEV") or 5x rapid tap on version badge + confirmation.
// Categorized switches, sliders, selectors, and instant action buttons that never break match state.
import * as THREE from '../../vendor/three.module.js';
import { CHARACTER_REGISTRY } from '../characters/CharacterRegistry.js';
import { ARENAS_CATALOG } from '../arenas/ArenaManager.js';
import { ENEMY_ARCHETYPES } from '../enemies/EnemyAndWaveManager.js';
import { BOSS_CATALOG } from '../bosses/BossCatalog.js';

export class DevMenuController {
  constructor(app) {
    this.app = app;
    this.unlocked = false;
    this.isOpen = false;

    this.state = {
      showHitboxes: false,
      showCoords: false,
      showFps: false,
      showDebugInfo: false,
      freeCam: false,
      timeScale: 1.0
    };

    this._mountUI();
  }

  requestAccess() {
    if (this.unlocked) {
      this.togglePanel(true);
      return;
    }
    const modal = document.getElementById('dev-auth-modal');
    if (modal) {
      modal.classList.remove('hidden');
      const input = document.getElementById('dev-pass-input');
      if (input) {
        input.value = '';
        input.focus();
      }
    }
  }

  togglePanel(forceState) {
    this.isOpen = forceState !== undefined ? forceState : !this.isOpen;
    const panel = document.getElementById('dev-menu-panel');
    if (panel) {
      panel.classList.toggle('hidden', !this.isOpen);
    }
  }

  _mountUI() {
    const container = document.getElementById('dev-menu-root');
    if (!container) return;

    const charOptions = CHARACTER_REGISTRY.map(
      (c) => `<option value="${c.id}">${c.name} (${c.universe})</option>`
    ).join('');
    const arenaOptions = ARENAS_CATALOG.map(
      (a) => `<option value="${a.id}">${a.name}</option>`
    ).join('');
    const enemyOptions = Object.values(ENEMY_ARCHETYPES)
      .map((e) => `<option value="${e.id}">${e.name}</option>`)
      .join('');
    const bossOptions = BOSS_CATALOG.map(
      (b) => `<option value="${b.id}">${b.name} (${b.universe})</option>`
    ).join('');

    container.innerHTML = `
      <!-- Developer Auth Gate Modal -->
      <div id="dev-auth-modal" class="dev-auth-modal hidden" role="dialog" aria-label="Acesso Desenvolvedor">
        <div class="dev-auth-box">
          <h3>ACESSO DE DESENVOLVEDOR</h3>
          <p>Insira a chave de engenharia para desbloquear as 40 funções do Dev Menu (Dica: <code>DEV</code> ou <code>MULTIVERSE</code>).</p>
          <input id="dev-pass-input" type="password" placeholder="Código de acesso..." autocomplete="off" />
          <div id="dev-auth-error" class="dev-auth-error"></div>
          <div class="dev-auth-actions">
            <button id="dev-auth-cancel" class="btn-secondary">Cancelar</button>
            <button id="dev-auth-submit" class="btn-primary">Autenticar</button>
          </div>
        </div>
      </div>

      <!-- Floating Debug Telemetry Overlay (#33, #34, #35) -->
      <div id="dev-telemetry-overlay" class="dev-telemetry hidden"></div>

      <!-- Separate 40-Function Dev Menu Drawer -->
      <aside id="dev-menu-panel" class="dev-panel hidden" aria-label="Dev Menu 40 Funções">
        <header class="dev-panel-header">
          <div>
            <span class="dev-badge">STUDIO DEV TOOLS</span>
            <h2>DEV MENU — 40 FUNÇÕES</h2>
          </div>
          <button id="dev-close-btn" class="btn-icon" title="Fechar Dev Menu">✕</button>
        </header>

        <nav class="dev-tabs">
          <button class="dev-tab active" data-devtab="player">Jogador (1-14)</button>
          <button class="dev-tab" data-devtab="world">Mundo & Ondas (15-29)</button>
          <button class="dev-tab" data-devtab="debug">Debug & IA (30-40)</button>
        </nav>

        <div class="dev-body">
          <!-- TAB 1: PLAYER & UNLOCKS (1..14, 28, 29) -->
          <section class="dev-section active" data-devsection="player">
            <div class="dev-grid-toggles">
              <label class="dev-toggle"><span>1. Invencibilidade</span><input type="checkbox" id="dev-fn-1" /></label>
              <label class="dev-toggle"><span>2. Vida Infinita</span><input type="checkbox" id="dev-fn-2" /></label>
              <label class="dev-toggle"><span>3. Energia Infinita</span><input type="checkbox" id="dev-fn-3" /></label>
              <label class="dev-toggle"><span>4. Stamina Infinita</span><input type="checkbox" id="dev-fn-4" /></label>
              <label class="dev-toggle"><span>5. Voo Livre</span><input type="checkbox" id="dev-fn-5" /></label>
              <label class="dev-toggle"><span>6. Supervelocidade</span><input type="checkbox" id="dev-fn-6" /></label>
              <label class="dev-toggle"><span>7. Superpulo</span><input type="checkbox" id="dev-fn-7" /></label>
              <label class="dev-toggle"><span>8. Cooldown Zero</span><input type="checkbox" id="dev-fn-8" /></label>
            </div>

            <div class="dev-slider-row">
              <label>9. Multiplicador de Dano: <strong id="val-fn-9">1.0x</strong></label>
              <input type="range" id="dev-fn-9" min="0.5" max="10" step="0.5" value="1" />
            </div>
            <div class="dev-slider-row">
              <label>10. Multiplicador de Defesa: <strong id="val-fn-10">1.0x</strong></label>
              <input type="range" id="dev-fn-10" min="0.5" max="10" step="0.5" value="1" />
            </div>
            <div class="dev-slider-row">
              <label>11. Multiplicador de Velocidade: <strong id="val-fn-11">1.0x</strong></label>
              <input type="range" id="dev-fn-11" min="0.5" max="4" step="0.25" value="1" />
            </div>

            <div class="dev-btn-row">
              <button id="dev-fn-12" class="dev-btn">12. Desbloquear 165 Personagens</button>
              <button id="dev-fn-13" class="dev-btn">13. Desbloquear/Resetar Habilidades</button>
            </div>
            <div class="dev-btn-row">
              <button id="dev-fn-28" class="dev-btn">28. Recuperar Vida (100%)</button>
              <button id="dev-fn-29" class="dev-btn">29. Recuperar Energia (100%)</button>
            </div>

            <div class="dev-select-row">
              <label>14. Selecionar Qualquer Personagem (Ao Vivo):</label>
              <div class="dev-inline">
                <select id="dev-fn-14-sel">${charOptions}</select>
                <button id="dev-fn-14" class="dev-btn-accent">Trocar</button>
              </div>
            </div>
          </section>

          <!-- TAB 2: ARENA, SPAWNER, PHYSICS & WAVES (15..27) -->
          <section class="dev-section" data-devsection="world">
            <div class="dev-select-row">
              <label>15. Selecionar Qualquer Arena:</label>
              <div class="dev-inline">
                <select id="dev-fn-15-sel">${arenaOptions}</select>
                <button id="dev-fn-15" class="dev-btn-accent">Carregar</button>
              </div>
            </div>

            <div class="dev-select-row">
              <label>16. Criar Inimigos:</label>
              <div class="dev-inline">
                <select id="dev-fn-16-sel">${enemyOptions}</select>
                <button id="dev-fn-16" class="dev-btn-accent">Spawnar</button>
              </div>
            </div>

            <div class="dev-select-row">
              <label>17. Criar Chefes:</label>
              <div class="dev-inline">
                <select id="dev-fn-17-sel">${bossOptions}</select>
                <button id="dev-fn-17" class="dev-btn-accent">Invocar Chefe</button>
              </div>
            </div>

            <div class="dev-btn-row">
              <button id="dev-fn-18" class="dev-btn">18. Remover Todos Inimigos</button>
              <button id="dev-fn-19" class="dev-btn-danger">19. Eliminar Todos (Kill & XP)</button>
            </div>

            <div class="dev-select-row">
              <label>20. Teletransporte (X, Y, Z ou Centro):</label>
              <div class="dev-inline">
                <input id="dev-fn-20-x" type="number" value="0" style="width:58px" />
                <input id="dev-fn-20-y" type="number" value="6" style="width:58px" />
                <input id="dev-fn-20-z" type="number" value="0" style="width:58px" />
                <button id="dev-fn-20" class="dev-btn-accent">Ir</button>
              </div>
            </div>

            <div class="dev-slider-row">
              <label>21. Controle da Gravidade: <strong id="val-fn-21">-24</strong></label>
              <input type="range" id="dev-fn-21" min="-45" max="-2" step="1" value="-24" />
            </div>
            <div class="dev-slider-row">
              <label>22. Velocidade do Jogo (Time Scale): <strong id="val-fn-22">1.0x</strong></label>
              <input type="range" id="dev-fn-22" min="0.2" max="2.5" step="0.1" value="1.0" />
            </div>
            <div class="dev-slider-row">
              <label>23. Controle da Dificuldade: <strong id="val-fn-23">1.0x</strong></label>
              <input type="range" id="dev-fn-23" min="0.4" max="3.5" step="0.1" value="1.0" />
            </div>
            <div class="dev-slider-row">
              <label>24. Quantidade de Inimigos por Onda: <strong id="val-fn-24">1.0x</strong></label>
              <input type="range" id="dev-fn-24" min="0.5" max="2.5" step="0.25" value="1.0" />
            </div>

            <div class="dev-btn-row">
              <button id="dev-fn-25" class="dev-btn">25. Pular Onda (+1)</button>
              <button id="dev-fn-27" class="dev-btn">27. Ativar Modo Infinito</button>
            </div>

            <div class="dev-select-row">
              <label>26. Definir Número da Onda:</label>
              <div class="dev-inline">
                <input id="dev-fn-26-val" type="number" min="1" max="999" value="5" />
                <button id="dev-fn-26" class="dev-btn-accent">Aplicar Onda</button>
              </div>
            </div>
          </section>

          <!-- TAB 3: LIGHTING, DEBUG, AI, SCALE & SKILLS TEST (30..40) -->
          <section class="dev-section" data-devsection="debug">
            <div class="dev-select-row">
              <label>30. Alterar Iluminação:</label>
              <select id="dev-fn-30">
                <option value="default">Padrão da Arena</option>
                <option value="noon">Meio-Dia Radiante</option>
                <option value="sunset">Crepúsculo Escarlate</option>
                <option value="cosmic">Vazio Cósmico</option>
                <option value="inferno">Inferno Carmesim</option>
              </select>
            </div>

            <div class="dev-grid-toggles">
              <label class="dev-toggle"><span>31. Câmera Livre</span><input type="checkbox" id="dev-fn-31" /></label>
              <label class="dev-toggle"><span>32. Visualizar Hitboxes</span><input type="checkbox" id="dev-fn-32" /></label>
              <label class="dev-toggle"><span>33. Visualizar Coordenadas</span><input type="checkbox" id="dev-fn-33" /></label>
              <label class="dev-toggle"><span>34. Mostrar FPS</span><input type="checkbox" id="dev-fn-34" /></label>
              <label class="dev-toggle"><span>35. Informações de Debug</span><input type="checkbox" id="dev-fn-35" /></label>
              <label class="dev-toggle"><span>36. IA dos Inimigos Ativa</span><input type="checkbox" id="dev-fn-36" checked /></label>
            </div>

            <div class="dev-slider-row">
              <label>37. Tamanho do Personagem: <strong id="val-fn-37">1.0x</strong></label>
              <input type="range" id="dev-fn-37" min="0.5" max="3.0" step="0.1" value="1.0" />
            </div>
            <div class="dev-slider-row">
              <label>38. Tamanho dos Inimigos: <strong id="val-fn-38">1.0x</strong></label>
              <input type="range" id="dev-fn-38" min="0.5" max="3.0" step="0.1" value="1.0" />
            </div>

            <div class="dev-btn-row">
              <button id="dev-fn-39" class="dev-btn-accent">39. Testar Todas as 10 Habilidades</button>
            </div>
            <div class="dev-btn-row">
              <button id="dev-fn-40" class="dev-btn-danger">40. Reiniciar Partida</button>
            </div>
          </section>
        </div>
      </aside>
    `;

    this._bindEvents();
  }

  _bindEvents() {
    // Auth modal
    const modal = document.getElementById('dev-auth-modal');
    const passInput = document.getElementById('dev-pass-input');
    const errEl = document.getElementById('dev-auth-error');

    const checkAuth = () => {
      const val = (passInput.value || '').trim().toUpperCase();
      if (val === 'DEV' || val === 'MULTIVERSE' || val === '2026' || val === 'ADMIN') {
        this.unlocked = true;
        modal.classList.add('hidden');
        this.togglePanel(true);
        this.app.audio.playUI(780);
      } else {
        errEl.textContent = 'Código inválido. Use DEV ou MULTIVERSE.';
      }
    };

    document.getElementById('dev-auth-submit')?.addEventListener('click', checkAuth);
    passInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkAuth();
    });
    document.getElementById('dev-auth-cancel')?.addEventListener('click', () => {
      modal.classList.add('hidden');
    });
    document.getElementById('dev-close-btn')?.addEventListener('click', () => {
      this.togglePanel(false);
    });

    // Keyboard shortcut F2 or Backquote (`)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'F2' || e.key === '`') {
        if (this.unlocked) this.togglePanel();
        else this.requestAccess();
      }
    });

    // Tabs
    document.querySelectorAll('.dev-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.dev-tab').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.dev-section').forEach((s) => s.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.getAttribute('data-devtab');
        document.querySelector(`.dev-section[data-devsection="${target}"]`)?.classList.add('active');
      });
    });

    // Bind 1..8 Combat Dev Flags
    const bindFlag = (id, flagName) => {
      document.getElementById(id)?.addEventListener('change', (e) => {
        this.app.combat.devFlags[flagName] = e.target.checked;
      });
    };
    bindFlag('dev-fn-1', 'invincible');
    bindFlag('dev-fn-2', 'infiniteHp');
    bindFlag('dev-fn-3', 'infiniteEnergy');
    bindFlag('dev-fn-4', 'infiniteStamina');
    bindFlag('dev-fn-5', 'freeFlight');
    bindFlag('dev-fn-6', 'superSpeed');
    bindFlag('dev-fn-7', 'superJump');
    bindFlag('dev-fn-8', 'zeroCooldown');

    // 9, 10, 11 Multipliers
    document.getElementById('dev-fn-9')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      document.getElementById('val-fn-9').textContent = `${v.toFixed(1)}x`;
      if (this.app.player) this.app.player.damageMultiplier = v;
    });
    document.getElementById('dev-fn-10')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      document.getElementById('val-fn-10').textContent = `${v.toFixed(1)}x`;
      if (this.app.player) this.app.player.defenseMultiplier = v;
    });
    document.getElementById('dev-fn-11')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      document.getElementById('val-fn-11').textContent = `${v.toFixed(2)}x`;
      if (this.app.player) this.app.player.speedMultiplier = v;
    });

    // 12. Unlock all characters
    document.getElementById('dev-fn-12')?.addEventListener('click', () => {
      this.app.progression.unlockAllCharacters();
      this.app.renderRosterGrid();
      this.app.notifyBanner('DEV MENU', 'Todos os 90 personagens foram desbloqueados!');
    });

    // 13. Unlock/reset all skill cooldowns & max energy
    document.getElementById('dev-fn-13')?.addEventListener('click', () => {
      if (this.app.player) {
        this.app.player.cooldowns.fill(0);
        this.app.player.energy = this.app.player.maxEnergy;
      }
      this.app.notifyBanner('DEV MENU', 'Todas as 10 habilidades prontas para uso!');
    });

    // 14. Live swap any character mid-match
    document.getElementById('dev-fn-14')?.addEventListener('click', () => {
      const charId = document.getElementById('dev-fn-14-sel').value;
      this.app.hotSwapCharacter(charId);
    });

    // 15. Live load any arena
    document.getElementById('dev-fn-15')?.addEventListener('click', () => {
      const arenaId = document.getElementById('dev-fn-15-sel').value;
      this.app.hotSwapArena(arenaId);
    });

    // 16. Spawn enemy
    document.getElementById('dev-fn-16')?.addEventListener('click', () => {
      if (!this.app.inMatch) this.app.quickStartMatch();
      const type = document.getElementById('dev-fn-16-sel').value;
      const pos = this.app.player
        ? this.app.player.position.clone().add(new THREE.Vector3((Math.random() - 0.5) * 8, 0, -9))
        : null;
      const e = this.app.waveManager.spawnEnemy(type, pos);
      if (e && this.state.showHitboxes) e.setHitboxVisible(true);
    });

    // 17. Spawn boss
    document.getElementById('dev-fn-17')?.addEventListener('click', () => {
      if (!this.app.inMatch) this.app.quickStartMatch();
      const bossId = document.getElementById('dev-fn-17-sel').value;
      const b = this.app.waveManager.spawnBoss(bossId);
      if (b && this.state.showHitboxes) b.setHitboxVisible(true);
    });

    // 18. Remove all enemies cleanly
    document.getElementById('dev-fn-18')?.addEventListener('click', () => {
      this.app.waveManager.clearEnemies();
      this.app.updateBossHud(null);
    });

    // 19. Eliminate all enemies with combat damage & rewards
    document.getElementById('dev-fn-19')?.addEventListener('click', () => {
      const list = [...this.app.waveManager.enemies];
      list.forEach((e) => {
        if (!e.dead) {
          this.app.combat.applyDamage(this.app.player, e, 999999, new THREE.Vector3(0, 6, 0), 0xfacc15);
        }
      });
    });

    // 20. Teleport player
    document.getElementById('dev-fn-20')?.addEventListener('click', () => {
      if (!this.app.player) return;
      const x = Number(document.getElementById('dev-fn-20-x').value) || 0;
      const y = Math.max(0, Number(document.getElementById('dev-fn-20-y').value) || 0);
      const z = Number(document.getElementById('dev-fn-20-z').value) || 0;
      this.app.player.position.set(x, y, z);
      this.app.player.velocity.set(0, 0, 0);
      this.app.arenas.clampToArena(this.app.player.position);
      this.app.engine.particles.shockwave(this.app.player.position, 0x38bdf8, 5, 0.35);
    });

    // 21. Gravity control
    document.getElementById('dev-fn-21')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      document.getElementById('val-fn-21').textContent = String(v);
      this.app.combat.gravity = v;
    });

    // 22. Game Speed (Time Scale)
    document.getElementById('dev-fn-22')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      document.getElementById('val-fn-22').textContent = `${v.toFixed(1)}x`;
      this.state.timeScale = v;
    });

    // 23. Difficulty multiplier
    document.getElementById('dev-fn-23')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      document.getElementById('val-fn-23').textContent = `${v.toFixed(1)}x`;
      this.app.waveManager.difficultyMultiplier = v;
    });

    // 24. Enemy count multiplier
    document.getElementById('dev-fn-24')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      document.getElementById('val-fn-24').textContent = `${v.toFixed(2)}x`;
      this.app.waveManager.spawnCountMultiplier = v;
    });

    // 25. Skip wave
    document.getElementById('dev-fn-25')?.addEventListener('click', () => {
      if (!this.app.inMatch) return;
      this.app.waveManager.skipToWave(this.app.waveManager.wave + 1);
    });

    // 26. Set specific wave number
    document.getElementById('dev-fn-26')?.addEventListener('click', () => {
      if (!this.app.inMatch) return;
      const w = Math.max(1, Number(document.getElementById('dev-fn-26-val').value) || 1);
      this.app.waveManager.skipToWave(w);
    });

    // 27. Activate Infinite Mode
    document.getElementById('dev-fn-27')?.addEventListener('click', () => {
      this.app.waveManager.mode = 'infinite';
      this.app.notifyBanner('MODO INFINITO ATIVO', 'Ondas ilimitadas habilitadas!');
    });

    // 28 & 29. Restore HP / Energy
    document.getElementById('dev-fn-28')?.addEventListener('click', () => {
      if (this.app.player) this.app.player.hp = this.app.player.maxHp;
    });
    document.getElementById('dev-fn-29')?.addEventListener('click', () => {
      if (this.app.player) this.app.player.energy = this.app.player.maxEnergy;
    });

    // 30. Lighting preset
    document.getElementById('dev-fn-30')?.addEventListener('change', (e) => {
      if (e.target.value === 'default' && this.app.arenas.currentArena) {
        const a = this.app.arenas.currentArena;
        this.app.engine.scene.background.setHex(a.skyColor);
        this.app.engine.scene.fog.color.setHex(a.fogColor);
        this.app.engine.sunLight.color.setHex(a.sunColor);
        this.app.engine.rimLight.color.setHex(a.rimColor);
      } else {
        this.app.engine.setLightingPreset(e.target.value);
      }
    });

    // 31. Free Camera
    document.getElementById('dev-fn-31')?.addEventListener('change', (e) => {
      this.state.freeCam = e.target.checked;
      this.app.cameras.setFreeCam(e.target.checked, this.app.player);
    });

    // 32. Visualize Hitboxes
    document.getElementById('dev-fn-32')?.addEventListener('change', (e) => {
      this.state.showHitboxes = e.target.checked;
      if (this.app.player) this.app.player.setHitboxVisible(this.state.showHitboxes);
      this.app.waveManager.enemies.forEach((en) => en.setHitboxVisible(this.state.showHitboxes));
    });

    // 33, 34, 35 Telemetry toggles
    ['dev-fn-33', 'dev-fn-34', 'dev-fn-35'].forEach((id) => {
      document.getElementById(id)?.addEventListener('change', () => {
        this.state.showCoords = document.getElementById('dev-fn-33').checked;
        this.state.showFps = document.getElementById('dev-fn-34').checked;
        this.state.showDebugInfo = document.getElementById('dev-fn-35').checked;
        this.updateTelemetry();
      });
    });

    // 36. Toggle Enemy AI
    document.getElementById('dev-fn-36')?.addEventListener('change', (e) => {
      this.app.waveManager.aiEnabled = e.target.checked;
    });

    // 37. Character Scale
    document.getElementById('dev-fn-37')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      document.getElementById('val-fn-37').textContent = `${v.toFixed(1)}x`;
      if (this.app.player) this.app.player.setCustomScale(v);
    });

    // 38. Enemy Scale
    document.getElementById('dev-fn-38')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      document.getElementById('val-fn-38').textContent = `${v.toFixed(1)}x`;
      this.app.waveManager.enemyScaleMultiplier = v;
      this.app.waveManager.enemies.forEach((en) => en.setCustomScale(v));
    });

    // 39. Showcase / Test all 10 skills sequentially
    document.getElementById('dev-fn-39')?.addEventListener('click', () => {
      if (!this.app.inMatch) this.app.quickStartMatch();
      const p = this.app.player;
      if (!p) return;
      this.app.notifyBanner('TESTE DE PODERES', `Executando as 10 habilidades de ${p.data.name}...`);
      p.skills.forEach((sk, idx) => {
        setTimeout(() => {
          if (!this.app.player || this.app.player.dead) return;
          this.app.player.energy = this.app.player.maxEnergy;
          this.app.player.cooldowns[idx] = 0;
          this.app.combat.useSkillSlot(
            this.app.player,
            idx,
            this.app.cameras.getAimDirection(),
            this.app.waveManager.enemies
          );
        }, idx * 480);
      });
    });

    // 40. Restart Match safely
    document.getElementById('dev-fn-40')?.addEventListener('click', () => {
      this.app.restartCurrentMatch();
    });
  }

  updateTelemetry() {
    const el = document.getElementById('dev-telemetry-overlay');
    if (!el) return;
    const anyOn = this.state.showCoords || this.state.showFps || this.state.showDebugInfo;
    el.classList.toggle('hidden', !anyOn);
    if (!anyOn) return;

    const lines = [];
    if (this.state.showFps) {
      lines.push(`FPS: ${this.app.engine.fps} | Qualidade: ${this.app.engine.quality.id.toUpperCase()}`);
    }
    if (this.state.showCoords && this.app.player) {
      const p = this.app.player.position;
      lines.push(`POS: X=${p.x.toFixed(1)} Y=${p.y.toFixed(1)} Z=${p.z.toFixed(1)}`);
    }
    if (this.state.showDebugInfo) {
      const alive = this.app.waveManager.enemies.filter((e) => !e.dead).length;
      const parts = this.app.engine.particles.activeCount;
      const projs = this.app.powers.projectiles.length;
      const st = this.app.player ? this.app.player.state : 'menu';
      lines.push(`Inimigos: ${alive} | Partículas: ${parts} | Projéteis: ${projs} | Estado: ${st}`);
    }
    el.textContent = lines.join('  •  ');
  }
}
