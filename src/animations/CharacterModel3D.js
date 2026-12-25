// THE MULTIVERSE FIGHTS - V3 Organic Sculpted 3D Character Rig, Curved Hair, Martial Arts Choreography & Physical Form Morphs
// V3 Complete Visual Overhaul:
// 1. Curved organic hair strands (TubeGeometry bezier locks - NO boxy/cone triangles!)
// 2. Sculpted facial anatomy: nose bridge, brow ridge, ears, eyes with pupils/irises, shinobi headbands, crowns & cowls
// 3. Layered clothing: jacket collars, waist sashes/belts, cloth tails, sculpted musculature & fingers
// 4. Physical 3D Transformation Morphs:
//    - Chakra / Kurama Tails (1 to 9 animated undulating tails!)
//    - Giant Translucent Susanoo Ribcage, Spectral Arms, Samurai Head & Ethereal Blade (Sasuke, Kakashi, Itachi, Madara)
//    - Truth-Seeking Orbs (Gudoudamas - 9 black floating spheres in a ring behind the back!)
//    - Heian 4-Arms Morph (Sukuna), Gear 5 Hagoromo Cloud Scarf (Luffy), SSJ3 Flowing Long Hair (Goku), Bio-Lightning Arcs
// 5. Real Martial Arts Combat Animations + 3D Weapon/Fist/Kick Swing Trail Arcs!
import * as THREE from '../../vendor/three.module.js';

// Build smooth curved hair lock geometry along a 3D QuadraticBezierCurve3 with tapered radius
function createCurvedHairStrandGeo(length = 0.42, curveBend = 0.16, baseRadius = 0.068) {
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, length * 0.55, curveBend * 0.45),
    new THREE.Vector3(0, length, curveBend)
  );
  const segs = 10;
  const radial = 8;
  const frames = curve.computeFrenetFrames(segs, false);
  const positions = [];
  const normals = [];
  const indices = [];

  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const pt = curve.getPointAt(u);
    // Smooth organic taper: swells slightly near root, tapers smoothly to a fine hair tip
    const r = baseRadius * Math.sin((1 - u * 0.94) * Math.PI * 0.52) * (1 + 0.18 * Math.sin(u * Math.PI));
    const N = frames.normals[i];
    const B = frames.binormals[i];

    for (let j = 0; j <= radial; j++) {
      const v = (j / radial) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);
      const nx = cos * N.x + sin * B.x;
      const ny = cos * N.y + sin * B.y;
      const nz = cos * N.z + sin * B.z;
      positions.push(pt.x + r * nx, pt.y + r * ny, pt.z + r * nz);
      normals.push(nx, ny, nz);
    }
  }

  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < radial; j++) {
      const a = (radial + 1) * i + j;
      const b = (radial + 1) * (i + 1) + j;
      const c = (radial + 1) * (i + 1) + (j + 1);
      const d = (radial + 1) * i + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setIndex(indices);
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.userData = { sharedGeo: true };
  return geo;
}

const SHARED_GEOS = {
  pelvis: new THREE.SphereGeometry(0.23, 18, 14),
  belt: new THREE.CylinderGeometry(0.252, 0.252, 0.085, 20),
  buckle: new THREE.OctahedronGeometry(0.072, 1),
  sashTail: new THREE.CapsuleGeometry(0.045, 0.34, 6, 10),
  abdomen: new THREE.CylinderGeometry(0.245, 0.215, 0.28, 18),
  chest: new THREE.SphereGeometry(0.305, 20, 16),
  pectoralL: new THREE.SphereGeometry(0.155, 14, 12),
  collar: new THREE.TorusGeometry(0.185, 0.048, 12, 24),
  neck: new THREE.CylinderGeometry(0.088, 0.105, 0.15, 14),
  head: new THREE.SphereGeometry(0.235, 26, 22),
  jaw: new THREE.SphereGeometry(0.175, 18, 14),
  nose: new THREE.ConeGeometry(0.028, 0.075, 8),
  ear: new THREE.SphereGeometry(0.045, 10, 8),
  brow: new THREE.CapsuleGeometry(0.018, 0.068, 4, 8),
  eyeWhite: new THREE.SphereGeometry(0.042, 12, 10),
  eyeIris: new THREE.SphereGeometry(0.024, 10, 8),
  visor: new THREE.BoxGeometry(0.28, 0.065, 0.12),
  headband: new THREE.CylinderGeometry(0.244, 0.244, 0.068, 24, 1, true),
  headbandPlate: new THREE.BoxGeometry(0.15, 0.058, 0.025),
  hairScalp: new THREE.SphereGeometry(0.246, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.62),
  hairLockShort: createCurvedHairStrandGeo(0.28, 0.11, 0.064),
  hairLockMed: createCurvedHairStrandGeo(0.44, 0.18, 0.074),
  hairLockLong: createCurvedHairStrandGeo(0.62, 0.24, 0.082),
  hairFlowBack: createCurvedHairStrandGeo(0.85, -0.22, 0.11),
  pauldron: new THREE.SphereGeometry(0.168, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.6),
  deltoid: new THREE.SphereGeometry(0.125, 14, 12),
  limbUpper: new THREE.CapsuleGeometry(0.096, 0.29, 10, 16),
  limbLower: new THREE.CapsuleGeometry(0.084, 0.29, 10, 16),
  gauntlet: new THREE.CylinderGeometry(0.106, 0.092, 0.23, 16),
  palm: new THREE.SphereGeometry(0.084, 14, 12),
  fingers: new THREE.CapsuleGeometry(0.036, 0.065, 6, 10),
  thigh: new THREE.CapsuleGeometry(0.12, 0.32, 10, 16),
  shin: new THREE.CapsuleGeometry(0.096, 0.32, 10, 16),
  kneePad: new THREE.SphereGeometry(0.088, 12, 10),
  boot: new THREE.CapsuleGeometry(0.092, 0.16, 8, 14),
  bootCuff: new THREE.CylinderGeometry(0.116, 0.104, 0.18, 14),
  hornCurved: createCurvedHairStrandGeo(0.36, -0.14, 0.056),
  halo: new THREE.TorusGeometry(0.36, 0.025, 12, 36),
  hagoromoScarf: new THREE.TorusGeometry(0.46, 0.065, 12, 32, Math.PI * 1.35),
  gudoudama: new THREE.SphereGeometry(0.115, 16, 14),
  tailStrand: createCurvedHairStrandGeo(1.35, -0.48, 0.145),
  susanooRib: new THREE.TorusGeometry(0.88, 0.075, 10, 24, Math.PI * 1.3),
  susanooHead: new THREE.SphereGeometry(0.55, 16, 14),
  susanooArm: new THREE.CapsuleGeometry(0.2, 0.95, 8, 14),
  swingArc: new THREE.TorusGeometry(0.95, 0.055, 8, 22, Math.PI * 0.85),
  auraInner: new THREE.SphereGeometry(0.88, 22, 18),
  groundRing: new THREE.RingGeometry(0.64, 0.92, 36),
  shieldDisc: new THREE.CylinderGeometry(0.46, 0.46, 0.06, 28),
  swordBlade: new THREE.BoxGeometry(0.042, 1.12, 0.1),
  swordEdge: new THREE.ConeGeometry(0.058, 0.24, 4),
  swordGuard: new THREE.BoxGeometry(0.22, 0.055, 0.26),
  hammerHead: new THREE.BoxGeometry(0.3, 0.26, 0.48),
  staff: new THREE.CylinderGeometry(0.035, 0.035, 1.75, 14),
  arcReactor: new THREE.CylinderGeometry(0.09, 0.09, 0.045, 22),
  hood: new THREE.SphereGeometry(0.28, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.68),
  hitboxWire: new THREE.CylinderGeometry(0.55, 0.55, 1.9, 12, 1, true)
};
SHARED_GEOS.groundRing.rotateX(-Math.PI / 2);

Object.values(SHARED_GEOS).forEach((g) => {
  g.userData = { sharedGeo: true };
});

// Canonical Story / Anime Saga / Movie Skins Generator (replaces generic color swaps!)
export function getCharacterSkins(charData) {
  if (charData.customSkins && charData.customSkins.length >= 4) {
    return charData.customSkins;
  }
  const v = charData.visual || {};
  const u = charData.universe || '';

  // Universe-authentic canonical saga outfits when character doesn't specify bespoke customSkins
  if (u === 'Naruto') {
    return [
      { id: 'saga_classic', name: 'Traje Clássico Shinobi', primaryColor: v.primaryColor ?? 0xf97316, secondaryColor: v.secondaryColor ?? 0x1e3a8a, accentColor: v.accentColor ?? 0x38bdf8, capeColor: v.capeColor ?? 0xf8fafc, auraColor: v.auraColor ?? 0x38bdf8, metallic: false },
      { id: 'saga_shippuden', name: 'Saga Shippuden', primaryColor: v.primaryColor ?? 0xea580c, secondaryColor: 0x0f172a, accentColor: v.accentColor ?? 0xfacc15, capeColor: 0x991b1b, auraColor: 0xfacc15, metallic: false },
      { id: 'saga_war', name: '4ª Grande Guerra Ninja', primaryColor: 0x166534, secondaryColor: 0x1e293b, accentColor: 0xfacc15, capeColor: 0xf8fafc, auraColor: 0xfacc15, metallic: true },
      { id: 'saga_kage', name: 'Manto Sábio / Era Hokage', primaryColor: 0xf8fafc, secondaryColor: 0xdc2626, accentColor: 0xf97316, capeColor: 0xf8fafc, auraColor: 0xf97316, metallic: false }
    ];
  }
  if (u === 'Dragon Ball') {
    return [
      { id: 'db_z', name: 'Gi Clássico Saga Z', primaryColor: v.primaryColor ?? 0xf97316, secondaryColor: v.secondaryColor ?? 0x1d4ed8, accentColor: v.accentColor ?? 0x38bdf8, capeColor: v.capeColor ?? 0xf8fafc, auraColor: v.auraColor ?? 0xfacc15, metallic: false },
      { id: 'db_whis', name: 'Traje Saga Super / Whis', primaryColor: v.primaryColor ?? 0xf97316, secondaryColor: 0x334155, accentColor: 0x38bdf8, capeColor: 0x1e293b, auraColor: 0x38bdf8, metallic: false },
      { id: 'db_saiyan_armor', name: 'Armadura de Combate Saiyajin', primaryColor: 0x1d4ed8, secondaryColor: 0xf8fafc, accentColor: 0xfacc15, capeColor: 0x991b1b, auraColor: 0xfacc15, metallic: true },
      { id: 'db_gt_xeno', name: 'Traje Xeno / Saga GT', primaryColor: 0x991b1b, secondaryColor: 0x0f172a, accentColor: 0xfacc15, capeColor: 0x111827, auraColor: 0xef4444, metallic: false }
    ];
  }
  if (u === 'One Piece') {
    return [
      { id: 'op_eastblue', name: 'Saga Clássica East Blue', primaryColor: v.primaryColor ?? 0xdc2626, secondaryColor: v.secondaryColor ?? 0x1d4ed8, accentColor: v.accentColor ?? 0xfacc15, capeColor: v.capeColor ?? 0xf8fafc, auraColor: v.auraColor ?? 0xef4444, metallic: false },
      { id: 'op_onigashima', name: 'Manto de Batalha Onigashima (Wano)', primaryColor: 0x111827, secondaryColor: v.primaryColor ?? 0xdc2626, accentColor: 0xfacc15, capeColor: 0x090d16, auraColor: 0xf97316, metallic: false },
      { id: 'op_egghead', name: 'Traje Futuro Egghead', primaryColor: 0xf8fafc, secondaryColor: 0xe11d48, accentColor: 0x38bdf8, capeColor: 0xf8fafc, auraColor: 0x38bdf8, metallic: true },
      { id: 'op_film_red', name: 'Traje Filme Strong World / Red', primaryColor: 0x7f1d1d, secondaryColor: 0xfacc15, accentColor: 0xfef08a, capeColor: 0x991b1b, auraColor: 0xfacc15, metallic: false }
    ];
  }
  if (u === 'Marvel' || u === 'DC') {
    return [
      { id: 'comics_classic', name: 'Visual Clássico das HQs', primaryColor: v.primaryColor ?? 0x2563eb, secondaryColor: v.secondaryColor ?? 0xf59e0b, accentColor: v.accentColor ?? 0x38bdf8, capeColor: v.capeColor ?? 0xdc2626, auraColor: v.auraColor ?? 0x38bdf8, metallic: Boolean(v.metallic) },
      { id: 'cinema_live', name: 'Traje Tático dos Filmes (Cinema)', primaryColor: v.primaryColor ? (v.primaryColor & 0xfefefe) : 0x1e293b, secondaryColor: 0x475569, accentColor: v.accentColor ?? 0x38bdf8, capeColor: 0x7f1d1d, auraColor: v.accentColor ?? 0x38bdf8, metallic: true },
      { id: 'white_future', name: 'Traje Branco Fundação Futuro / Guerras Secretas', primaryColor: 0xf8fafc, secondaryColor: 0x0f172a, accentColor: 0x38bdf8, capeColor: 0xf8fafc, auraColor: 0xfacc15, metallic: true },
      { id: 'dark_multiverse', name: 'Era Sombria / Simbionte / Injustice', primaryColor: 0x0f172a, secondaryColor: 0xb91c1c, accentColor: 0xef4444, capeColor: 0x111827, auraColor: 0xef4444, metallic: true }
    ];
  }

  return [
    { id: 'anime_arc1', name: 'Traje Arco Inicial do Anime', primaryColor: v.primaryColor ?? 0x2563eb, secondaryColor: v.secondaryColor ?? 0xf59e0b, accentColor: v.accentColor ?? 0x38bdf8, capeColor: v.capeColor ?? 0x0f172a, auraColor: v.auraColor ?? 0x38bdf8, metallic: Boolean(v.metallic) },
    { id: 'anime_final_war', name: 'Traje Guerra Final do Mangá', primaryColor: 0x0f172a, secondaryColor: v.primaryColor ?? 0xdc2626, accentColor: v.accentColor ?? 0xf97316, capeColor: 0x111827, auraColor: v.accentColor ?? 0xf97316, metallic: false },
    { id: 'anime_white', name: 'Manto Branco Cerimonial / Filme', primaryColor: 0xf8fafc, secondaryColor: 0x1e293b, accentColor: 0xfacc15, capeColor: 0xf8fafc, auraColor: 0xfacc15, metallic: false },
    { id: 'anime_awakened', name: 'Visual Desperto / Sobrecarga', primaryColor: 0x7f1d1d, secondaryColor: 0xfacc15, accentColor: 0x38bdf8, capeColor: 0x450a0a, auraColor: 0x38bdf8, metallic: true }
  ];
}

export function applySkinToRig(rig, baseVisual, skin) {
  if (!rig || !skin) return;
  const { primaryMat, secondaryMat, accentMat, capeMat } = rig.materials;
  primaryMat.color.setHex(skin.primaryColor ?? baseVisual.primaryColor ?? 0x2563eb);
  secondaryMat.color.setHex(skin.secondaryColor ?? baseVisual.secondaryColor ?? 0xf59e0b);
  accentMat.color.setHex(skin.accentColor ?? baseVisual.accentColor ?? 0x38bdf8);
  accentMat.emissive.setHex(skin.accentColor ?? baseVisual.accentColor ?? 0x38bdf8);
  if (capeMat && skin.capeColor !== undefined) {
    capeMat.color.setHex(skin.capeColor);
  }
  if (skin.metallic !== undefined) {
    primaryMat.metalness = skin.metallic ? 0.8 : 0.18;
    primaryMat.roughness = skin.metallic ? 0.24 : 0.52;
    secondaryMat.metalness = skin.metallic ? 0.75 : 0.22;
    secondaryMat.roughness = skin.metallic ? 0.26 : 0.48;
  }
  if (rig.auraMat) {
    rig.auraMat.color.setHex(skin.auraColor ?? skin.accentColor ?? 0x38bdf8);
  }
  if (rig.groundAuraMat) {
    rig.groundAuraMat.color.setHex(skin.auraColor ?? skin.accentColor ?? 0x38bdf8);
  }
}

// Physical 3D Transformation Morph Controller: dynamically shows/hides Tails (1..9), Susanoo Avatar,
// Truth-Seeking Orbs (Gudoudamas), Heian Extra Arms, Hagoromo Cloud Scarf, Long SSJ3 Hair, or Giant Scale!
export function applyFormMorphToRig(rig, baseVisual, form = null, equippedSkin = null) {
  if (!rig) return;

  // Reset all morph attachments first
  rig.morphs.tailsGroup.visible = false;
  rig.morphs.gudoudamaGroup.visible = false;
  rig.morphs.susanooGroup.visible = false;
  rig.morphs.extraArmsGroup.visible = false;
  rig.morphs.hagoromoMesh.visible = false;
  rig.morphs.ssj3HairMesh.visible = false;
  rig.materials.skinMat.emissive.setHex(0x000000);
  rig.materials.skinMat.emissiveIntensity = 0;

  if (!form) {
    rig.materials.hairMat.color.setHex(baseVisual.hairColor ?? 0x111827);
    rig.materials.hairMat.emissive.setHex(0x000000);
    rig.materials.hairMat.emissiveIntensity = 0;
    if (equippedSkin) {
      applySkinToRig(rig, baseVisual, equippedSkin);
    } else {
      rig.materials.primaryMat.color.setHex(baseVisual.primaryColor ?? 0x2563eb);
      rig.materials.secondaryMat.color.setHex(baseVisual.secondaryColor ?? 0xf59e0b);
      rig.auraMat.color.setHex(baseVisual.auraColor ?? baseVisual.accentColor ?? 0x38bdf8);
    }
    return;
  }

  const auraHex = form.auraColor ?? baseVisual.accentColor ?? 0xfacc15;
  rig.auraMat.color.setHex(auraHex);
  rig.groundAuraMat.color.setHex(auraHex);

  if (form.hairColor !== undefined) {
    rig.materials.hairMat.color.setHex(form.hairColor);
    rig.materials.hairMat.emissive.setHex(form.hairColor);
    rig.materials.hairMat.emissiveIntensity = 0.38;
  }
  if (form.primaryColor !== undefined) {
    rig.materials.primaryMat.color.setHex(form.primaryColor);
  }
  if (form.secondaryColor !== undefined) {
    rig.materials.secondaryMat.color.setHex(form.secondaryColor);
  }
  if (form.skinGlow !== undefined) {
    rig.materials.skinMat.emissive.setHex(form.skinGlow);
    rig.materials.skinMat.emissiveIntensity = 0.45;
  }

  // 1. Chakra / Kurama Tails (1 to 9 active tails!)
  if (form.tails && form.tails > 0) {
    rig.morphs.tailsGroup.visible = true;
    rig.morphs.tailMat.color.setHex(form.tailColor ?? auraHex);
    const count = Math.min(9, form.tails);
    rig.morphs.tailsList.forEach((tMesh, idx) => {
      tMesh.visible = idx < count;
      const spread = count === 1 ? 0 : ((idx / (count - 1)) - 0.5) * 1.9;
      tMesh.rotation.z = -spread;
      tMesh.rotation.x = -0.35 - Math.abs(spread) * 0.18;
    });
  }

  // 2. Gudoudamas (Truth-Seeking Orbs floating behind the back: Madara 6 Paths, Naruto 6 Paths, Obito, Hagoromo)
  if (form.gudoudama) {
    rig.morphs.gudoudamaGroup.visible = true;
  }

  // 3. Giant Susanoo Avatar (Kakashi, Sasuke, Itachi, Madara)
  if (form.susanoo) {
    rig.morphs.susanooGroup.visible = true;
    rig.morphs.susanooMat.color.setHex(form.susanooColor ?? auraHex);
  }

  // 4. Heian 4-Arms Morph (Sukuna, Four-Arm Demon/Fusion forms)
  if (form.extraArms) {
    rig.morphs.extraArmsGroup.visible = true;
  }

  // 5. Divine Cloud Scarf (Luffy Gear 5 / Gear 4 / Celestial Awakening)
  if (form.hagoromo) {
    rig.morphs.hagoromoMesh.visible = true;
    rig.morphs.hagoromoMat.color.setHex(form.hagoromoColor ?? 0xf8fafc);
  }

  // 6. Super Saiyan 3 / Long Awakened Hair
  if (form.longHairMorph) {
    rig.morphs.ssj3HairMesh.visible = true;
  }
}

export function buildCharacterRig(visual = {}, castShadow = true, skinOverride = null) {
  const root = new THREE.Group();
  const scale = visual.scale || 1.0;
  const bulk = visual.bulk || 1.0;

  const pCol = skinOverride?.primaryColor ?? visual.primaryColor ?? 0x2563eb;
  const sCol = skinOverride?.secondaryColor ?? visual.secondaryColor ?? 0xf59e0b;
  const aCol = skinOverride?.accentColor ?? visual.accentColor ?? 0x38bdf8;
  const isMetal = skinOverride?.metallic !== undefined ? skinOverride.metallic : Boolean(visual.metallic);

  const primaryMat = new THREE.MeshStandardMaterial({
    color: pCol,
    roughness: isMetal ? 0.24 : 0.5,
    metalness: isMetal ? 0.82 : 0.16
  });
  const secondaryMat = new THREE.MeshStandardMaterial({
    color: sCol,
    roughness: isMetal ? 0.26 : 0.48,
    metalness: isMetal ? 0.76 : 0.2
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: visual.skinColor ?? 0xf2c288,
    roughness: 0.52,
    metalness: 0.04
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: aCol,
    emissive: visual.emissiveColor ?? aCol,
    emissiveIntensity: visual.emissiveIntensity ?? 0.9,
    roughness: 0.18,
    metalness: 0.45
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: visual.hairColor ?? 0x111827,
    roughness: 0.36,
    metalness: 0.18,
    emissive: visual.hairEmissive ?? 0x000000,
    emissiveIntensity: visual.hairEmissive ? 0.55 : 0
  });
  const capeMat = new THREE.MeshStandardMaterial({
    color: skinOverride?.capeColor ?? visual.capeColor ?? sCol,
    roughness: 0.6,
    metalness: 0.1,
    side: THREE.DoubleSide
  });

  // Hip pivot
  const hips = new THREE.Group();
  hips.position.y = 0.98;
  root.add(hips);

  const pelvisMesh = new THREE.Mesh(SHARED_GEOS.pelvis, secondaryMat);
  pelvisMesh.scale.set(bulk * 1.05, 0.72, bulk * 0.86);
  pelvisMesh.castShadow = castShadow;
  hips.add(pelvisMesh);

  const beltMesh = new THREE.Mesh(SHARED_GEOS.belt, secondaryMat);
  beltMesh.position.y = 0.11;
  beltMesh.scale.set(bulk, 1, bulk * 0.85);
  hips.add(beltMesh);

  const buckleMesh = new THREE.Mesh(SHARED_GEOS.buckle, accentMat);
  buckleMesh.position.set(0, 0.11, 0.22 * bulk);
  buckleMesh.scale.set(1.1, 0.85, 0.5);
  hips.add(buckleMesh);

  // Martial arts sash tails hanging from belt
  if (!isMetal) {
    const sash = new THREE.Mesh(SHARED_GEOS.sashTail, secondaryMat);
    sash.position.set(0.14 * bulk, -0.08, 0.17 * bulk);
    sash.rotation.z = 0.18;
    hips.add(sash);
  }

  // Spine, Abdomen & Organic Muscular Chest
  const spine = new THREE.Group();
  spine.position.y = 0.14;
  hips.add(spine);

  const absMesh = new THREE.Mesh(SHARED_GEOS.abdomen, primaryMat);
  absMesh.position.y = 0.14;
  absMesh.scale.set(bulk, 1, bulk * 0.82);
  absMesh.castShadow = castShadow;
  spine.add(absMesh);

  const chestMesh = new THREE.Mesh(SHARED_GEOS.chest, primaryMat);
  chestMesh.position.y = 0.43;
  chestMesh.scale.set(bulk * 1.06, 0.88, bulk * 0.82);
  chestMesh.castShadow = castShadow;
  spine.add(chestMesh);

  // Sculpted Pectorals (organic rounded anatomy instead of boxy blocks)
  const pecMat = visual.armorChest || isMetal ? secondaryMat : primaryMat;
  const pecL = new THREE.Mesh(SHARED_GEOS.pectoralL, pecMat);
  pecL.position.set(-0.115 * bulk, 0.46, 0.1 * bulk);
  pecL.scale.set(bulk * 1.05, 0.82, 0.72);
  const pecR = new THREE.Mesh(SHARED_GEOS.pectoralL, pecMat);
  pecR.position.set(0.115 * bulk, 0.46, 0.1 * bulk);
  pecR.scale.set(bulk * 1.05, 0.82, 0.72);
  spine.add(pecL, pecR);

  const collar = new THREE.Mesh(SHARED_GEOS.collar, secondaryMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.61, 0);
  collar.scale.set(bulk, bulk * 0.88, 1);
  spine.add(collar);

  // Chest Emblem
  if (visual.emblem === 'reactor' || visual.emblem === 'core') {
    const emb = new THREE.Mesh(SHARED_GEOS.arcReactor, accentMat);
    emb.rotation.x = Math.PI / 2;
    emb.position.set(0, 0.46, 0.21 * bulk + 0.02);
    spine.add(emb);
  } else if (visual.emblem === 'diamond' || visual.emblem === 'crest') {
    const emb = new THREE.Mesh(new THREE.OctahedronGeometry(0.115, 0), accentMat);
    emb.scale.set(1.25, 0.9, 0.35);
    emb.position.set(0, 0.46, 0.2 * bulk + 0.02);
    spine.add(emb);
  }

  let haloMesh = null;
  if (visual.halo) {
    haloMesh = new THREE.Mesh(SHARED_GEOS.halo, accentMat);
    haloMesh.position.set(0, 0.68, -0.22 * bulk);
    spine.add(haloMesh);
  }

  // Flowing Sculpted Cape
  let capePivot = null;
  if (visual.cape || visual.hood) {
    capePivot = new THREE.Group();
    capePivot.position.set(0, 0.6, -0.18 * bulk);
    const capeTop = new THREE.Mesh(new THREE.BoxGeometry(0.74 * bulk, 1.26, 0.035), capeMat);
    capeTop.position.set(0, -0.6, -0.04);
    capeTop.castShadow = castShadow;
    capePivot.add(capeTop);
    spine.add(capePivot);
  }

  // Wings
  let wingsPivot = null;
  if (visual.wings) {
    wingsPivot = new THREE.Group();
    wingsPivot.position.set(0, 0.5, -0.18 * bulk);
    const makeWing = (dir) => {
      const wg = new THREE.Group();
      for (let f = 0; f < 3; f++) {
        const feather = new THREE.Mesh(
          SHARED_GEOS.hairLockLong,
          f === 0 ? secondaryMat : accentMat
        );
        feather.position.set(dir * (0.2 + f * 0.12), 0.18 - f * 0.1, -0.05);
        feather.rotation.z = -dir * (1.15 + f * 0.2);
        wg.add(feather);
      }
      return wg;
    };
    wingsPivot.add(makeWing(-1), makeWing(1));
    spine.add(wingsPivot);
  }

  // Neck & Detailed Sculpted Face (Nose, Ears, Brows, Iris/Pupil Eyes!)
  const headPivot = new THREE.Group();
  headPivot.position.y = 0.64;
  spine.add(headPivot);

  const neckMesh = new THREE.Mesh(SHARED_GEOS.neck, visual.helmet ? secondaryMat : skinMat);
  neckMesh.position.y = 0.05;
  headPivot.add(neckMesh);

  const headMat = visual.helmet ? primaryMat : skinMat;
  const headMesh = new THREE.Mesh(SHARED_GEOS.head, headMat);
  headMesh.position.y = 0.24;
  headMesh.scale.set(0.95, 1.04, 0.98);
  headMesh.castShadow = castShadow;
  headPivot.add(headMesh);

  const jawMesh = new THREE.Mesh(SHARED_GEOS.jaw, headMat);
  jawMesh.position.set(0, 0.17, 0.045);
  jawMesh.scale.set(0.88, 0.78, 0.92);
  headPivot.add(jawMesh);

  if (!visual.helmet) {
    // Nose bridge & ears for realistic stylized anime/comic faces
    const nose = new THREE.Mesh(SHARED_GEOS.nose, skinMat);
    nose.position.set(0, 0.22, 0.235);
    nose.rotation.x = Math.PI * 0.42;
    const earL = new THREE.Mesh(SHARED_GEOS.ear, skinMat);
    earL.position.set(-0.225, 0.23, 0);
    earL.scale.set(0.55, 1.15, 0.8);
    const earR = new THREE.Mesh(SHARED_GEOS.ear, skinMat);
    earR.position.set(0.225, 0.23, 0);
    earR.scale.set(0.55, 1.15, 0.8);
    headPivot.add(nose, earL, earR);

    // Expressive eyebrows
    const browL = new THREE.Mesh(SHARED_GEOS.brow, hairMat);
    browL.position.set(-0.085, 0.295, 0.215);
    browL.rotation.z = Math.PI / 2 - 0.16;
    const browR = new THREE.Mesh(SHARED_GEOS.brow, hairMat);
    browR.position.set(0.085, 0.295, 0.215);
    browR.rotation.z = Math.PI / 2 + 0.16;
    headPivot.add(browL, browR);
  }

  // Faceplate / Mask (Iron Man, Doctor Doom, Darkseid, etc.)
  if (visual.helmet && visual.faceplateColor !== undefined) {
    const faceMat = new THREE.MeshStandardMaterial({
      color: visual.faceplateColor,
      metalness: 0.9,
      roughness: 0.15
    });
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.21, 18, 14), faceMat);
    face.position.set(0, 0.22, 0.065);
    face.scale.set(0.88, 0.96, 0.95);
    headPivot.add(face);
  }

  // Hood / Cloak Cowl (Doctor Doom, Raven, Imu)
  if (visual.hood || visual.hairStyle === 'hood') {
    const hoodMesh = new THREE.Mesh(SHARED_GEOS.hood, capeMat);
    hoodMesh.position.set(0, 0.25, -0.02);
    hoodMesh.rotation.x = -0.22;
    headPivot.add(hoodMesh);
  }

  // Detailed Eyes (Sclera + Colored Iris/Glow)
  if (visual.visor) {
    const vis = new THREE.Mesh(SHARED_GEOS.visor, accentMat);
    vis.position.set(0, 0.25, 0.21);
    headPivot.add(vis);
  } else if (visual.glowEyes || visual.helmet) {
    const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.028, 0.04), accentMat);
    leftEye.position.set(-0.082, 0.25, 0.218);
    leftEye.rotation.z = -0.08;
    const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.028, 0.04), accentMat);
    rightEye.position.set(0.082, 0.25, 0.218);
    rightEye.rotation.z = 0.08;
    headPivot.add(leftEye, rightEye);
  } else {
    const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const irisMat = new THREE.MeshBasicMaterial({ color: visual.eyeColor ?? 0x0f172a });
    [-1, 1].forEach((s) => {
      const ew = new THREE.Mesh(SHARED_GEOS.eyeWhite, whiteMat);
      ew.position.set(s * 0.082, 0.25, 0.205);
      ew.scale.set(1.15, 0.78, 0.6);
      const ei = new THREE.Mesh(SHARED_GEOS.eyeIris, irisMat);
      ei.position.set(s * 0.082, 0.25, 0.226);
      ei.scale.set(1.0, 1.0, 0.5);
      headPivot.add(ew, ei);
    });
  }

  // ==========================================================================
  // CURVED ORGANIC SCULPTED HAIRSTYLES (Zero boxy/cone spikes!)
  // ==========================================================================
  const hairGroup = new THREE.Group();
  hairGroup.position.y = 0.26;
  headPivot.add(hairGroup);

  const hairStyle = visual.hairStyle || 'short';
  if (hairStyle === 'spiky' || hairStyle === 'saiyan') {
    const scalp = new THREE.Mesh(SHARED_GEOS.hairScalp, hairMat);
    scalp.rotation.x = -0.22;
    hairGroup.add(scalp);

    const lockGeo = hairStyle === 'saiyan' ? SHARED_GEOS.hairLockLong : SHARED_GEOS.hairLockMed;
    // Layered organic curved locks radiating around the crown + bangs over forehead
    const crownCount = hairStyle === 'saiyan' ? 13 : 10;
    for (let i = 0; i < crownCount; i++) {
      const yaw = (i / crownCount) * Math.PI * 2;
      const lock = new THREE.Mesh(lockGeo, hairMat);
      const ringTilt = i % 2 === 0 ? 0.52 : 0.92;
      lock.position.set(Math.sin(yaw) * 0.13, 0.06 + (i % 2) * 0.04, Math.cos(yaw) * 0.13);
      lock.rotation.y = yaw;
      lock.rotation.x = -ringTilt;
      lock.scale.setScalar(0.85 + (i % 3) * 0.12);
      hairGroup.add(lock);
    }
    // Forehead framing bangs
    [-0.35, 0, 0.35].forEach((ang, bi) => {
      const bang = new THREE.Mesh(SHARED_GEOS.hairLockShort, hairMat);
      bang.position.set(Math.sin(ang) * 0.15, 0.09, 0.18);
      bang.rotation.set(2.45, ang, 0);
      bang.scale.setScalar(bi === 1 ? 0.85 : 0.75);
      hairGroup.add(bang);
    });
  } else if (hairStyle === 'strawhat') {
    const strawMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.62 });
    const underHair = new THREE.Mesh(SHARED_GEOS.hairScalp, hairMat);
    underHair.position.y = -0.02;
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.49, 0.032, 28), strawMat);
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.252, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2),
      strawMat
    );
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(0.257, 0.257, 0.06, 22),
      new THREE.MeshStandardMaterial({ color: 0xdc2626 })
    );
    brim.position.y = 0.12;
    dome.position.y = 0.12;
    band.position.y = 0.15;
    hairGroup.add(underHair, brim, dome, band);
  } else if (hairStyle === 'horns' || hairStyle === 'cosmic_helmet') {
    const hL = new THREE.Mesh(SHARED_GEOS.hornCurved, secondaryMat);
    hL.position.set(-0.17, 0.12, 0.02);
    hL.rotation.z = 0.48;
    const hR = new THREE.Mesh(SHARED_GEOS.hornCurved, secondaryMat);
    hR.position.set(0.17, 0.12, 0.02);
    hR.rotation.z = -0.48;
    hairGroup.add(hL, hR);
    if (hairStyle === 'cosmic_helmet') {
      const finL = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.54, 0.24), secondaryMat);
      finL.position.set(-0.27, 0.24, 0);
      finL.rotation.z = 0.32;
      const finR = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.54, 0.24), secondaryMat);
      finR.position.set(0.27, 0.24, 0);
      finR.rotation.z = -0.32;
      const crest = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.32), accentMat);
      crest.position.set(0, 0.25, 0);
      hairGroup.add(finL, finR, crest);
    }
  } else if (hairStyle === 'cowl') {
    const earL = new THREE.Mesh(SHARED_GEOS.hornCurved, primaryMat);
    earL.position.set(-0.15, 0.12, -0.02);
    earL.scale.setScalar(0.8);
    const earR = new THREE.Mesh(SHARED_GEOS.hornCurved, primaryMat);
    earR.position.set(0.15, 0.12, -0.02);
    earR.scale.setScalar(0.8);
    hairGroup.add(earL, earR);
  } else if (hairStyle === 'long') {
    const scalp = new THREE.Mesh(SHARED_GEOS.hairScalp, hairMat);
    scalp.rotation.x = -0.15;
    hairGroup.add(scalp);
    // Flowing curved strands cascading down the back & shoulders
    for (let k = -3; k <= 3; k++) {
      const strand = new THREE.Mesh(SHARED_GEOS.hairFlowBack, hairMat);
      strand.position.set(k * 0.058, 0.02, -0.15 + Math.abs(k) * 0.02);
      strand.rotation.x = 2.95;
      strand.rotation.z = k * 0.08;
      hairGroup.add(strand);
    }
  } else if (hairStyle === 'short' && !visual.helmet && !visual.bald && !visual.hood) {
    const scalp = new THREE.Mesh(SHARED_GEOS.hairScalp, hairMat);
    scalp.rotation.x = -0.18;
    hairGroup.add(scalp);
    for (let i = 0; i < 7; i++) {
      const yaw = (i / 7) * Math.PI * 2;
      const tuft = new THREE.Mesh(SHARED_GEOS.hairLockShort, hairMat);
      tuft.position.set(Math.sin(yaw) * 0.13, 0.07, Math.cos(yaw) * 0.13);
      tuft.rotation.set(-0.65, yaw, 0);
      tuft.scale.setScalar(0.75);
      hairGroup.add(tuft);
    }
  }

  // Arms with Sculpted Deltoids, Pauldrons, Forearms & Articulated Hands/Fingers + 3D Punch Swing Trail
  const makeArm = (side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * (0.37 * bulk + 0.03), 0.56, 0);
    spine.add(shoulder);

    const delt = new THREE.Mesh(SHARED_GEOS.deltoid, visual.bareArms ? skinMat : primaryMat);
    delt.scale.set(bulk, 1.05, bulk);
    shoulder.add(delt);

    if (visual.armorChest || isMetal || visual.pauldrons) {
      const pauldron = new THREE.Mesh(SHARED_GEOS.pauldron, secondaryMat);
      pauldron.position.set(side * 0.03, 0.04, 0);
      pauldron.rotation.z = -side * 0.35;
      pauldron.scale.set(bulk, 1, bulk);
      shoulder.add(pauldron);
    }

    const upper = new THREE.Mesh(SHARED_GEOS.limbUpper, visual.bareArms ? skinMat : primaryMat);
    upper.position.y = -0.18;
    upper.scale.set(bulk, 1, bulk);
    upper.castShadow = castShadow;
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.y = -0.36;
    shoulder.add(elbow);

    const lower = new THREE.Mesh(SHARED_GEOS.limbLower, visual.bareArms ? skinMat : primaryMat);
    lower.position.y = -0.16;
    lower.castShadow = castShadow;
    elbow.add(lower);

    const gauntlet = new THREE.Mesh(SHARED_GEOS.gauntlet, secondaryMat);
    gauntlet.position.y = -0.21;
    elbow.add(gauntlet);

    const handMat = visual.gloves || isMetal ? secondaryMat : skinMat;
    const hand = new THREE.Group();
    hand.position.y = -0.36;
    const palm = new THREE.Mesh(SHARED_GEOS.palm, handMat);
    palm.scale.set(1.0, 1.05, 0.82);
    const fingers = new THREE.Mesh(SHARED_GEOS.fingers, handMat);
    fingers.position.set(0, -0.055, 0.02);
    fingers.rotation.z = Math.PI / 2;
    hand.add(palm, fingers);
    elbow.add(hand);

    return { shoulder, elbow, hand };
  };

  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // Weapons
  let weaponMesh = null;
  if (visual.weapon === 'sword' || visual.weapon === 'katana') {
    const wGroup = new THREE.Group();
    const blade = new THREE.Mesh(SHARED_GEOS.swordBlade, accentMat);
    blade.position.y = -0.6;
    const tip = new THREE.Mesh(SHARED_GEOS.swordEdge, accentMat);
    tip.position.y = -1.24;
    tip.rotation.x = Math.PI;
    const guard = new THREE.Mesh(SHARED_GEOS.swordGuard, secondaryMat);
    guard.position.y = -0.06;
    wGroup.add(blade, tip, guard);
    wGroup.rotation.x = Math.PI / 2;
    rightArm.hand.add(wGroup);
    weaponMesh = wGroup;
  } else if (visual.weapon === 'hammer') {
    const wGroup = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.5, 10), secondaryMat);
    handle.position.y = -0.22;
    const head = new THREE.Mesh(SHARED_GEOS.hammerHead, primaryMat);
    head.position.y = -0.46;
    const runes = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.08, 0.49), accentMat);
    runes.position.y = -0.46;
    wGroup.add(handle, head, runes);
    wGroup.rotation.x = Math.PI / 2;
    rightArm.hand.add(wGroup);
    weaponMesh = wGroup;
  } else if (visual.weapon === 'shield') {
    const shGroup = new THREE.Group();
    const sh = new THREE.Mesh(SHARED_GEOS.shieldDisc, secondaryMat);
    const star = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.07, 16), accentMat);
    shGroup.add(sh, star);
    shGroup.rotation.z = Math.PI / 2;
    shGroup.position.set(-0.13, -0.05, 0.08);
    leftArm.elbow.add(shGroup);
    weaponMesh = shGroup;
  } else if (visual.weapon === 'staff') {
    const wGroup = new THREE.Group();
    const st = new THREE.Mesh(SHARED_GEOS.staff, secondaryMat);
    const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 1), accentMat);
    orb.position.y = -0.9;
    wGroup.add(st, orb);
    wGroup.rotation.x = Math.PI / 2;
    rightArm.hand.add(wGroup);
    weaponMesh = wGroup;
  }

  // Legs
  const makeLeg = (side) => {
    const hipJoint = new THREE.Group();
    hipJoint.position.set(side * 0.165 * bulk, -0.08, 0);
    hips.add(hipJoint);

    const thigh = new THREE.Mesh(SHARED_GEOS.thigh, primaryMat);
    thigh.position.y = -0.21;
    thigh.scale.set(bulk, 1.04, bulk);
    thigh.castShadow = castShadow;
    hipJoint.add(thigh);

    const knee = new THREE.Group();
    knee.position.y = -0.44;
    hipJoint.add(knee);

    const kneePad = new THREE.Mesh(SHARED_GEOS.kneePad, secondaryMat);
    kneePad.position.set(0, 0, 0.095 * bulk);
    kneePad.scale.set(0.95, 1.05, 0.55);
    knee.add(kneePad);

    const shin = new THREE.Mesh(SHARED_GEOS.shin, primaryMat);
    shin.position.y = -0.2;
    shin.castShadow = castShadow;
    knee.add(shin);

    const cuff = new THREE.Mesh(SHARED_GEOS.bootCuff, secondaryMat);
    cuff.position.y = -0.3;
    knee.add(cuff);

    const boot = new THREE.Mesh(SHARED_GEOS.boot, secondaryMat);
    boot.rotation.x = Math.PI / 2;
    boot.position.set(0, -0.42, 0.055);
    boot.castShadow = castShadow;
    knee.add(boot);

    return { hipJoint, knee, boot };
  };

  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  // ==========================================================================
  // PHYSICAL 3D TRANSFORMATION MORPH ATTACHMENTS (Tails, Gudoudamas, Susanoo, 4-Arms, Hagoromo, SSJ3 Hair)
  // ==========================================================================
  // 1. 1..9 Chakra / Kurama Tails Group
  const tailsGroup = new THREE.Group();
  tailsGroup.position.set(0, 0.05, -0.18 * bulk);
  tailsGroup.visible = false;
  const tailMat = new THREE.MeshBasicMaterial({
    color: 0xf97316,
    transparent: true,
    opacity: 0.86,
    blending: THREE.AdditiveBlending
  });
  const tailsList = [];
  for (let t = 0; t < 9; t++) {
    const tMesh = new THREE.Mesh(SHARED_GEOS.tailStrand, tailMat);
    tailsGroup.add(tMesh);
    tailsList.push(tMesh);
  }
  hips.add(tailsGroup);

  // 2. 9 Truth-Seeking Orbs (Gudoudamas - Madara / Naruto 6 Paths / Obito / Hagoromo)
  const gudoudamaGroup = new THREE.Group();
  gudoudamaGroup.position.set(0, 0.45, -0.36 * bulk);
  gudoudamaGroup.visible = false;
  const gudouMat = new THREE.MeshStandardMaterial({
    color: 0x05070d,
    roughness: 0.12,
    metalness: 0.85,
    emissive: 0x311042,
    emissiveIntensity: 0.35
  });
  for (let g = 0; g < 9; g++) {
    const ang = (g / 9) * Math.PI * 2;
    const orb = new THREE.Mesh(SHARED_GEOS.gudoudama, gudouMat);
    orb.position.set(Math.cos(ang) * 0.68, Math.sin(ang) * 0.68, 0);
    gudoudamaGroup.add(orb);
  }
  spine.add(gudoudamaGroup);

  // 3. Giant Translucent Susanoo Spectral Avatar (Kakashi, Sasuke, Itachi, Madara)
  const susanooGroup = new THREE.Group();
  susanooGroup.visible = false;
  const susanooMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  for (let r = 0; r < 4; r++) {
    const rib = new THREE.Mesh(SHARED_GEOS.susanooRib, susanooMat);
    rib.rotation.x = Math.PI / 2;
    rib.rotation.z = -Math.PI * 0.15;
    rib.position.y = 0.65 + r * 0.38;
    rib.scale.setScalar(1 + r * 0.08);
    susanooGroup.add(rib);
  }
  const sHead = new THREE.Mesh(SHARED_GEOS.susanooHead, susanooMat);
  sHead.position.set(0, 2.55, -0.15);
  const sHornL = new THREE.Mesh(SHARED_GEOS.hornCurved, susanooMat);
  sHornL.position.set(-0.35, 2.9, 0.1);
  sHornL.scale.setScalar(1.8);
  const sHornR = new THREE.Mesh(SHARED_GEOS.hornCurved, susanooMat);
  sHornR.position.set(0.35, 2.9, 0.1);
  sHornR.scale.setScalar(1.8);
  const sArmL = new THREE.Mesh(SHARED_GEOS.susanooArm, susanooMat);
  sArmL.position.set(-1.35, 1.55, 0.25);
  sArmL.rotation.z = 0.38;
  sArmL.rotation.x = -0.55;
  const sArmR = new THREE.Mesh(SHARED_GEOS.susanooArm, susanooMat);
  sArmR.position.set(1.35, 1.55, 0.25);
  sArmR.rotation.z = -0.38;
  sArmR.rotation.x = -0.55;
  const sSword = new THREE.Mesh(SHARED_GEOS.swordBlade, susanooMat);
  sSword.scale.set(2.8, 2.4, 2.2);
  sSword.position.set(1.65, 1.85, 1.1);
  sSword.rotation.x = Math.PI * 0.35;
  susanooGroup.add(sHead, sHornL, sHornR, sArmL, sArmR, sSword);
  root.add(susanooGroup);

  // 4. Heian 4-Arms Morph (Sukuna, Overhaul, Asura)
  const extraArmsGroup = new THREE.Group();
  extraArmsGroup.visible = false;
  [-1, 1].forEach((s) => {
    const exArm = new THREE.Mesh(SHARED_GEOS.limbUpper, skinMat);
    exArm.position.set(s * 0.38 * bulk, 0.28, 0.06);
    exArm.rotation.z = -s * 0.65;
    exArm.rotation.x = -0.75;
    extraArmsGroup.add(exArm);
  });
  spine.add(extraArmsGroup);

  // 5. Divine Hagoromo Cloud Scarf (Luffy Gear 5 / Celestial Awakening)
  const hagoromoMat = new THREE.MeshBasicMaterial({
    color: 0xf8fafc,
    transparent: true,
    opacity: 0.88
  });
  const hagoromoMesh = new THREE.Mesh(SHARED_GEOS.hagoromoScarf, hagoromoMat);
  hagoromoMesh.position.set(0, 0.65, -0.14);
  hagoromoMesh.rotation.z = -0.32;
  hagoromoMesh.visible = false;
  spine.add(hagoromoMesh);

  // 6. Super Saiyan 3 Flowing Mane Morph
  const ssj3HairMesh = new THREE.Group();
  ssj3HairMesh.visible = false;
  for (let m = -3; m <= 3; m++) {
    const mane = new THREE.Mesh(SHARED_GEOS.hairFlowBack, hairMat);
    mane.position.set(m * 0.065, 0.05, -0.16);
    mane.rotation.x = 2.85;
    mane.scale.set(1.3, 1.55, 1.3);
    ssj3HairMesh.add(mane);
  }
  hairGroup.add(ssj3HairMesh);

  // ==========================================================================
  // 3D MARTIAL ARTS SWING TRAIL ARC (Visible glowing punch/kick/sword slash arc!)
  // ==========================================================================
  const swingMat = new THREE.MeshBasicMaterial({
    color: aCol,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const swingTrail = new THREE.Mesh(SHARED_GEOS.swingArc, swingMat);
  swingTrail.position.set(0, 1.18, 0.25);
  swingTrail.rotation.x = Math.PI / 2;
  swingTrail.visible = false;
  root.add(swingTrail);

  // Smooth Glowing Energy Aura + Ground Ring
  const auraColor = skinOverride?.auraColor ?? visual.auraColor ?? aCol;
  const auraMat = new THREE.MeshBasicMaterial({
    color: auraColor,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.BackSide
  });
  const auraMesh = new THREE.Group();
  const innerShell = new THREE.Mesh(SHARED_GEOS.auraInner, auraMat);
  innerShell.position.y = 1.05;
  innerShell.scale.set(0.74 * bulk, 1.3, 0.74 * bulk);

  const groundAuraMat = new THREE.MeshBasicMaterial({
    color: auraColor,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const groundRing = new THREE.Mesh(SHARED_GEOS.groundRing, groundAuraMat);
  groundRing.position.y = 0.04;
  auraMesh.add(innerShell, groundRing);
  auraMesh.visible = false;
  root.add(auraMesh);

  // Energy Shield Bubble
  const shieldMat = new THREE.MeshBasicMaterial({
    color: aCol,
    transparent: true,
    opacity: 0.24,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const shieldSphere = new THREE.Mesh(new THREE.SphereGeometry(1.25, 22, 16), shieldMat);
  shieldSphere.position.y = 1.05;
  shieldSphere.visible = false;
  root.add(shieldSphere);

  // Hitbox Debug Wireframe
  const hitboxMat = new THREE.MeshBasicMaterial({
    color: 0x22c55e,
    wireframe: true,
    transparent: true,
    opacity: 0.65
  });
  const hitboxMesh = new THREE.Mesh(SHARED_GEOS.hitboxWire, hitboxMat);
  hitboxMesh.position.y = 0.95;
  hitboxMesh.visible = false;
  root.add(hitboxMesh);

  root.scale.setScalar(scale);

  return {
    root,
    hips,
    spine,
    headPivot,
    hairGroup,
    capePivot,
    wingsPivot,
    haloMesh,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    swingTrail,
    swingMat,
    auraMesh,
    innerShell,
    groundRing,
    auraMat,
    groundAuraMat,
    shieldSphere,
    hitboxMesh,
    weaponMesh,
    morphs: {
      tailsGroup,
      tailsList,
      tailMat,
      gudoudamaGroup,
      susanooGroup,
      susanooMat,
      extraArmsGroup,
      hagoromoMesh,
      hagoromoMat,
      ssj3HairMesh
    },
    materials: { primaryMat, secondaryMat, skinMat, accentMat, hairMat, capeMat }
  };
}

// V3 Full-Body Martial Arts Skeletal Choreography + Morph Animations + Swing Trails
export function animateCharacterRig(rig, state, time, dt, opts = {}) {
  if (!rig) return;
  const {
    hips,
    spine,
    headPivot,
    capePivot,
    wingsPivot,
    haloMesh,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    swingTrail,
    swingMat,
    auraMesh,
    innerShell,
    groundRing,
    auraMat,
    shieldSphere,
    morphs
  } = rig;

  const lerp = (curr, target, speed = 16) => curr + (target - curr) * Math.min(1, dt * speed);
  const p = opts.stateProgress || 0;

  let hipY = 0.98, hipRy = 0;
  let spineRx = 0, spineRy = 0, spineRz = 0;
  let headRx = 0, headRy = 0;
  let lArmRx = 0, lArmRz = 0.14, lElbowRx = -0.25;
  let rArmRx = 0, rArmRz = -0.14, rElbowRx = -0.25;
  let lLegRx = 0, lLegRz = 0, lKneeRx = 0.05;
  let rLegRx = 0, rLegRz = 0, rKneeRx = 0.05;
  let capeRx = 0.12;
  let showSwing = false, swingTiltZ = 0, swingY = 1.18, swingRotY = 0;

  switch (state) {
    case 'idle': {
      const b = Math.sin(time * 3.2);
      hipY = 0.96 + b * 0.024;
      hipRy = -0.28;
      spineRx = 0.06;
      spineRy = 0.28;
      headRy = -0.15;
      lArmRx = -0.55 + b * 0.06;
      lElbowRx = -1.25;
      rArmRx = -0.4 - b * 0.06;
      rElbowRx = -1.15;
      lLegRx = -0.16;
      lLegRz = 0.08;
      rLegRx = 0.18;
      rLegRz = -0.08;
      rKneeRx = 0.22;
      break;
    }
    case 'walk': {
      const c = time * 8.0;
      hipY = 0.97 + Math.abs(Math.sin(c)) * 0.04;
      spineRx = 0.12;
      spineRy = Math.sin(c) * 0.15;
      lLegRx = Math.sin(c) * 0.58;
      rLegRx = -Math.sin(c) * 0.58;
      lKneeRx = Math.max(0.05, -Math.cos(c) * 0.52);
      rKneeRx = Math.max(0.05, Math.cos(c) * 0.52);
      lArmRx = -Math.sin(c) * 0.48;
      rArmRx = Math.sin(c) * 0.48;
      lElbowRx = -0.5;
      rElbowRx = -0.5;
      capeRx = 0.35 + Math.sin(c * 2) * 0.08;
      break;
    }
    case 'run': {
      const c = time * 13.5;
      hipY = 0.93 + Math.abs(Math.sin(c)) * 0.065;
      spineRx = 0.32;
      spineRy = Math.sin(c) * 0.22;
      headRx = -0.2;
      lLegRx = Math.sin(c) * 0.98;
      rLegRx = -Math.sin(c) * 0.98;
      lKneeRx = Math.max(0.08, -Math.cos(c) * 0.98);
      rKneeRx = Math.max(0.08, Math.cos(c) * 0.98);
      lArmRx = -Math.sin(c) * 0.88;
      rArmRx = Math.sin(c) * 0.88;
      lElbowRx = -1.0;
      rElbowRx = -1.0;
      capeRx = 0.72 + Math.sin(c * 2) * 0.12;
      break;
    }
    case 'jump': {
      hipY = 1.04;
      spineRx = -0.14;
      lArmRx = -1.15;
      rArmRx = -1.15;
      lLegRx = -0.62;
      lKneeRx = 0.92;
      rLegRx = 0.22;
      rKneeRx = 0.38;
      capeRx = 0.78;
      break;
    }
    case 'fall': {
      hipY = 1.0;
      spineRx = 0.18;
      lArmRx = -0.68;
      lArmRz = 0.65;
      rArmRx = -0.68;
      rArmRz = -0.65;
      lLegRx = -0.28;
      rLegRx = 0.28;
      capeRx = 1.18;
      break;
    }
    case 'fly': {
      const hover = Math.sin(time * 4.5) * 0.06;
      hipY = 1.06 + hover;
      const moving = opts.moving;
      spineRx = moving ? 0.75 : 0.12;
      headRx = moving ? -0.52 : 0;
      lArmRx = moving ? 0.38 : -0.28;
      rArmRx = moving ? 0.38 : -0.28;
      lArmRz = 0.34;
      rArmRz = -0.34;
      lLegRx = moving ? 0.3 : -0.14;
      rLegRx = moving ? 0.24 : 0.16;
      rKneeRx = 0.36;
      capeRx = moving ? 0.98 : 0.35 + Math.sin(time * 5) * 0.1;
      break;
    }
    // MARTIAL ARTS PUNCH 1: Full hip/torso rotation right cross hook + wide lunge stance + 3D swing arc!
    case 'punch1': {
      const windup = p < 0.22 ? -(p / 0.22) * 0.45 : Math.sin(((p - 0.22) / 0.78) * Math.PI);
      hipY = 0.9;
      hipRy = -0.45 * windup;
      spineRy = -0.78 * windup;
      spineRx = 0.26 * Math.max(0, windup);
      headRy = 0.55 * windup;
      rArmRx = -1.62 * Math.max(0, windup) + (windup < 0 ? 0.4 : 0);
      rArmRz = -0.38 * Math.max(0, windup);
      rElbowRx = windup < 0 ? -1.3 : -0.15;
      lArmRx = -0.45;
      lArmRz = 0.35;
      lElbowRx = -1.35;
      lLegRx = -0.52 * Math.max(0, windup);
      lKneeRx = 0.45;
      rLegRx = 0.52 * Math.max(0, windup);
      showSwing = p > 0.18 && p < 0.85;
      swingTiltZ = -0.18;
      swingRotY = -p * 3.4;
      break;
    }
    // MARTIAL ARTS PUNCH 2: Explosive left hook / uppercut twist with body dip & rise!
    case 'punch2': {
      const swing = p < 0.2 ? -(p / 0.2) * 0.4 : Math.sin(((p - 0.2) / 0.8) * Math.PI);
      hipY = 0.88 + Math.max(0, swing) * 0.12;
      hipRy = 0.52 * swing;
      spineRy = 0.88 * swing;
      spineRx = -0.16 * Math.max(0, swing) + 0.15;
      headRy = -0.6 * swing;
      lArmRx = -1.85 * Math.max(0, swing);
      lArmRz = 0.42 * Math.max(0, swing);
      lElbowRx = swing < 0 ? -1.35 : -0.35;
      rArmRx = -0.35;
      rElbowRx = -1.35;
      rLegRx = -0.52 * Math.max(0, swing);
      rKneeRx = 0.42;
      lLegRx = 0.48 * Math.max(0, swing);
      showSwing = p > 0.18 && p < 0.88;
      swingTiltZ = 0.38;
      swingRotY = p * 3.6;
      break;
    }
    // MARTIAL ARTS SPINNING ROUNDHOUSE KICK: Full 360° hip/torso spin + high extended leg + glowing kick arc!
    case 'kick': {
      const swing = Math.sin(p * Math.PI);
      hipY = 1.02 + swing * 0.08;
      hipRy = p * Math.PI * 2; // Real 360° roundhouse spin!
      spineRx = -0.38 * swing;
      spineRz = -0.28 * swing;
      rLegRx = -1.68 * swing;
      rLegRz = -0.45 * swing;
      rKneeRx = 0.08;
      lLegRx = 0.18;
      lKneeRx = 0.28;
      lArmRx = -0.85 * swing;
      lArmRz = 0.65;
      rArmRx = 0.55 * swing;
      rArmRz = -0.65;
      showSwing = p > 0.15 && p < 0.9;
      swingY = 1.05;
      swingTiltZ = 0.25;
      swingRotY = p * 5.2;
      break;
    }
    // HEAVY METEOR SLAM / OVERHEAD CRUSH
    case 'heavy': {
      const windup = p < 0.35 ? p / 0.35 : 1;
      const slam = p >= 0.35 ? Math.sin(((p - 0.35) / 0.65) * Math.PI) : 0;
      hipY = 0.98 + 0.14 * windup - 0.24 * slam;
      spineRx = -0.45 * windup + 0.95 * slam;
      lArmRx = -2.45 * windup + 1.35 * slam;
      rArmRx = -2.45 * windup + 1.35 * slam;
      lElbowRx = -0.18;
      rElbowRx = -0.18;
      lLegRx = -0.45 * slam;
      lKneeRx = 0.55 * slam;
      rLegRx = 0.45 * slam;
      showSwing = p >= 0.34 && p < 0.92;
      swingTiltZ = Math.PI / 2;
      swingRotY = p * 4.0;
      break;
    }
    case 'block': {
      hipY = 0.88;
      spineRx = 0.16;
      lArmRx = -1.38;
      rArmRx = -1.38;
      lArmRz = -0.26;
      rArmRz = 0.26;
      lElbowRx = -1.38;
      rElbowRx = -1.38;
      lLegRx = -0.32;
      rLegRx = 0.32;
      lKneeRx = 0.38;
      rKneeRx = 0.38;
      break;
    }
    case 'dodge': {
      hipY = 0.78;
      spineRx = 0.68;
      hipRy = p * Math.PI * 2;
      lArmRx = 0.58;
      rArmRx = 0.58;
      lLegRx = -0.62;
      rLegRx = 0.58;
      capeRx = 1.15;
      break;
    }
    case 'skill_beam': {
      // Iconic Kamehameha / Repulsor forward thrust pose with outstretched palms!
      hipY = 0.88;
      spineRx = 0.22;
      lArmRx = -1.56;
      rArmRx = -1.56;
      lArmRz = -0.16;
      rArmRz = 0.16;
      lElbowRx = -0.06;
      rElbowRx = -0.06;
      lLegRx = -0.42;
      lKneeRx = 0.45;
      rLegRx = 0.42;
      capeRx = 0.88 + Math.sin(time * 22) * 0.16;
      break;
    }
    case 'skill_cast': {
      const castThrust = Math.sin(p * Math.PI);
      hipY = 0.9;
      spineRy = -0.35 * (1 - p);
      spineRx = 0.18;
      rArmRx = -1.62;
      rElbowRx = -0.08;
      lArmRx = -1.25 * castThrust;
      lLegRx = -0.34;
      rLegRx = 0.34;
      capeRx = 0.78 + Math.sin(time * 18) * 0.15;
      break;
    }
    case 'transform':
    case 'charge': {
      const shake = Math.sin(time * 38) * 0.04;
      hipY = 0.88;
      spineRx = -0.28 + shake;
      headRx = -0.38;
      lArmRx = -0.68;
      rArmRx = -0.68;
      lArmRz = 0.82;
      rArmRz = -0.82;
      lElbowRx = -1.15;
      rElbowRx = -1.15;
      lLegRx = -0.28;
      rLegRx = -0.28;
      lLegRz = 0.22;
      rLegRz = -0.22;
      capeRx = 0.9 + Math.abs(shake) * 3;
      break;
    }
    case 'finisher': {
      const arc = Math.sin(p * Math.PI);
      hipY = 1.12 * arc + 0.9;
      hipRy = p * Math.PI * 4;
      rArmRx = -1.7;
      lArmRx = -1.3;
      rLegRx = -1.35 * arc;
      showSwing = true;
      swingRotY = p * 8.0;
      break;
    }
    case 'hit': {
      hipY = 0.93;
      spineRx = -0.44;
      headRx = -0.36;
      lArmRx = -0.32;
      lArmRz = 0.56;
      rArmRx = -0.32;
      rArmRz = -0.56;
      break;
    }
    case 'death': {
      const t = Math.min(1, p * 1.4);
      hipY = 0.98 * (1 - t) + 0.22 * t;
      spineRx = -1.45 * t;
      lArmRz = 0.9 * t;
      rArmRz = -0.9 * t;
      lLegRz = 0.25 * t;
      rLegRz = -0.25 * t;
      break;
    }
  }

  hips.position.y = lerp(hips.position.y, hipY, 18);
  hips.rotation.y = lerp(hips.rotation.y, hipRy, 22);
  spine.rotation.x = lerp(spine.rotation.x, spineRx, 18);
  spine.rotation.y = lerp(spine.rotation.y, spineRy, 20);
  spine.rotation.z = lerp(spine.rotation.z, spineRz, 18);
  headPivot.rotation.x = lerp(headPivot.rotation.x, headRx, 16);
  headPivot.rotation.y = lerp(headPivot.rotation.y, headRy, 16);

  leftArm.shoulder.rotation.x = lerp(leftArm.shoulder.rotation.x, lArmRx, 22);
  leftArm.shoulder.rotation.z = lerp(leftArm.shoulder.rotation.z, lArmRz, 22);
  leftArm.elbow.rotation.x = lerp(leftArm.elbow.rotation.x, lElbowRx, 22);

  rightArm.shoulder.rotation.x = lerp(rightArm.shoulder.rotation.x, rArmRx, 22);
  rightArm.shoulder.rotation.z = lerp(rightArm.shoulder.rotation.z, rArmRz, 22);
  rightArm.elbow.rotation.x = lerp(rightArm.elbow.rotation.x, rElbowRx, 22);

  leftLeg.hipJoint.rotation.x = lerp(leftLeg.hipJoint.rotation.x, lLegRx, 22);
  leftLeg.hipJoint.rotation.z = lerp(leftLeg.hipJoint.rotation.z, lLegRz, 22);
  leftLeg.knee.rotation.x = lerp(leftLeg.knee.rotation.x, lKneeRx, 22);

  rightLeg.hipJoint.rotation.x = lerp(rightLeg.hipJoint.rotation.x, rLegRx, 22);
  rightLeg.hipJoint.rotation.z = lerp(rightLeg.hipJoint.rotation.z, rLegRz, 22);
  rightLeg.knee.rotation.x = lerp(rightLeg.knee.rotation.x, rKneeRx, 22);

  if (capePivot) capePivot.rotation.x = lerp(capePivot.rotation.x, capeRx, 10);
  if (wingsPivot) {
    const flap = Math.sin(time * (state === 'fly' ? 12 : 4)) * 0.28;
    wingsPivot.children[0].rotation.y = flap;
    wingsPivot.children[1].rotation.y = -flap;
  }
  if (haloMesh) haloMesh.rotation.z += dt * 1.4;

  // Animate 3D Martial Arts Swing Trail Arc
  swingTrail.visible = showSwing;
  if (showSwing) {
    swingTrail.position.y = swingY;
    swingTrail.rotation.z = swingTiltZ;
    swingTrail.rotation.y = swingRotY;
    swingMat.opacity = 0.72 * Math.sin(p * Math.PI);
  }

  // Animate Physical Form Morphs (Undulating Kurama Tails, Orbiting Gudoudamas, Susanoo Pulse, Hagoromo Cloud)
  if (morphs) {
    if (morphs.tailsGroup.visible) {
      morphs.tailsList.forEach((tMesh, idx) => {
        if (!tMesh.visible) return;
        tMesh.rotation.y = Math.sin(time * 4.5 + idx * 0.75) * 0.35;
      });
    }
    if (morphs.gudoudamaGroup.visible) {
      morphs.gudoudamaGroup.rotation.z += dt * 1.65;
    }
    if (morphs.susanooGroup.visible) {
      const sp = 1 + Math.sin(time * 5) * 0.035;
      morphs.susanooGroup.scale.setScalar(sp);
      morphs.susanooMat.opacity = 0.36 + Math.sin(time * 7) * 0.08;
    }
    if (morphs.hagoromoMesh.visible) {
      morphs.hagoromoMesh.position.y = 0.65 + Math.sin(time * 4) * 0.04;
    }
  }

  // Energy Aura & Ground Ring
  const showAura = Boolean(opts.auraActive || state === 'transform' || state === 'charge');
  auraMesh.visible = showAura;
  if (showAura) {
    const pulse = 1 + Math.sin(time * 12) * 0.06;
    if (innerShell) {
      innerShell.rotation.y += dt * 2.4;
      innerShell.scale.set(0.76 * pulse, 1.32 * pulse, 0.76 * pulse);
    }
    if (groundRing) {
      groundRing.rotation.z -= dt * 3.0;
      groundRing.scale.setScalar(1 + Math.sin(time * 9) * 0.12);
    }
    auraMat.opacity = 0.22 + Math.sin(time * 14) * 0.08;
  }

  shieldSphere.visible = Boolean(opts.shieldActive || state === 'block');
  if (shieldSphere.visible) shieldSphere.rotation.y += dt * 2.0;
}
