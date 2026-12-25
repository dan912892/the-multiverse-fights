// THE MULTIVERSE FIGHTS - Mobile-First True Multi-Touch Controls + Keyboard/Mouse Bindings
// Features:
// - Analog Virtual Joystick (multi-touch independent touch identifier tracking)
// - All 16 Combat Buttons: Punch, Kick, Jump, Block, Dodge, Power 1..8, Ultimate, Transformation, Camera Toggle
// - Circular SVG Cooldown indicator, Energy Availability dim state, Touch ripple animation
// - Interactive HUD Layout Editor: drag to reposition & slider to resize controls, persisted via ProgressionManager

export class MobileControls {
  constructor(app) {
    this.app = app;
    this.joyVec = { x: 0, y: 0 };
    this.keys = new Set();
    this.editMode = false;

    this._joyTouchId = null;
    this._joyCenter = { x: 0, y: 0 };
    this._joyMaxR = 52;

    this.buttonHoldTimers = {};
    this._bindKeyboard();
    this._bindJoystick();
    this._bindActionButtons();
    this._bindLayoutEditor();
    this.restoreSavedLayout();
  }

  getMoveInput() {
    let x = this.joyVec.x;
    let y = this.joyVec.y;

    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;

    const len = Math.hypot(x, y);
    if (len > 1) {
      x /= len;
      y /= len;
    }
    return { x, y };
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
      this.keys.add(e.code);

      if (!this.app.inMatch || this.app.isPaused) return;

      switch (e.code) {
        case 'KeyJ':
          this.app.triggerAction('punch');
          break;
        case 'KeyK':
          this.app.triggerAction('kick');
          break;
        case 'KeyL':
          this.app.triggerAction('heavy');
          break;
        case 'KeyU':
          this.app.triggerAction('finisher');
          break;
        case 'Space':
          e.preventDefault();
          this.app.triggerAction('jump');
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          this.app.triggerAction('dodge');
          break;
        case 'KeyF':
          this.app.setBlocking(true);
          break;
        case 'KeyT':
          this.app.triggerAction('transform');
          break;
        case 'KeyV':
          this.app.triggerAction('camera');
          break;
        case 'KeyR':
          this.app.triggerAction('ultimate');
          break;
        case 'Digit1':
        case 'Digit2':
        case 'Digit3':
        case 'Digit4':
        case 'Digit5':
        case 'Digit6':
        case 'Digit7':
        case 'Digit8': {
          if (e.repeat) break;
          const slot = Number(e.code.replace('Digit', '')) - 1;
          this.app.beginSkill(slot);
          break;
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.code === 'KeyF') {
        this.app.setBlocking(false);
      } else if (/^Digit[1-8]$/.test(e.code)) {
        const slot = Number(e.code.replace('Digit', '')) - 1;
        this.app.releaseSkill(slot);
      }
    });
  }

  _bindJoystick() {
    const zone = document.getElementById('joystick-zone');
    const base = document.getElementById('joystick-base');
    const stick = document.getElementById('joystick-stick');
    if (!zone || !base || !stick) return;

    const updateStick = (clientX, clientY) => {
      const dx = clientX - this._joyCenter.x;
      const dy = clientY - this._joyCenter.y;
      const dist = Math.hypot(dx, dy);
      const clamped = Math.min(dist, this._joyMaxR);
      const ang = Math.atan2(dy, dx);
      const sx = Math.cos(ang) * clamped;
      const sy = Math.sin(ang) * clamped;

      stick.style.transform = `translate(calc(-50% + ${sx}px), calc(-50% + ${sy}px))`;
      this.joyVec.x = sx / this._joyMaxR;
      this.joyVec.y = sy / this._joyMaxR;
    };

    const resetStick = () => {
      this._joyTouchId = null;
      stick.style.transform = 'translate(-50%, -50%)';
      this.joyVec.x = 0;
      this.joyVec.y = 0;
      base.classList.remove('active');
    };

    zone.addEventListener(
      'touchstart',
      (e) => {
        if (this.editMode) return;
        e.stopPropagation();
        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          if (this._joyTouchId === null) {
            this._joyTouchId = t.identifier;
            const rect = base.getBoundingClientRect();
            this._joyCenter.x = rect.left + rect.width / 2;
            this._joyCenter.y = rect.top + rect.height / 2;
            base.classList.add('active');
            updateStick(t.clientX, t.clientY);
          }
        }
      },
      { passive: true }
    );

    zone.addEventListener(
      'touchmove',
      (e) => {
        if (this.editMode) return;
        e.stopPropagation();
        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          if (t.identifier === this._joyTouchId) {
            updateStick(t.clientX, t.clientY);
          }
        }
      },
      { passive: true }
    );

    const endHandler = (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === this._joyTouchId) {
          resetStick();
        }
      }
    };
    zone.addEventListener('touchend', endHandler, { passive: true });
    zone.addEventListener('touchcancel', endHandler, { passive: true });

    // Desktop mouse fallback on virtual joystick for testing in browser
    let mouseJoy = false;
    zone.addEventListener('mousedown', (e) => {
      if (this.editMode) return;
      e.stopPropagation();
      mouseJoy = true;
      const rect = base.getBoundingClientRect();
      this._joyCenter.x = rect.left + rect.width / 2;
      this._joyCenter.y = rect.top + rect.height / 2;
      base.classList.add('active');
      updateStick(e.clientX, e.clientY);
    });
    window.addEventListener('mousemove', (e) => {
      if (mouseJoy && !this.editMode) updateStick(e.clientX, e.clientY);
    });
    window.addEventListener('mouseup', () => {
      if (mouseJoy) {
        mouseJoy = false;
        resetStick();
      }
    });
  }

  _bindActionButtons() {
    const buttons = document.querySelectorAll('[data-combat-btn]');
    buttons.forEach((btn) => {
      const action = btn.getAttribute('data-combat-btn');

      const pressStart = (e) => {
        if (this.editMode) return;
        e.preventDefault();
        e.stopPropagation();
        btn.classList.add('pressed');

        if (action === 'block') {
          this.app.setBlocking(true);
        } else if (action === 'punch') {
          // Hold punch > 350ms triggers Charged Heavy Attack!
          this.app.triggerAction('punch');
          this.buttonHoldTimers.punch = setTimeout(() => {
            this.app.triggerAction('heavy');
          }, 380);
        } else if (action === 'kick') {
          // Hold kick > 400ms triggers Finisher!
          this.app.triggerAction('kick');
          this.buttonHoldTimers.kick = setTimeout(() => {
            this.app.triggerAction('finisher');
          }, 420);
        } else if (action.startsWith('skill_')) {
          const slot = Number(action.replace('skill_', ''));
          if (slot === 8) this.app.triggerSkill(8);
          else this.app.beginSkill(slot);
        } else {
          this.app.triggerAction(action);
        }
      };

      const pressEnd = (e) => {
        if (this.editMode) return;
        e.stopPropagation();
        btn.classList.remove('pressed');
        if (action === 'block') {
          this.app.setBlocking(false);
        } else if (action.startsWith('skill_')) {
          const slot = Number(action.replace('skill_', ''));
          if (slot !== 8) this.app.releaseSkill(slot);
        }
        if (this.buttonHoldTimers[action]) {
          clearTimeout(this.buttonHoldTimers[action]);
          this.buttonHoldTimers[action] = null;
        }
      };

      btn.addEventListener('touchstart', pressStart, { passive: false });
      btn.addEventListener('touchend', pressEnd, { passive: true });
      btn.addEventListener('touchcancel', pressEnd, { passive: true });
      btn.addEventListener('mousedown', pressStart);
      btn.addEventListener('mouseup', pressEnd);
      btn.addEventListener('mouseleave', pressEnd);
    });
  }

  // Interactive HUD Layout Editor: Drag clusters to reposition & scale slider to resize
  _bindLayoutEditor() {
    const toggleBtn = document.getElementById('hud-customize-btn');
    const editorBar = document.getElementById('hud-editor-bar');
    const saveBtn = document.getElementById('hud-editor-save');
    const resetBtn = document.getElementById('hud-editor-reset');
    const scaleSlider = document.getElementById('hud-scale-slider');

    const movableBlocks = [
      document.getElementById('joystick-zone'),
      document.getElementById('right-action-cluster'),
      document.getElementById('powers-bar-cluster')
    ].filter(Boolean);

    toggleBtn?.addEventListener('click', () => {
      this.editMode = !this.editMode;
      editorBar?.classList.toggle('hidden', !this.editMode);
      document.getElementById('combat-hud')?.classList.toggle('hud-editing', this.editMode);
    });

    saveBtn?.addEventListener('click', () => {
      this.editMode = false;
      editorBar?.classList.add('hidden');
      document.getElementById('combat-hud')?.classList.remove('hud-editing');
      this._persistLayout();
      this.app.notifyBanner('CONTROLES SALVOS', 'Layout mobile personalizado salvo!');
    });

    resetBtn?.addEventListener('click', () => {
      movableBlocks.forEach((el) => {
        el.style.transform = '';
        el.dataset.dx = '0';
        el.dataset.dy = '0';
      });
      if (scaleSlider) scaleSlider.value = '1';
      document.documentElement.style.setProperty('--hud-btn-scale', '1');
      this.app.progression.state.hudLayout = null;
      this.app.progression.save();
    });

    scaleSlider?.addEventListener('input', (e) => {
      document.documentElement.style.setProperty('--hud-btn-scale', e.target.value);
    });

    // Pointer dragging when in editMode
    movableBlocks.forEach((block) => {
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let baseDx = 0;
      let baseDy = 0;

      block.addEventListener('pointerdown', (e) => {
        if (!this.editMode) return;
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        baseDx = Number(block.dataset.dx || 0);
        baseDy = Number(block.dataset.dy || 0);
        block.setPointerCapture(e.pointerId);
      });

      block.addEventListener('pointermove', (e) => {
        if (!this.editMode || !dragging) return;
        const nx = baseDx + (e.clientX - startX);
        const ny = baseDy + (e.clientY - startY);
        block.dataset.dx = String(nx);
        block.dataset.dy = String(ny);
        block.style.transform = `translate(${nx}px, ${ny}px)`;
      });

      block.addEventListener('pointerup', () => {
        dragging = false;
      });
    });
  }

  _persistLayout() {
    const scale = document.getElementById('hud-scale-slider')?.value || '1';
    const blocks = {};
    ['joystick-zone', 'right-action-cluster', 'powers-bar-cluster'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        blocks[id] = { dx: Number(el.dataset.dx || 0), dy: Number(el.dataset.dy || 0) };
      }
    });
    this.app.progression.state.hudLayout = { scale, blocks };
    this.app.progression.save();
  }

  restoreSavedLayout() {
    const layout = this.app.progression.state.hudLayout;
    if (!layout) return;
    if (layout.scale) {
      document.documentElement.style.setProperty('--hud-btn-scale', layout.scale);
      const s = document.getElementById('hud-scale-slider');
      if (s) s.value = layout.scale;
    }
    if (layout.blocks) {
      for (const [id, offset] of Object.entries(layout.blocks)) {
        const el = document.getElementById(id);
        if (el && (offset.dx || offset.dy)) {
          el.dataset.dx = String(offset.dx);
          el.dataset.dy = String(offset.dy);
          el.style.transform = `translate(${offset.dx}px, ${offset.dy}px)`;
        }
      }
    }
  }

  // Updates circular SVG cooldowns, energy costs & availability states on all skill buttons every frame
  syncSkillButtons(player) {
    if (!player) return;
    const circumference = 113.1; // 2 * PI * 18

    for (let i = 0; i < 9; i++) {
      const btn = document.getElementById(i === 8 ? 'btn-ultimate' : `btn-power-${i + 1}`);
      if (!btn) continue;
      const skill = player.skills[i];
      if (!skill) continue;

      const cd = player.cooldowns[i] || 0;
      const maxCd = Math.max(0.1, skill.cooldown || 4);
      const ratio = Math.min(1, cd / maxCd);

      const circle = btn.querySelector('.cd-ring-fg');
      if (circle) {
        circle.style.strokeDashoffset = String(circumference * (1 - ratio));
      }

      const cdText = btn.querySelector('.cd-number');
      if (cdText) {
        cdText.textContent = cd > 0.08 ? cd.toFixed(1) : '';
      }

      const hasEnergy =
        this.app.combat.devFlags.infiniteEnergy || player.energy >= (skill.energyCost || 10);
      btn.classList.toggle('on-cooldown', cd > 0.08);
      btn.classList.toggle('low-energy', !hasEnergy && cd <= 0.08);
    }

    // Sync Punch & Kick Cooldown Rings!
    const syncMeleeBtn = (btnId, cd, maxCd) => {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      const ratio = Math.min(1, (cd || 0) / Math.max(0.1, maxCd || 0.5));
      const circle = btn.querySelector('.cd-ring-fg');
      if (circle) circle.style.strokeDashoffset = String(circumference * (1 - ratio));
      const cdText = btn.querySelector('.cd-number');
      if (cdText) cdText.textContent = cd > 0.06 ? cd.toFixed(1) : '';
      btn.classList.toggle('on-cooldown', cd > 0.06);
    };

    syncMeleeBtn('btn-punch', player.punchCooldown, player.punchMaxCooldown);
    syncMeleeBtn('btn-kick', player.kickCooldown, player.kickMaxCooldown);
  }
}
