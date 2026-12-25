// THE MULTIVERSE FIGHTS - V3 Dual Camera System (Zero-Drift 3rd Person, 1st Person, Cinematic Spawn & FreeCam)
// V3 Fix: Strictly locks vertical pitch & decouples horizontal orbit distance from vertical height smoothing
// so moving forward/backward or standing close to the character NEVER tilts, lowers, or raises the camera unprompted.
import * as THREE from '../../vendor/three.module.js';

export class CameraSystem {
  constructor(camera, domElement) {
    this.camera = camera;
    this.domElement = domElement;

    this.mode = 'third'; // 'third' | 'first' | 'cinematic' | 'free'
    this.yaw = 0;
    this.pitch = 0.24; // Strictly user-controlled pitch angle
    this.distance = 10.0;
    this.minDistance = 2.8;
    this.maxDistance = 32.0;
    this.fov = 68;
    this.lookSensitivity = 1.0;

    this.smoothedPivot = new THREE.Vector3(0, 1.45, 0);
    this._pivotInitialized = false;
    this.shakeTime = 0;
    this.shakeIntensity = 0;

    this.lockedTarget = null;

    // First-person rigged hands overlay attached to camera
    this.fpRig = this._createFirstPersonHands();
    this.camera.add(this.fpRig.group);

    // Free cam state (Dev Menu #31)
    this.freePos = new THREE.Vector3(0, 10, 18);
    this.freeSpeed = 22;

    // Cinematic spawn state
    this.cinematic = {
      active: false,
      timer: 0,
      duration: 3.4,
      portalMesh: null,
      onFinish: null
    };

    this._bindLookControls();
  }

  _createFirstPersonHands() {
    const group = new THREE.Group();
    group.visible = false;

    const gloveMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.65,
      roughness: 0.3,
      emissive: 0x0284c7,
      emissiveIntensity: 0.28
    });
    const armGeo = new THREE.CapsuleGeometry(0.068, 0.3, 8, 12);
    const fistGeo = new THREE.SphereGeometry(0.088, 14, 12);

    const leftArm = new THREE.Group();
    const lM = new THREE.Mesh(armGeo, gloveMat);
    lM.rotation.x = Math.PI / 2.3;
    const lF = new THREE.Mesh(fistGeo, gloveMat);
    lF.position.set(0, 0.04, -0.19);
    leftArm.add(lM, lF);
    leftArm.position.set(-0.34, -0.28, -0.52);

    const rightArm = new THREE.Group();
    const rM = new THREE.Mesh(armGeo, gloveMat);
    rM.rotation.x = Math.PI / 2.3;
    const rF = new THREE.Mesh(fistGeo, gloveMat);
    rF.position.set(0, 0.04, -0.19);
    rightArm.add(rM, rF);
    rightArm.position.set(0.34, -0.28, -0.52);

    group.add(leftArm, rightArm);
    return { group, leftArm, rightArm, gloveMat, punchAnim: 0 };
  }

  setFirstPersonColors(primaryHex, accentHex) {
    this.fpRig.gloveMat.color.setHex(primaryHex ?? 0x2563eb);
    this.fpRig.gloveMat.emissive.setHex(accentHex ?? 0x38bdf8);
  }

  triggerFirstPersonAction() {
    this.fpRig.punchAnim = 1.0;
  }

  _bindLookControls() {
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lookTouchId = null;

    // Only start mouse camera drag when clicking directly on the 3D canvas (never on buttons/joystick)
    this.domElement.addEventListener('mousedown', (e) => {
      if (e.target !== this.domElement) return;
      if (e.button === 0 || e.button === 2) {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    });

    window.addEventListener('mousemove', (e) => {
      const sens = this.lookSensitivity || 1.0;
      if (document.pointerLockElement === this.domElement) {
        this.rotate(-e.movementX * 0.0034 * sens, e.movementY * 0.0028 * sens);
      } else if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        this.rotate(-dx * 0.0055 * sens, dy * 0.0044 * sens);
      }
    });

    window.addEventListener('mouseup', () => {
      dragging = false;
    });

    this.domElement.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        this.adjustZoom(e.deltaY * 0.009);
      },
      { passive: false }
    );

    // Multi-touch right-side camera swipe + pinch zoom (strictly ignores joystick & buttons)
    let pinchStartDist = 0;
    this.domElement.addEventListener(
      'touchstart',
      (e) => {
        if (e.target !== this.domElement) return;
        if (e.touches.length === 2) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          pinchStartDist = Math.hypot(dx, dy);
        }
        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          // Only claim look touch if outside bottom-left joystick area
          const inJoystickCorner = t.clientX < 210 && t.clientY > window.innerHeight - 220;
          if (lookTouchId === null && !inJoystickCorner) {
            lookTouchId = t.identifier;
            lastX = t.clientX;
            lastY = t.clientY;
          }
        }
      },
      { passive: true }
    );

    this.domElement.addEventListener(
      'touchmove',
      (e) => {
        const sens = this.lookSensitivity || 1.0;
        if (e.touches.length === 2 && pinchStartDist > 0) {
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          const dist = Math.hypot(dx, dy);
          const delta = (pinchStartDist - dist) * 0.03;
          pinchStartDist = dist;
          this.adjustZoom(delta);
          return;
        }
        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          if (t.identifier === lookTouchId) {
            const dx = t.clientX - lastX;
            const dy = t.clientY - lastY;
            lastX = t.clientX;
            lastY = t.clientY;
            this.rotate(-dx * 0.0068 * sens, dy * 0.005 * sens);
          }
        }
      },
      { passive: true }
    );

    const endTouch = (e) => {
      if (e.touches.length < 2) pinchStartDist = 0;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === lookTouchId) {
          lookTouchId = null;
        }
      }
    };
    this.domElement.addEventListener('touchend', endTouch, { passive: true });
    this.domElement.addEventListener('touchcancel', endTouch, { passive: true });
  }

  rotate(deltaYaw, deltaPitch) {
    this.yaw += deltaYaw;
    const minP = this.mode === 'first' ? -1.2 : -0.22;
    const maxP = this.mode === 'first' ? 1.2 : 1.18;
    this.pitch = Math.max(minP, Math.min(maxP, this.pitch + deltaPitch));
  }

  adjustZoom(delta) {
    this.setDistance(this.distance + delta);
  }

  setDistance(dist) {
    this.distance = Math.max(this.minDistance, Math.min(this.maxDistance, Number(dist) || 10.0));
    if (this.onCameraConfigChange) this.onCameraConfigChange();
  }

  setFov(fovDeg) {
    this.fov = Math.max(45, Math.min(115, Number(fovDeg) || 68));
    this.camera.fov = this.fov;
    this.camera.updateProjectionMatrix();
  }

  setSensitivity(sens) {
    this.lookSensitivity = Math.max(0.3, Math.min(3.0, Number(sens) || 1.0));
  }

  toggleMode(player) {
    if (this.mode === 'cinematic') return this.mode;
    if (this.mode === 'free') {
      this.mode = 'third';
    } else {
      this.mode = this.mode === 'third' ? 'first' : 'third';
    }
    this._syncPlayerVisibility(player);
    return this.mode;
  }

  setFreeCam(enabled, player) {
    if (enabled) {
      this.mode = 'free';
      this.freePos.copy(this.camera.position);
    } else {
      this.mode = 'third';
    }
    this._syncPlayerVisibility(player);
  }

  _syncPlayerVisibility(player) {
    const isFP = this.mode === 'first';
    this.fpRig.group.visible = isFP;
    if (player && player.rig) {
      player.rig.root.visible = !isFP;
    }
  }

  shake(intensity = 0.35, duration = 0.22) {
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    this.shakeTime = Math.max(this.shakeTime, duration);
  }

  getAimDirection() {
    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    return dir.normalize();
  }

  getFlatForward() {
    return new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)).normalize();
  }

  getFlatRight() {
    return new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw)).normalize();
  }

  // 8-Step Cinematic Dimensional Portal Spawn
  startCinematicSpawn(scene, player, particles, audio, onFinish) {
    this.cinematic.active = true;
    this.cinematic.timer = 0;
    this.cinematic.duration = 3.2;
    this.cinematic.landed = false;
    this.cinematic.onFinish = onFinish;
    this.prevMode = this.mode === 'first' ? 'first' : 'third';
    this.mode = 'cinematic';
    this._pivotInitialized = false;
    this._syncPlayerVisibility(player);
    if (player.rig) player.rig.root.visible = true;

    const portalGroup = new THREE.Group();
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.4, 0.26, 14, 42),
      new THREE.MeshBasicMaterial({ color: player.data.visual.accentColor ?? 0x38bdf8 })
    );
    outerRing.rotation.x = Math.PI / 2;
    const vortex = new THREE.Mesh(
      new THREE.CircleGeometry(3.3, 36),
      new THREE.MeshBasicMaterial({
        color: player.data.visual.primaryColor ?? 0x1d4ed8,
        transparent: true,
        opacity: 0.76,
        side: THREE.DoubleSide
      })
    );
    vortex.rotation.x = Math.PI / 2;
    portalGroup.add(outerRing, vortex);
    portalGroup.position.set(0, 22, 0);
    portalGroup.scale.setScalar(0.05);
    scene.add(portalGroup);
    this.cinematic.portalMesh = portalGroup;

    player.position.set(0, 22, 0);
    player.velocity.set(0, 0, 0);
    player.rig.root.position.copy(player.position);
  }

  update(dt, time, player, scene, particles, audio, moveInput) {
    if (this.cinematic.active && player) {
      this.cinematic.timer += dt;
      const t = this.cinematic.timer;
      const portal = this.cinematic.portalMesh;

      if (t < 0.8) {
        const angle = t * 1.4;
        this.camera.position.set(Math.sin(angle) * 25, 13, Math.cos(angle) * 25);
        this.camera.lookAt(0, 10, 0);
        if (portal) {
          portal.scale.setScalar(Math.min(1.15, (t / 0.8) * 1.15));
          portal.rotation.y += dt * 4.5;
        }
        player.position.set(0, 22, 0);
      } else if (t < 2.25) {
        const fallT = (t - 0.8) / 1.45;
        const eased = fallT * fallT;
        player.position.y = 22 * (1 - eased);
        player.state = player.data.canFly && player.data.specialEntry === 'hover' ? 'fly' : 'fall';
        if (portal) portal.rotation.y += dt * 6;

        this.camera.position.set(
          Math.sin(fallT * 2.2) * 8.5,
          player.position.y + 3.5,
          Math.cos(fallT * 2.2) * 9.5
        );
        this.camera.lookAt(0, player.position.y + 1.1, 0);
      } else if (t < this.cinematic.duration) {
        player.position.y = 0;
        player.state = 'transform';
        if (!this.cinematic.landed) {
          this.cinematic.landed = true;
          this.shake(0.65, 0.45);
          if (particles) {
            particles.shockwave(new THREE.Vector3(0, 0.12, 0), player.data.visual.accentColor ?? 0x38bdf8, 13, 0.65);
            particles.shockwave(new THREE.Vector3(0, 0.18, 0), player.data.visual.secondaryColor ?? 0xf59e0b, 8.5, 0.5);
            particles.burst(new THREE.Vector3(0, 0.6, 0), player.data.visual.accentColor ?? 0x38bdf8, 30, 14, 1.35);
          }
          if (audio) audio.playExplosion(0.95);
        }
        if (portal) portal.scale.multiplyScalar(0.88);
        const zoomT = (t - 2.25) / (this.cinematic.duration - 2.25);
        this.camera.position.set(0, 2.2 + zoomT * 1.4, 5.2 + zoomT * 3.0);
        this.camera.lookAt(0, 1.35, 0);
      } else {
        if (portal) {
          scene.remove(portal);
          this.cinematic.portalMesh = null;
        }
        this.cinematic.active = false;
        this.mode = this.prevMode || 'third';
        player.state = 'idle';
        this._syncPlayerVisibility(player);
        if (this.cinematic.onFinish) this.cinematic.onFinish();
      }

      player.rig.root.position.copy(player.position);
      this._applyShake(dt);
      return;
    }

    // Dev Menu Free Camera (#31)
    if (this.mode === 'free') {
      const fwd = this.getAimDirection();
      const right = this.getFlatRight();
      if (moveInput) {
        this.freePos.addScaledVector(fwd, -moveInput.y * this.freeSpeed * dt);
        this.freePos.addScaledVector(right, moveInput.x * this.freeSpeed * dt);
      }
      this.camera.position.copy(this.freePos);
      const lookTarget = this.freePos.clone().add(
        new THREE.Vector3(
          -Math.sin(this.yaw) * Math.cos(this.pitch),
          -Math.sin(this.pitch),
          -Math.cos(this.yaw) * Math.cos(this.pitch)
        )
      );
      this.camera.lookAt(lookTarget);
      return;
    }

    if (!player) return;

    if (this.mode === 'first') {
      const eyePos = new THREE.Vector3(
        player.position.x,
        player.position.y + 1.66 * (player.scaleMultiplier || 1),
        player.position.z
      );
      this.camera.position.copy(eyePos);
      const dir = new THREE.Vector3(
        -Math.sin(this.yaw) * Math.cos(this.pitch),
        -Math.sin(this.pitch),
        -Math.cos(this.yaw) * Math.cos(this.pitch)
      );
      this.camera.lookAt(eyePos.clone().add(dir));
      player.rotationY = this.yaw + Math.PI;

      const bob = Math.sin(time * 7) * (player.isMoving ? 0.02 : 0.005);
      if (this.fpRig.punchAnim > 0) {
        this.fpRig.punchAnim = Math.max(0, this.fpRig.punchAnim - dt * 5.5);
      }
      const thrust = Math.sin(this.fpRig.punchAnim * Math.PI) * 0.28;
      this.fpRig.rightArm.position.set(0.34, -0.28 + bob, -0.52 - thrust);
      this.fpRig.leftArm.position.set(-0.34, -0.28 - bob, -0.52 - thrust * 0.4);
    } else {
      // ZERO-DRIFT 3RD PERSON CAMERA:
      // Previously, lerping cameraPos and lookTarget at different speeds caused the viewing angle (pitch)
      // to dip down or rise up whenever the player walked towards or away from the camera, especially at close distances!
      // Fix: Smooth ONLY the character's logical pivot (ignoring skeletal hip bobbing), then compute camera position
      // at the EXACT spherical offset (yaw, pitch, distance) from that single smoothed pivot every frame!
      const charScale = player.scaleMultiplier || 1;
      const targetPivot = new THREE.Vector3(
        player.position.x,
        player.position.y + 1.45 * charScale,
        player.position.z
      );

      if (!this._pivotInitialized) {
        this.smoothedPivot.copy(targetPivot);
        this._pivotInitialized = true;
      } else {
        // Horizontal tracking is crisp; vertical Y only follows real jumps/flight, never bobbing
        const xzAlpha = Math.min(1, dt * 22);
        const yAlpha = player.isGrounded ? Math.min(1, dt * 16) : Math.min(1, dt * 14);
        this.smoothedPivot.x += (targetPivot.x - this.smoothedPivot.x) * xzAlpha;
        this.smoothedPivot.z += (targetPivot.z - this.smoothedPivot.z) * xzAlpha;
        this.smoothedPivot.y += (targetPivot.y - this.smoothedPivot.y) * yAlpha;
      }

      const effDist = this.distance * Math.max(0.85, charScale * 0.92);
      const horizDist = effDist * Math.cos(this.pitch);
      const vertOffset = effDist * Math.sin(this.pitch);

      // Compute exact spherical camera position from smoothedPivot -> guarantees constant pitch angle while moving!
      const camX = this.smoothedPivot.x + Math.sin(this.yaw) * horizDist;
      const camZ = this.smoothedPivot.z + Math.cos(this.yaw) * horizDist;
      const camY = Math.max(0.45, this.smoothedPivot.y + vertOffset);

      this.camera.position.set(camX, camY, camZ);
      this.camera.lookAt(this.smoothedPivot);
    }

    this._applyShake(dt);
  }

  _applyShake(dt) {
    if (this.shakeTime > 0) {
      this.shakeTime -= dt;
      const s = this.shakeIntensity * Math.max(0, this.shakeTime * 3);
      this.camera.position.x += (Math.random() - 0.5) * s;
      this.camera.position.y += (Math.random() - 0.5) * s;
      this.camera.position.z += (Math.random() - 0.5) * s;
      if (this.shakeTime <= 0) this.shakeIntensity = 0;
    }
  }
}
