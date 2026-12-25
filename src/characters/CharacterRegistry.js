// THE MULTIVERSE FIGHTS - Complete 175-Character & Era-Variant Multiverse Roster (V4 Anime VFX Overhaul)
import { EXPANSION_BLUEPRINTS } from './ExpansionRoster.js';
import { CANONICAL_CHARACTER_OVERRIDES, ERA_VARIANT_BLUEPRINTS } from './CanonicalOverhaulData.js';
import { upgradeCharacterBaseSkillsToV4 } from '../powers/TransformationLoadouts.js';
//
// Phase 2 Flagship Trio (Homem de Ferro, Goku, Superman) feature bespoke 10-skill kits & transformations.
// Every single one of the 90 characters has unique stats, distinct 3D visual rigging parameters,
// bespoke signature skills + combat-style specialized 10-skill loadouts, ultimate, and transformations where applicable.

// Combat Style Archetypes define distinct 10-mechanic skill loadouts tailored to each character's signature powers
const MECHANIC_TEMPLATES = {
  blaster: [
    { mechanic: 'projectile', cd: 1.6, cost: 10, range: 28, dmg: 30, speed: 36, label: 'Disparo Primário' },
    { mechanic: 'rapid_barrage', cd: 4.0, cost: 18, range: 26, dmg: 42, count: 6, homing: true, label: 'Rajada Teleguiada' },
    { mechanic: 'beam', cd: 6.0, cost: 24, range: 26, dmg: 52, duration: 0.85, width: 0.78, label: 'Feixe Contínuo' },
    { mechanic: 'dash_assault', cd: 4.5, cost: 15, range: 12, dmg: 38, label: 'Propulsão de Impacto' },
    { mechanic: 'explosion', cd: 6.5, cost: 22, range: 16, dmg: 56, aoeRadius: 6.5, atTarget: true, label: 'Detonação Tática' },
    { mechanic: 'shield_barrier', cd: 9.0, cost: 20, range: 5, dmg: 25, duration: 5.5, label: 'Escudo Defletor' },
    { mechanic: 'summon', cd: 12.0, cost: 28, range: 12, dmg: 44, label: 'Unidades Autônomas' },
    { mechanic: 'flight_boost', cd: 5.0, cost: 12, range: 6, dmg: 20, label: 'Modo Aéreo Supersônico' },
    { mechanic: 'ultimate', cd: 16.0, cost: 55, range: 20, dmg: 115, label: 'Supremo Cataclísmico' },
    { mechanic: 'sniper_pierce', cd: 7.5, cost: 22, range: 42, dmg: 64, pierce: true, label: 'Disparo Perfurante' }
  ],
  martial_ki: [
    { mechanic: 'projectile', cd: 1.4, cost: 9, range: 26, dmg: 28, speed: 34, label: 'Esfera de Energia' },
    { mechanic: 'melee_flurry', cd: 3.2, cost: 14, range: 5, dmg: 46, label: 'Combo Meteoro' },
    { mechanic: 'teleport_strike', cd: 4.2, cost: 16, range: 18, dmg: 44, label: 'Teletransporte Instantâneo' },
    { mechanic: 'beam', cd: 6.5, cost: 26, range: 30, dmg: 60, duration: 0.95, width: 0.9, label: 'Onda Destrutiva' },
    { mechanic: 'dash_assault', cd: 4.0, cost: 15, range: 13, dmg: 42, label: 'Investida Dragão' },
    { mechanic: 'area_nova', cd: 7.5, cost: 24, range: 10, dmg: 58, aoeRadius: 7.5, label: 'Explosão de Ki' },
    { mechanic: 'regeneration', cd: 12.0, cost: 20, range: 4, dmg: 0, label: 'Concentração Vital' },
    { mechanic: 'charged_blast', cd: 8.5, cost: 30, range: 32, dmg: 74, label: 'Esfera Carregada' },
    { mechanic: 'ultimate', cd: 16.0, cost: 60, range: 22, dmg: 128, label: 'Poder Supremo Divino' },
    { mechanic: 'finisher', cd: 10.0, cost: 35, range: 8, dmg: 88, label: 'Finalização Suprema' }
  ],
  paragon: [
    { mechanic: 'beam', cd: 4.5, cost: 18, range: 28, dmg: 48, duration: 0.75, width: 0.55, label: 'Visão / Raio Óptico' },
    { mechanic: 'dash_assault', cd: 3.6, cost: 14, range: 15, dmg: 46, label: 'Investida Sônica' },
    { mechanic: 'elemental_storm', cd: 6.5, cost: 20, range: 12, dmg: 42, label: 'Sopro / Vórtice Glacial' },
    { mechanic: 'area_nova', cd: 6.0, cost: 22, range: 10, dmg: 56, aoeRadius: 8.0, label: 'Impacto Sísmico' },
    { mechanic: 'melee_flurry', cd: 3.5, cost: 14, range: 5, dmg: 48, label: 'Rajada Supersônica' },
    { mechanic: 'flight_boost', cd: 4.5, cost: 10, range: 6, dmg: 20, label: 'Voo Orbital' },
    { mechanic: 'shield_barrier', cd: 9.5, cost: 20, range: 5, dmg: 28, duration: 6.0, label: 'Aura Invulnerável' },
    { mechanic: 'teleport_strike', cd: 5.2, cost: 18, range: 18, dmg: 50, label: 'Golpe Relâmpago' },
    { mechanic: 'ultimate', cd: 16.0, cost: 58, range: 22, dmg: 125, label: 'Impacto Planetário' },
    { mechanic: 'finisher', cd: 9.5, cost: 32, range: 7, dmg: 86, label: 'Finalização Titânica' }
  ],
  swordsman: [
    { mechanic: 'sniper_pierce', cd: 2.2, cost: 12, range: 26, dmg: 38, pierce: true, label: 'Corte Crescente' },
    { mechanic: 'dash_assault', cd: 3.5, cost: 14, range: 14, dmg: 45, label: 'Passo Relâmpago' },
    { mechanic: 'melee_flurry', cd: 3.8, cost: 16, range: 5, dmg: 52, label: 'Dança das Lâminas' },
    { mechanic: 'teleport_strike', cd: 4.8, cost: 18, range: 16, dmg: 48, label: 'Corte Dimensional' },
    { mechanic: 'area_nova', cd: 6.5, cost: 22, range: 9, dmg: 58, aoeRadius: 7.0, label: 'Turbilhão Cortante' },
    { mechanic: 'rapid_barrage', cd: 5.2, cost: 20, range: 20, dmg: 46, count: 5, label: 'Rajada de Cortes' },
    { mechanic: 'shield_barrier', cd: 9.0, cost: 18, range: 5, dmg: 24, duration: 4.8, label: 'Guarda Espiritual' },
    { mechanic: 'dimensional_rift', cd: 8.5, cost: 26, range: 14, dmg: 60, label: 'Fenda da Lâmina' },
    { mechanic: 'ultimate', cd: 16.0, cost: 55, range: 20, dmg: 122, label: 'Julgamento Final da Espada' },
    { mechanic: 'finisher', cd: 9.0, cost: 34, range: 7, dmg: 90, label: 'Execução Letal' }
  ],
  mystic_cosmic: [
    { mechanic: 'projectile', cd: 1.7, cost: 10, range: 28, dmg: 32, homing: true, label: 'Orbe Arcano' },
    { mechanic: 'gravity_well', cd: 6.5, cost: 24, range: 16, dmg: 48, label: 'Singularidade Gravitacional' },
    { mechanic: 'dimensional_rift', cd: 7.5, cost: 26, range: 16, dmg: 56, label: 'Ruptura Dimensional' },
    { mechanic: 'beam', cd: 6.0, cost: 24, range: 28, dmg: 56, duration: 0.85, label: 'Raio Cósmico' },
    { mechanic: 'teleport_strike', cd: 4.2, cost: 15, range: 20, dmg: 42, label: 'Salto Espacial' },
    { mechanic: 'shield_barrier', cd: 8.5, cost: 20, range: 5, dmg: 26, duration: 6.0, label: 'Manto Dimensional' },
    { mechanic: 'summon', cd: 11.0, cost: 28, range: 13, dmg: 46, label: 'Projeções Astrais' },
    { mechanic: 'regeneration', cd: 12.0, cost: 22, range: 4, dmg: 0, label: 'Reversão Temporal' },
    { mechanic: 'ultimate', cd: 16.0, cost: 60, range: 24, dmg: 126, label: 'Colapso do Multiverso' },
    { mechanic: 'charged_blast', cd: 8.0, cost: 28, range: 30, dmg: 72, label: 'Supernova Arcana' }
  ],
  brawler_titan: [
    { mechanic: 'dash_assault', cd: 3.4, cost: 13, range: 12, dmg: 44, label: 'Investida Brutal' },
    { mechanic: 'melee_flurry', cd: 3.2, cost: 15, range: 5, dmg: 52, label: 'Massacre de Punhos' },
    { mechanic: 'area_nova', cd: 5.5, cost: 20, range: 10, dmg: 60, aoeRadius: 8.0, label: 'Terremoto Colossal' },
    { mechanic: 'projectile', cd: 2.6, cost: 12, range: 22, dmg: 38, speed: 28, aoeRadius: 3.2, label: 'Arremesso Sísmico' },
    { mechanic: 'explosion', cd: 6.8, cost: 22, range: 12, dmg: 58, aoeRadius: 6.8, label: 'Onda Explosiva' },
    { mechanic: 'regeneration', cd: 11.0, cost: 20, range: 4, dmg: 0, label: 'Fator de Cura' },
    { mechanic: 'shield_barrier', cd: 9.0, cost: 18, range: 5, dmg: 26, duration: 5.5, label: 'Pele Impenetrável' },
    { mechanic: 'gravity_well', cd: 7.5, cost: 22, range: 12, dmg: 46, label: 'Vórtice de Pressão' },
    { mechanic: 'ultimate', cd: 16.0, cost: 55, range: 20, dmg: 124, label: 'Cataclismo Absoluto' },
    { mechanic: 'finisher', cd: 9.0, cost: 32, range: 7, dmg: 92, label: 'Esmagamento Supremo' }
  ],
  shinobi_elemental: [
    { mechanic: 'rapid_barrage', cd: 2.6, cost: 12, range: 24, dmg: 36, count: 5, label: 'Saraivada Tática' },
    { mechanic: 'dash_assault', cd: 3.6, cost: 14, range: 13, dmg: 44, label: 'Avanço Relâmpago' },
    { mechanic: 'elemental_storm', cd: 6.5, cost: 22, range: 14, dmg: 50, label: 'Tempestade Elemental' },
    { mechanic: 'summon', cd: 10.5, cost: 26, range: 12, dmg: 46, label: 'Clones / Invocação' },
    { mechanic: 'teleport_strike', cd: 4.2, cost: 16, range: 18, dmg: 45, label: 'Cintilação Corporal' },
    { mechanic: 'charged_blast', cd: 7.2, cost: 26, range: 28, dmg: 68, label: 'Esfera Espiral / Elemental' },
    { mechanic: 'explosion', cd: 6.2, cost: 22, range: 14, dmg: 56, aoeRadius: 6.5, atTarget: true, label: 'Selo Explosivo' },
    { mechanic: 'melee_flurry', cd: 3.5, cost: 15, range: 5, dmg: 46, label: 'Taijutsu Furioso' },
    { mechanic: 'ultimate', cd: 16.0, cost: 58, range: 22, dmg: 124, label: 'Arte Secreta Suprema' },
    { mechanic: 'finisher', cd: 9.5, cost: 34, range: 8, dmg: 88, label: 'Golpe Finalizador' }
  ]
};

function buildSkillsFromSignatures(archetype, accentColor, signatureNames = []) {
  const baseList = MECHANIC_TEMPLATES[archetype] || MECHANIC_TEMPLATES.martial_ki;
  return baseList.map((tpl, idx) => ({
    id: `skill_${idx + 1}`,
    name: signatureNames[idx] || tpl.label,
    mechanic: tpl.mechanic,
    cooldown: tpl.cd,
    energyCost: tpl.cost,
    range: tpl.range,
    damage: tpl.dmg,
    speed: tpl.speed,
    count: tpl.count,
    duration: tpl.duration,
    width: tpl.width,
    aoeRadius: tpl.aoeRadius,
    atTarget: tpl.atTarget,
    homing: tpl.homing,
    pierce: tpl.pierce,
    color: accentColor
  }));
}

// ============================================================================
// PHASE 2 FEATURED FLAGSHIP CHARACTERS (Bespoke 10-Skill Kits & Transformations)
// ============================================================================
const FEATURED_CHARACTERS = [
  {
    id: 'iron_man',
    name: 'Homem de Ferro',
    universe: 'Marvel',
    unlockedByDefault: true,
    unlockCost: 0,
    canFly: true,
    specialEntry: 'hover',
    combatStyle: 'Arsenal Tecnológico & Combate Aéreo',
    description:
      'Tony Stark em sua armadura Bleeding Edge Mark LXXXV, combinando repulsores de plasma, enxames de nanodrones, mísseis inteligentes e o canhão peitoral Unibeam.',
    stats: { hp: 620, energy: 130, speed: 92, strength: 86, defense: 88 },
    visual: {
      primaryColor: 0xb91c1c,
      secondaryColor: 0xf59e0b,
      accentColor: 0x38bdf8,
      faceplateColor: 0xfbbf24,
      metallic: true,
      helmet: true,
      armorChest: true,
      emblem: 'reactor',
      glowEyes: true,
      gloves: true,
      scale: 1.02,
      bulk: 1.04
    },
    transformations: [
      { name: 'Armadura Hulkbuster Nano-Overdrive', multiplier: 1.42, primaryColor: 0x991b1b, auraColor: 0x38bdf8 },
      { name: 'Armadura Godbuster Cósmica', multiplier: 1.72, primaryColor: 0xf8fafc, auraColor: 0xfacc15 }
    ],
    skills: [
      { id: 'im_1', name: 'Disparo Repulsor', mechanic: 'projectile', damage: 32, range: 30, speed: 40, cooldown: 1.3, energyCost: 9, color: 0x38bdf8 },
      { id: 'im_2', name: 'Micro-Mísseis Jericho', mechanic: 'rapid_barrage', damage: 46, range: 28, count: 7, homing: true, cooldown: 4.2, energyCost: 18, color: 0xf97316 },
      { id: 'im_3', name: 'Unibeam do Reator Arc', mechanic: 'beam', damage: 62, range: 30, width: 0.9, duration: 0.95, cooldown: 6.2, energyCost: 25, color: 0x38bdf8 },
      { id: 'im_4', name: 'Propulsão Supersônica', mechanic: 'dash_assault', damage: 42, range: 14, cooldown: 3.8, energyCost: 14, color: 0xf59e0b },
      { id: 'im_5', name: 'Pulso Eletromagnético (EMP)', mechanic: 'area_nova', damage: 56, range: 10, aoeRadius: 8.0, cooldown: 6.8, energyCost: 22, color: 0x22d3ee },
      { id: 'im_6', name: 'Escudo de Nanotecnologia', mechanic: 'shield_barrier', damage: 26, range: 5, duration: 6.0, cooldown: 9.0, energyCost: 20, color: 0x38bdf8 },
      { id: 'im_7', name: 'Enxame de Drones Legião', mechanic: 'summon', damage: 48, range: 13, cooldown: 11.5, energyCost: 28, color: 0x38bdf8 },
      { id: 'im_8', name: 'Turbinas de Voo Orbital', mechanic: 'flight_boost', damage: 20, range: 6, cooldown: 4.5, energyCost: 10, color: 0x38bdf8 },
      { id: 'im_9', name: 'Protocolo Legião de Ferro (Ultimate)', mechanic: 'ultimate', damage: 128, range: 22, cooldown: 16.0, energyCost: 58, color: 0x38bdf8 },
      { id: 'im_10', name: 'Laser Orbital Stark', mechanic: 'sniper_pierce', damage: 68, range: 44, pierce: true, cooldown: 7.5, energyCost: 24, color: 0xef4444 }
    ]
  },
  {
    id: 'goku',
    name: 'Son Goku',
    universe: 'Dragon Ball',
    unlockedByDefault: true,
    unlockCost: 0,
    canFly: true,
    specialEntry: 'hover',
    combatStyle: 'Artes Marciais Saiyajin & Domínio de Ki',
    description:
      'Guerreiro Saiyajin criado na Terra que transcendeu os limites mortais, dominando Kamehameha, Teletransporte, Genki Dama, Super Saiyajin e o Instinto Superior.',
    stats: { hp: 680, energy: 140, speed: 96, strength: 97, defense: 86 },
    visual: {
      primaryColor: 0xf97316,
      secondaryColor: 0x1d4ed8,
      accentColor: 0x38bdf8,
      skinColor: 0xf1c27d,
      hairColor: 0x111827,
      hairStyle: 'saiyan',
      bareArms: true,
      auraColor: 0x38bdf8,
      scale: 1.02,
      bulk: 1.05
    },
    transformations: [
      { name: 'Super Saiyajin', multiplier: 1.4, hairColor: 0xfacc15, auraColor: 0xfacc15 },
      { name: 'Super Saiyajin Blue', multiplier: 1.65, hairColor: 0x38bdf8, auraColor: 0x06b6d4 },
      { name: 'Instinto Superior Completo', multiplier: 1.95, hairColor: 0xe2e8f0, auraColor: 0xf8fafc }
    ],
    skills: [
      { id: 'gk_1', name: 'Rajada de Ki', mechanic: 'rapid_barrage', damage: 40, range: 26, count: 6, cooldown: 2.0, energyCost: 11, color: 0xfacc15 },
      { id: 'gk_2', name: 'Kamehameha', mechanic: 'beam', damage: 68, range: 32, width: 0.95, duration: 1.0, cooldown: 5.8, energyCost: 25, color: 0x38bdf8 },
      { id: 'gk_3', name: 'Teletransporte Kamehameha', mechanic: 'teleport_strike', damage: 52, range: 20, cooldown: 4.0, energyCost: 16, color: 0x38bdf8 },
      { id: 'gk_4', name: 'Punho do Dragão', mechanic: 'dash_assault', damage: 56, range: 15, cooldown: 4.8, energyCost: 18, color: 0xfacc15 },
      { id: 'gk_5', name: 'Combo Meteoro Saiyajin', mechanic: 'melee_flurry', damage: 50, range: 5, cooldown: 3.2, energyCost: 14, color: 0xf97316 },
      { id: 'gk_6', name: 'Explosão Kaioken x20', mechanic: 'area_nova', damage: 62, range: 10, aoeRadius: 8.0, cooldown: 6.8, energyCost: 22, color: 0xef4444 },
      { id: 'gk_7', name: 'Taiyoken (Clarão Solar)', mechanic: 'explosion', damage: 46, range: 12, aoeRadius: 7.5, cooldown: 7.5, energyCost: 18, color: 0xfef08a },
      { id: 'gk_8', name: 'Foco Espiritual & Voo Ki', mechanic: 'regeneration', damage: 0, range: 4, cooldown: 11.0, energyCost: 18, color: 0x38bdf8 },
      { id: 'gk_9', name: 'Super Genki Dama (Ultimate)', mechanic: 'ultimate', damage: 138, range: 24, cooldown: 16.0, energyCost: 60, color: 0x38bdf8 },
      { id: 'gk_10', name: 'Kamehameha Divino Carregado', mechanic: 'charged_blast', damage: 82, range: 34, cooldown: 8.2, energyCost: 28, color: 0x60a5fa }
    ]
  },
  {
    id: 'superman',
    name: 'Superman',
    universe: 'DC',
    unlockedByDefault: true,
    unlockCost: 0,
    canFly: true,
    specialEntry: 'hover',
    combatStyle: 'Poder Kryptoniano & Supremacia Aérea',
    description:
      'Kal-El, o Último Filho de Krypton. Movido pela radiação de sóis amarelos e azuis, possui força colossal, velocidade da luz, visão de calor e sopro congelante.',
    stats: { hp: 720, energy: 125, speed: 97, strength: 99, defense: 96 },
    visual: {
      primaryColor: 0x1d4ed8,
      secondaryColor: 0xdc2626,
      accentColor: 0xef4444,
      skinColor: 0xf5cba7,
      hairColor: 0x0f172a,
      hairStyle: 'short',
      cape: true,
      capeColor: 0xdc2626,
      emblem: 'diamond',
      auraColor: 0xfacc15,
      scale: 1.04,
      bulk: 1.12
    },
    transformations: [
      { name: 'Sobrecarga Solar Dourada', multiplier: 1.48, primaryColor: 0x2563eb, auraColor: 0xfacc15 },
      { name: 'Superman Prime One Million', multiplier: 1.88, primaryColor: 0xfacc15, hairColor: 0xfef08a, auraColor: 0xfef08a }
    ],
    skills: [
      { id: 'sm_1', name: 'Visão de Calor Kryptoniana', mechanic: 'beam', damage: 58, range: 32, width: 0.58, duration: 0.85, cooldown: 4.2, energyCost: 18, color: 0xef4444 },
      { id: 'sm_2', name: 'Investida Quebra-Barreira Sônica', mechanic: 'dash_assault', damage: 52, range: 16, cooldown: 3.5, energyCost: 14, color: 0xdc2626 },
      { id: 'sm_3', name: 'Sopro Glacial Ártico', mechanic: 'elemental_storm', damage: 46, range: 13, cooldown: 6.2, energyCost: 20, color: 0x38bdf8 },
      { id: 'sm_4', name: 'Palma Trovão Supersônica', mechanic: 'area_nova', damage: 60, range: 10, aoeRadius: 8.5, cooldown: 6.0, energyCost: 22, color: 0xfacc15 },
      { id: 'sm_5', name: 'Rajada de Socos na Velocidade da Luz', mechanic: 'melee_flurry', damage: 54, range: 5, cooldown: 3.3, energyCost: 15, color: 0xef4444 },
      { id: 'sm_6', name: 'Voo Orbital Kryptoniano', mechanic: 'flight_boost', damage: 22, range: 6, cooldown: 4.2, energyCost: 10, color: 0x38bdf8 },
      { id: 'sm_7', name: 'Aura Bioelétrica Invulnerável', mechanic: 'shield_barrier', damage: 28, range: 5, duration: 6.5, cooldown: 9.5, energyCost: 20, color: 0xfacc15 },
      { id: 'sm_8', name: 'Interceptação Instantânea', mechanic: 'teleport_strike', damage: 52, range: 20, cooldown: 4.8, energyCost: 18, color: 0xef4444 },
      { id: 'sm_9', name: 'Chama Solar (Solar Flare Ultimate)', mechanic: 'ultimate', damage: 136, range: 24, cooldown: 16.0, energyCost: 60, color: 0xfacc15 },
      { id: 'sm_10', name: 'Soco de Massa Infinita', mechanic: 'finisher', damage: 94, range: 8, cooldown: 9.0, energyCost: 34, color: 0xf59e0b }
    ]
  }
];

// ============================================================================
// REMAINING 87 CHARACTER DEFINITIONS TO COMPLETE THE 90-CHARACTER MULTIVERSE ROSTER
// ============================================================================
const ROSTER_BLUEPRINTS = [
  // --- MARVEL (19 more -> 20 total) ---
  { id: 'thor', name: 'Thor Odinson', universe: 'Marvel', archetype: 'paragon', canFly: true, unlocked: true, stats: [700, 130, 88, 96, 92], vis: { primaryColor: 0x1e293b, secondaryColor: 0x94a3b8, accentColor: 0x38bdf8, cape: true, capeColor: 0xdc2626, hairStyle: 'long', hairColor: 0xfacc15, weapon: 'hammer', glowEyes: true }, forms: [{ name: 'Rune King Thor', multiplier: 1.65, auraColor: 0x38bdf8 }], sigs: ['Raio do Mjolnir', 'Voo Tempestuoso', 'Tempestade de Asgard', 'Impacto do Trovão', 'Fúria Nórdica', 'Ascensão Bifrost', 'Égide de Odin', 'Salto Bifrost', 'Ira do Deus do Trovão', 'Golpe Destruidor de Mundos'] },
  { id: 'hulk', name: 'Hulk', universe: 'Marvel', archetype: 'brawler_titan', canFly: false, unlocked: true, stats: [820, 100, 78, 99, 95], vis: { primaryColor: 0x16a34a, secondaryColor: 0x3b0764, accentColor: 0x4ade80, skinColor: 0x22c55e, bareArms: true, scale: 1.24, bulk: 1.38 }, forms: [{ name: 'Hulk Quebra-Mundos', multiplier: 1.68, auraColor: 0x4ade80 }], sigs: ['Salto Gama', 'Esmagamento Furioso', 'Terremoto Gama', 'Arremesso de Rocha', 'Palma Sônica', 'Regeneração Gama', 'Pele Titânica', 'Cratera Sísmica', 'Fúria Quebra-Mundos', 'Hulk Esmaga Supremo'] },
  { id: 'spider_man', name: 'Homem-Aranha', universe: 'Marvel', archetype: 'shinobi_elemental', canFly: false, unlocked: true, stats: [560, 115, 98, 82, 78], vis: { primaryColor: 0xdc2626, secondaryColor: 0x1d4ed8, accentColor: 0xf8fafc, helmet: true, glowEyes: true, scale: 0.98 }, forms: [{ name: 'Traje Aranha de Ferro', multiplier: 1.42, primaryColor: 0xb91c1c, auraColor: 0xfacc15 }], sigs: ['Disparo de Teia', 'Impulso Acrobático', 'Rede Elétrica', 'Aranha-Drones', 'Sentido Aranha Instantâneo', 'Estilingue de Impacto', 'Granada de Teia', 'Combo Acrobático', 'Zona Máxima do Aranha', 'Finalização Teia Suprema'] },
  { id: 'captain_america', name: 'Capitão América', universe: 'Marvel', archetype: 'brawler_titan', canFly: false, unlocked: true, stats: [610, 105, 86, 85, 94], vis: { primaryColor: 0x1d4ed8, secondaryColor: 0xdc2626, accentColor: 0xf8fafc, helmet: true, weapon: 'shield', emblem: 'crest' }, forms: [{ name: 'Digno do Mjolnir', multiplier: 1.52, auraColor: 0x38bdf8 }], sigs: ['Investida com Escudo', 'Combo Tático', 'Impacto Vibranium', 'Arremesso Ricochete', 'Onda Cinética', 'Fôlego do Supersoldado', 'Guarda Vibranium', 'Zona de Comando', 'Avante Vingadores', 'Golpe Patriota Final'] },
  { id: 'doctor_strange', name: 'Doutor Estranho', universe: 'Marvel', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [560, 155, 84, 78, 80], vis: { primaryColor: 0x1e3a8a, secondaryColor: 0xdc2626, accentColor: 0xf59e0b, cape: true, capeColor: 0xdc2626, hairColor: 0x1f2937 }, forms: [{ name: 'Mago Supremo Astral', multiplier: 1.58, auraColor: 0xf59e0b }], sigs: ['Adagas de Raggadorr', 'Faixas de Cyttorak', 'Dimensão Espelhada', 'Raios de Balthakk', 'Portal Sling Ring', 'Escudo dos Serafins', 'Imagens de Ikonn', 'Olho de Agamotto', 'Julgamento de Vishanti', 'Sol de Hoggoth'] },
  { id: 'scarlet_witch', name: 'Feiticeira Escarlate', universe: 'Marvel', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [550, 160, 85, 82, 76], vis: { primaryColor: 0x991b1b, secondaryColor: 0x450a0a, accentColor: 0xf43f5e, cape: true, capeColor: 0x7f1d1d, hairStyle: 'long', hairColor: 0x7c2d12, glowEyes: true }, forms: [{ name: 'Avatar da Magia do Caos', multiplier: 1.68, auraColor: 0xf43f5e }], sigs: ['Esfera Hex', 'Colapso Telecinético', 'Reescrita da Realidade', 'Feixe do Caos', 'Passo Carmesim', 'Barreira Hex', 'Ecos do Darkhold', 'Restauração Caótica', 'Sem Mais Inimigos', 'Implosão Escarlate'] },
  { id: 'wolverine', name: 'Wolverine', universe: 'Marvel', archetype: 'swordsman', canFly: false, unlocked: false, stats: [680, 100, 90, 89, 93], vis: { primaryColor: 0xfacc15, secondaryColor: 0x1e3a8a, accentColor: 0xe2e8f0, hairStyle: 'cowl', bareArms: true, weapon: 'katana', bulk: 1.08 }, forms: [{ name: 'Fúria Berserker X', multiplier: 1.48, auraColor: 0xef4444 }], sigs: ['Onda de Adamantium', 'Bote Selvagem', 'Fúria de Garras', 'Emboscada Carcaju', 'Tornado Cortante', 'Cortes Cruzados', 'Postura Indestrutível', 'Rasgo Letal', 'Massacre Berserker', 'Execução Adamantium'] },
  { id: 'black_panther', name: 'Pantera Negra', universe: 'Marvel', archetype: 'swordsman', canFly: false, unlocked: false, stats: [620, 115, 95, 87, 91], vis: { primaryColor: 0x111827, secondaryColor: 0x334155, accentColor: 0x38bdf8, helmet: true, hairStyle: 'cowl', metallic: true }, forms: [{ name: 'Sobrecarga Cinética de Bast', multiplier: 1.5, auraColor: 0x38bdf8 }], sigs: ['Lâmina de Energia', 'Bote de Wakanda', 'Garras de Vibranium', 'Salto das Sombras', 'Pulso Cinético', 'Adagas Kimoyo', 'Traje Absorvedor', 'Totem de Bast', 'Fúria do Rei de Wakanda', 'Garras Reais'] },
  { id: 'deadpool', name: 'Deadpool', universe: 'Marvel', archetype: 'swordsman', canFly: false, unlocked: false, stats: [650, 110, 92, 84, 86], vis: { primaryColor: 0xdc2626, secondaryColor: 0x111827, accentColor: 0xf8fafc, helmet: true, weapon: 'katana' }, sigs: ['Tiro Duplo', 'Slide Mercenário', 'Combo Katanas', 'Teleporte Quebra-4ª-Parede', 'Granada Festa', 'Chuva de Balas', 'Fator Regenerativo Louco', 'Armadilha Explosiva', 'Show Mercenário Supremo', 'Golpe Chimichanga'] },
  { id: 'captain_marvel', name: 'Capitã Marvel', universe: 'Marvel', archetype: 'paragon', canFly: true, unlocked: false, stats: [670, 145, 95, 93, 90], vis: { primaryColor: 0x1d4ed8, secondaryColor: 0xdc2626, accentColor: 0xfacc15, hairStyle: 'short', hairColor: 0xfacc15, glowEyes: true, emblem: 'crest' }, forms: [{ name: 'Forma Binária Cósmica', multiplier: 1.65, hairColor: 0xfef08a, auraColor: 0xfacc15 }], sigs: ['Raio de Fótons', 'Cometa Binário', 'Chama Estelar', 'Nova Fotônica', 'Combo Cósmico', 'Voo Hiperespacial', 'Escudo de Energia', 'Salto de Luz', 'Supernova Binária', 'Impacto Estelar'] },
  { id: 'ghost_rider', name: 'Motoqueiro Fantasma', universe: 'Marvel', archetype: 'mystic_cosmic', canFly: false, unlocked: false, stats: [660, 130, 86, 91, 90], vis: { primaryColor: 0x111827, secondaryColor: 0x374151, accentColor: 0xf97316, skinColor: 0xfef08a, hairStyle: 'spiky', hairColor: 0xf97316, hairEmissive: 0xf97316, glowEyes: true }, forms: [{ name: 'Zarathos Desperto', multiplier: 1.6, auraColor: 0xf97316 }], sigs: ['Bola de Fogo Infernal', 'Vórtice de Correntes', 'Chamas do Inferno', 'Sopro de Zarathos', 'Passo das Cinzas', 'Círculo de Fogo', 'Espíritos Vingadores', 'Pacto Imortal', 'Olhar da Penitência', 'Sentença Infernal'] },
  { id: 'venom', name: 'Venom', universe: 'Marvel', archetype: 'brawler_titan', canFly: false, unlocked: false, stats: [700, 105, 88, 92, 89], vis: { primaryColor: 0x0f172a, secondaryColor: 0x1e293b, accentColor: 0xf8fafc, helmet: true, glowEyes: true, scale: 1.14, bulk: 1.24 }, forms: [{ name: 'Rei das Trevas Simbionte', multiplier: 1.55, wings: true, auraColor: 0xe2e8f0 }], sigs: ['Bote Simbionte', 'Fúria de Tentáculos', 'Erupção Negra', 'Lança de Biomassa', 'Explosão Parasitária', 'Regeneração Simbionte', 'Carapaça Viva', 'Poço de Piche', 'Nós Somos Venom', 'Devorador Letal'] },
  { id: 'magneto', name: 'Magneto', universe: 'Marvel', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [590, 150, 84, 88, 88], vis: { primaryColor: 0x991b1b, secondaryColor: 0x4c1d95, accentColor: 0x38bdf8, cape: true, helmet: true, metallic: true }, sigs: ['Estilhaço Metálico', 'Campo Gravitacional Magnético', 'Tempestade de Ferro', 'Canhão Eletromagnético', 'Levitação Polar', 'Escudo Magnético', 'Sentinelas Reprogramados', 'Pulso Polar', 'Inversão dos Polos da Terra', 'Esfera de Metal Comprimido'] },
  { id: 'storm', name: 'Tempestade', universe: 'Marvel', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [560, 145, 90, 80, 78], vis: { primaryColor: 0x1e293b, secondaryColor: 0xfacc15, accentColor: 0x38bdf8, cape: true, capeColor: 0x0f172a, hairStyle: 'long', hairColor: 0xf8fafc, glowEyes: true }, sigs: ['Relâmpago Guiado', 'Ciclone Atmosférico', 'Nevasca Ártica', 'Raio da Deusa', 'Corrente de Vento', 'Manto de Tufão', 'Elementais de Raio', 'Brisa Curativa', 'Furacão Planetário', 'Trovão Celestial'] },
  { id: 'silver_surfer', name: 'Surfista Prateado', universe: 'Marvel', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [680, 155, 99, 92, 92], vis: { primaryColor: 0xe2e8f0, secondaryColor: 0x94a3b8, accentColor: 0x38bdf8, skinColor: 0xe2e8f0, bald: true, metallic: true, glowEyes: true }, sigs: ['Pulso Cósmico', 'Poço Gravitacional', 'Dobra Espacial', 'Feixe do Poder Cósmico', 'Dobra Hiperluz', 'Pele Prateada', 'Ecos Astrais', 'Reconstrução Atômica', 'Arauto da Supernova', 'Explosão Galáctica'] },
  { id: 'jean_grey', name: 'Jean Grey (Fênix)', universe: 'Marvel', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [600, 165, 91, 90, 84], vis: { primaryColor: 0x15803d, secondaryColor: 0xfacc15, accentColor: 0xf97316, hairStyle: 'long', hairColor: 0xdc2626, wings: true, glowEyes: true }, forms: [{ name: 'Fênix Branca da Coroa', multiplier: 1.85, primaryColor: 0xf8fafc, auraColor: 0xfacc15 }], sigs: ['Chama Psíquica', 'Singularidade Mental', 'Fogo Cósmico', 'Raio da Fênix', 'Voo Telepático', 'Asas da Fênix', 'Avatares Flamejantes', 'Renascimento das Cinzas', 'Julgamento da Força Fênix', 'Pira Cósmica'] },
  { id: 'cyclops', name: 'Ciclope', universe: 'Marvel', archetype: 'blaster', canFly: false, unlocked: false, stats: [580, 130, 84, 82, 82], vis: { primaryColor: 0x1d4ed8, secondaryColor: 0xfacc15, accentColor: 0xef4444, glowEyes: true }, sigs: ['Disparo Óptico', 'Ricochete Óptico', 'Mega Feixe de Quartzo-Rubi', 'Recuo Tático', 'Varredura Explosiva', 'Guarda X-Men', 'Suporte Tático', 'Impulso Óptico', 'Sem Viseira Total', 'Raio Perfurante Rubi'] },
  { id: 'daredevil', name: 'Demolidor', universe: 'Marvel', archetype: 'swordsman', canFly: false, unlocked: false, stats: [570, 105, 93, 82, 82], vis: { primaryColor: 0x991b1b, secondaryColor: 0x7f1d1d, accentColor: 0xef4444, helmet: true, hairStyle: 'horns', weapon: 'staff' }, sigs: ['Arremesso de Bastão', 'Salto de Hell’s Kitchen', 'Combo Acrobático', 'Emboscada Radar', 'Giro de Bastão', 'Ricochete Duplo', 'Sentido Radar Defensivo', 'Zona Sonora', 'O Homem Sem Medo', 'Nocaute Acrobático'] },
  { id: 'blade', name: 'Blade', universe: 'Marvel', archetype: 'swordsman', canFly: false, unlocked: false, stats: [620, 110, 92, 88, 86], vis: { primaryColor: 0x111827, secondaryColor: 0x7f1d1d, accentColor: 0xef4444, cape: true, capeColor: 0x111827, weapon: 'katana', skinColor: 0x5c3a21 }, sigs: ['Glaive de Prata', 'Avanço Daywalker', 'Dança Caça-Vampiros', 'Corte Sombrio', 'Estaca Explosiva', 'Rajada UV', 'Guarda de Titânio', 'Armadilha Solar', 'Crepúsculo Carmesim', 'Decapitação Solar'] },

  // --- DC (19 more -> 20 total) ---
  { id: 'batman', name: 'Batman', universe: 'DC', archetype: 'shinobi_elemental', canFly: false, unlocked: true, stats: [590, 115, 91, 84, 90], vis: { primaryColor: 0x1e293b, secondaryColor: 0x0f172a, accentColor: 0xfacc15, cape: true, capeColor: 0x090d16, helmet: true, hairStyle: 'cowl', emblem: 'crest' }, forms: [{ name: 'Armadura Hellbat', multiplier: 1.62, primaryColor: 0x0f172a, auraColor: 0xef4444 }], sigs: ['Chuva de Batarangs', 'Arpéu Tático', 'Bomba de Gás Criogênico', 'Enxame de Morcegos', 'Bomba de Fumaça', 'Batarang Explosivo', 'Gel Explosivo', 'Artes Marciais de Gotham', 'Protocolo Cavaleiro das Trevas', 'Queda do Morcego'] },
  { id: 'wonder_woman', name: 'Mulher-Maravilha', universe: 'DC', archetype: 'swordsman', canFly: true, unlocked: true, stats: [690, 125, 94, 95, 94], vis: { primaryColor: 0xb91c1c, secondaryColor: 0xfacc15, accentColor: 0xfbbf24, hairStyle: 'long', hairColor: 0x111827, weapon: 'sword' }, forms: [{ name: 'Modo Deusa da Guerra', multiplier: 1.58, auraColor: 0xfacc15 }], sigs: ['Onda da Espada de Atena', 'Investida Amazona', 'Fúria de Themyscira', 'Laço da Verdade', 'Choque dos Braceletes', 'Golpes Olímpicos', 'Égide de Zeus', 'Bênção de Hera', 'Ira do Olimpo', 'Julgamento de Atena'] },
  { id: 'flash', name: 'The Flash (Barry Allen)', universe: 'DC', archetype: 'martial_ki', canFly: false, unlocked: true, stats: [570, 135, 100, 84, 80], vis: { primaryColor: 0xdc2626, secondaryColor: 0xfacc15, accentColor: 0xfacc15, helmet: true, glowEyes: true }, forms: [{ name: 'Avatar da Força de Aceleração', multiplier: 1.62, auraColor: 0x38bdf8 }], sigs: ['Relâmpago Arremessado', 'Mil Socos por Segundo', 'Deslocamento de Fase', 'Feixe Elétrico', 'Corrida Supersônica', 'Vórtice de Tornado', 'Metabolismo Acelerado', 'Soco Supersônico', 'Corrida Além do Tempo', 'Soco de Massa Infinita'] },
  { id: 'aquaman', name: 'Aquaman', universe: 'DC', archetype: 'swordsman', canFly: false, unlocked: false, stats: [660, 120, 88, 91, 90], vis: { primaryColor: 0xf59e0b, secondaryColor: 0x15803d, accentColor: 0x38bdf8, hairStyle: 'long', hairColor: 0xeab308, weapon: 'staff' }, sigs: ['Jato Abissal', 'Investida de Atlântida', 'Combo do Tridente', 'Salto das Marés', 'Maremoto Real', 'Lanças de Água', 'Armadura Atlante', 'Redemoinho de Poseidon', 'Fúria dos Sete Mares', 'Empalamento Real'] },
  { id: 'green_lantern', name: 'Lanterna Verde (Hal Jordan)', universe: 'DC', archetype: 'blaster', canFly: true, unlocked: false, stats: [620, 145, 91, 88, 88], vis: { primaryColor: 0x15803d, secondaryColor: 0x111827, accentColor: 0x22c55e, glowEyes: true, emblem: 'core' }, forms: [{ name: 'Força de Vontade Ion', multiplier: 1.58, auraColor: 0x22c55e }], sigs: ['Disparo Esmeralda', 'Caças de Construto', 'Canhão de Oa', 'Aríete Esmeralda', 'Mina de Luz Sólida', 'Domo Protetor', 'Torretas de Construto', 'Voo Espacial de Oa', 'Juramento dos Lanternas', 'Martelo Gigante de Vontade'] },
  { id: 'cyborg', name: 'Ciborgue', universe: 'DC', archetype: 'blaster', canFly: true, unlocked: false, stats: [640, 135, 84, 88, 92], vis: { primaryColor: 0xcbd5e1, secondaryColor: 0x334155, accentColor: 0xef4444, metallic: true, armorChest: true, emblem: 'reactor' }, sigs: ['Canhão Sônico Branco', 'Mísseis Apokolips', 'Mega Canhão Tecno', 'Propulsor Tubo de Explosão', 'Granada Sônica', 'Firewall Quântico', 'Drones Caixa Materna', 'Modo Jato', 'Sobrecarga do Tubo de Explosão', 'Laser Orbital da Torre'] },
  { id: 'shazam', name: 'Shazam', universe: 'DC', archetype: 'paragon', canFly: true, unlocked: false, stats: [690, 140, 94, 95, 92], vis: { primaryColor: 0xdc2626, secondaryColor: 0xfacc15, accentColor: 0xfef08a, cape: true, capeColor: 0xf8fafc, emblem: 'crest', glowEyes: true }, sigs: ['Raio de Zeus', 'Voo de Mercúrio', 'Tempestade de Salomão', 'Trovão de Hércules', 'Punhos de Aquiles', 'Ascensão Relâmpago', 'Vigor de Atlas', 'Queda do Trovão', 'SHAZAM! Relâmpago Divino', 'Punho de Zeus'] },
  { id: 'black_adam', name: 'Adão Negro', universe: 'DC', archetype: 'paragon', canFly: true, unlocked: false, stats: [700, 140, 94, 96, 93], vis: { primaryColor: 0x111827, secondaryColor: 0xfacc15, accentColor: 0xfacc15, cape: true, capeColor: 0x1e293b, emblem: 'crest', glowEyes: true }, sigs: ['Relâmpago de Aton', 'Investida de Kahndaq', 'Tempestade Dourada', 'Choque Imperial', 'Massacre de Mehen', 'Levitação Real', 'Escudo de Shu', 'Trovoar Instantâneo', 'Ira dos Deuses Egípcios', 'Execução de Kahndaq'] },
  { id: 'martian_manhunter', name: 'Caçador de Marte', universe: 'DC', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [680, 145, 92, 93, 90], vis: { primaryColor: 0x1e3a8a, secondaryColor: 0xdc2626, accentColor: 0x22c55e, skinColor: 0x16a34a, cape: true, capeColor: 0x1e3a8a, bald: true, glowEyes: true }, sigs: ['Raio Marciano', 'Pressão Telepática', 'Intangibilidade Dimensional', 'Visão Marciana', 'Fase Fantasma', 'Densidade Máxima', 'Projeções Psíquicas', 'Regeneração Celular', 'Assalto Psíquico Global', 'Golpe Metamórfico'] },
  { id: 'supergirl', name: 'Supergirl', universe: 'DC', archetype: 'paragon', canFly: true, unlocked: false, stats: [670, 130, 96, 94, 90], vis: { primaryColor: 0x2563eb, secondaryColor: 0xdc2626, accentColor: 0xef4444, cape: true, capeColor: 0xdc2626, hairStyle: 'long', hairColor: 0xfacc15, emblem: 'diamond' }, sigs: ['Visão Solar', 'Voo Supersônico', 'Vórtice Congelante', 'Onda de Argo', 'Combo Kryptoniano', 'Órbita Alta', 'Aura Solar', 'Interceptação Aérea', 'Explosão Solar de Kara', 'Impacto Kryptoniano'] },
  { id: 'nightwing', name: 'Asa Noturna', universe: 'DC', archetype: 'swordsman', canFly: false, unlocked: false, stats: [570, 110, 94, 82, 82], vis: { primaryColor: 0x0f172a, secondaryColor: 0x0284c7, accentColor: 0x38bdf8, emblem: 'crest', weapon: 'staff' }, sigs: ['Wing-Ding Elétrico', 'Salto Trapezista', 'Combo Bastões Escrima', 'Acrobacia Blüdhaven', 'Choque no Solo', 'Dardos Táticos', 'Guarda Acrobática', 'Campo de Choque', 'Tempestade Escrima', 'Queda Acrobática'] },
  { id: 'zatanna', name: 'Zatanna', universe: 'DC', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [540, 160, 86, 78, 76], vis: { primaryColor: 0x111827, secondaryColor: 0xf8fafc, accentColor: 0x38bdf8, hairStyle: 'long', hairColor: 0x0f172a }, sigs: ['!ogof ed aloB', '!edadivarg a atrevnI', '!lanoisnemid adneF', '!onacra oiaR', '!etroperelT', '!ocigám oducsE', '!seõsuli ed wohS', '!aruc ed oçitieF', '!osrevitlum oogonapA', '!lanif oçitieF'] },
  { id: 'doctor_fate', name: 'Senhor Destino', universe: 'DC', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [630, 165, 88, 86, 90], vis: { primaryColor: 0x1d4ed8, secondaryColor: 0xfacc15, accentColor: 0xfacc15, cape: true, capeColor: 0xfacc15, helmet: true, metallic: true, glowEyes: true }, sigs: ['Ankh de Nabu', 'Ordem Gravitacional', 'Torre do Destino', 'Raio dos Senhores da Ordem', 'Passo Astral', 'Ankh Protetor', 'Sentinelas Dourados', 'Restauração da Ordem', 'Julgamento Supremo de Nabu', 'Selo Dourado'] },
  { id: 'red_hood', name: 'Capuz Vermelho', universe: 'DC', archetype: 'blaster', canFly: false, unlocked: false, stats: [600, 115, 89, 85, 85], vis: { primaryColor: 0x334155, secondaryColor: 0x78350f, accentColor: 0xdc2626, helmet: true, faceplateColor: 0xdc2626 }, sigs: ['Disparo Duplo', 'Rajada Automática', 'Tiro Incendiário', 'Investida Tática', 'Granada C4', 'Colete Blindado', 'Drones de Gotham', 'Salto com Arpéu', 'Arsenal Completo Anti-Herói', 'Tiro de Misericórdia'] },
  { id: 'deathstroke', name: 'Exterminador', universe: 'DC', archetype: 'swordsman', canFly: false, unlocked: false, stats: [650, 115, 92, 90, 91], vis: { primaryColor: 0x1e293b, secondaryColor: 0xf97316, accentColor: 0xf97316, helmet: true, faceplateColor: 0xf97316, weapon: 'sword', metallic: true }, sigs: ['Onda de Promécio', 'Corte Tático', 'Lâmina Mercenária', 'Emboscada Letal', 'Granada Flashbang', 'Rajada de Rifle', 'Armadura de Promécio', 'Zona de Caça', 'Contrato Cumprido', 'Execução Exterminadora'] },
  { id: 'lobo', name: 'Lobo', universe: 'DC', archetype: 'brawler_titan', canFly: false, unlocked: false, stats: [740, 110, 86, 95, 94], vis: { primaryColor: 0x111827, secondaryColor: 0x475569, accentColor: 0xef4444, skinColor: 0xe2e8f0, hairStyle: 'long', hairColor: 0x0f172a, bulk: 1.2 }, sigs: ['Investida Czarniana', 'Surra de Gancho', 'Cratera Espacial', 'Tiro de Escopeta', 'Bomba Fragmentação', 'Regeneração de Uma Gota', 'Couro Czarniano', 'Corrente Giratória', 'Maioral do Universo', 'Gancho Esmagador'] },
  { id: 'blue_beetle', name: 'Besouro Azul', universe: 'DC', archetype: 'blaster', canFly: true, unlocked: false, stats: [610, 135, 92, 86, 88], vis: { primaryColor: 0x0284c7, secondaryColor: 0x0f172a, accentColor: 0x38bdf8, helmet: true, wings: true, metallic: true }, sigs: ['Canhão de Plasma Khaji Da', 'Mísseis Escaravelho', 'Raio Tecnológico Reach', 'Voo Rasante', 'Pulso Sônico', 'Carapaça Alienígena', 'Lâminas Orbitais', 'Asas do Escaravelho', 'Protocolo Exterminador Reach', 'Canhão Perfurante'] },
  { id: 'raven', name: 'Ravena', universe: 'DC', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [560, 160, 88, 84, 80], vis: { primaryColor: 0x1e1b4b, secondaryColor: 0x0f172a, accentColor: 0xf43f5e, cape: true, capeColor: 0x1e1b4b, glowEyes: true }, forms: [{ name: 'Filha de Trigon Desperta', multiplier: 1.65, auraColor: 0xef4444 }], sigs: ['Corvo das Sombras', 'Poço de Azarath', 'Fenda de Trigon', 'Raio de Alma Negra', 'Passo das Sombras', 'Manto de Azarath', 'Familiares Sombrios', 'Empatia Curativa', 'Azarath Metrion Zinthos', 'Prisão Escura'] },
  { id: 'starfire', name: 'Estelar', universe: 'DC', archetype: 'blaster', canFly: true, unlocked: false, stats: [620, 140, 93, 88, 84], vis: { primaryColor: 0xbe185d, secondaryColor: 0x94a3b8, accentColor: 0x22c55e, skinColor: 0xfb923c, hairStyle: 'long', hairColor: 0xe11d48, glowEyes: true }, sigs: ['Starbolt', 'Chuva Tamaraniana', 'Feixe Esmeralda', 'Cometa Estelar', 'Explosão Ultravioleta', 'Aura Estelar', 'Orbes Solares', 'Voo de Tamaran', 'Supernova de Tamaran', 'Lança Solar'] },

  // --- NARUTO (10 total) ---
  { id: 'naruto', name: 'Naruto Uzumaki', universe: 'Naruto', archetype: 'shinobi_elemental', canFly: true, unlocked: true, stats: [670, 150, 95, 93, 88], vis: { primaryColor: 0xf97316, secondaryColor: 0x111827, accentColor: 0xfacc15, hairStyle: 'spiky', hairColor: 0xfacc15 }, forms: [{ name: 'Modo Sábio dos Seis Caminhos', multiplier: 1.55, primaryColor: 0xfacc15, auraColor: 0xfacc15 }, { name: 'Modo Baryon Kurama', multiplier: 1.9, primaryColor: 0xef4444, auraColor: 0xf97316 }], sigs: ['Shuriken de Chakra', 'Investida Rasengan', 'Rasenshuriken', 'Clones das Sombras', 'Cintilação Amarela', 'Odama Rasengan', 'Bomba Bijuu', 'Taijutsu do Sapo', 'Arte Sábia: Ultra Rasenshuriken', 'Rasengan Planetário'] },
  { id: 'sasuke', name: 'Sasuke Uchiha', universe: 'Naruto', archetype: 'swordsman', canFly: false, unlocked: true, stats: [630, 145, 96, 91, 85], vis: { primaryColor: 0x1e293b, secondaryColor: 0x312e81, accentColor: 0x38bdf8, hairStyle: 'spiky', hairColor: 0x0f172a, weapon: 'katana', cape: true, capeColor: 0x1e293b }, forms: [{ name: 'Susanoo Perfeito Rinnegan', multiplier: 1.65, auraColor: 0x60a5fa }], sigs: ['Chidori Senbon', 'Investida Chidori', 'Espada Kusanagi', 'Amenotejikara (Troca)', 'Amaterasu Negro', 'Bola de Fogo Suprema', 'Costelas do Susanoo', 'Chibaku Tensei', 'Flecha de Indra', 'Kirin Trovão Celestial'] },
  { id: 'kakashi', name: 'Kakashi Hatake', universe: 'Naruto', archetype: 'shinobi_elemental', canFly: false, unlocked: false, stats: [600, 130, 93, 86, 84], vis: { primaryColor: 0x166534, secondaryColor: 0x1e293b, accentColor: 0x38bdf8, hairStyle: 'spiky', hairColor: 0xe2e8f0 }, forms: [{ name: 'Mangekyou Duplo Susanoo', multiplier: 1.6, auraColor: 0x38bdf8 }], sigs: ['Kunai Relâmpago', 'Raikiri (Corte Relâmpago)', 'Dragão de Água', 'Matilha Ninja', 'Passo Silencioso', 'Kamui Shuriken', 'Parede de Terra', 'Mil Anos de Combate', 'Kamui Raikiri Supremo', 'Execução ANBU'] },
  { id: 'itachi', name: 'Itachi Uchiha', universe: 'Naruto', archetype: 'mystic_cosmic', canFly: false, unlocked: false, stats: [580, 145, 94, 86, 84], vis: { primaryColor: 0x111827, secondaryColor: 0x991b1b, accentColor: 0xef4444, cape: true, capeColor: 0x111827, hairStyle: 'long', hairColor: 0x0f172a, glowEyes: true }, forms: [{ name: 'Susanoo Espada Totsuka', multiplier: 1.58, auraColor: 0xf97316 }], sigs: ['Shuriken de Fogo', 'Tsukuyomi Gravitacional', 'Chamas Amaterasu', 'Yasaka Magatama', 'Dispersão em Corvos', 'Espelho de Yata', 'Clones de Corvos', 'Izanami', 'Selamento da Espada Totsuka', 'Explosão do Clone'] },
  { id: 'minato', name: 'Minato Namikaze', universe: 'Naruto', archetype: 'shinobi_elemental', canFly: false, unlocked: false, stats: [610, 140, 100, 88, 82], vis: { primaryColor: 0xf8fafc, secondaryColor: 0x1d4ed8, accentColor: 0xfacc15, cape: true, capeColor: 0xf8fafc, hairStyle: 'spiky', hairColor: 0xfacc15 }, forms: [{ name: 'Modo Chakra Kurama', multiplier: 1.58, auraColor: 0xfacc15 }], sigs: ['Kunais Hiraishin', 'Rasengan Relâmpago', 'Vórtice Espaço-Tempo', 'Clones do Quarto Hokage', 'Deus Voador do Trovão Nível 2', 'Rasengan Supremo', 'Selo Ceifeiro', 'Combo Relâmpago Amarelo', 'Dança Uivante do Trovão', 'Hiraishin Final'] },
  { id: 'gaara', name: 'Gaara do Deserto', universe: 'Naruto', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [620, 145, 82, 86, 96], vis: { primaryColor: 0x7f1d1d, secondaryColor: 0xd6d3d1, accentColor: 0xd97706, hairStyle: 'short', hairColor: 0xb91c1c }, sigs: ['Balas de Areia', 'Caixão de Areia', 'Tempestade do Deserto', 'Lança de Shukaku', 'Nuvem de Areia', 'Defesa Absoluta', 'Olhos de Areia', 'Armadura Mineral', 'Mausoléu do Grande Deserto', 'Funeral de Areia Imperial'] },
  { id: 'might_guy', name: 'Might Guy', universe: 'Naruto', archetype: 'martial_ki', canFly: false, unlocked: false, stats: [660, 120, 98, 97, 84], vis: { primaryColor: 0x16a34a, secondaryColor: 0xf97316, accentColor: 0xef4444, hairStyle: 'short', hairColor: 0x0f172a }, forms: [{ name: 'Oitavo Portão da Morte', multiplier: 1.95, auraColor: 0xdc2626 }], sigs: ['Soco de Vácuo', 'Pavão da Manhã', 'Passo Dinâmico', 'Tigre do Meio-Dia', 'Entrada Dinâmica', 'Explosão de Vapor', 'Força da Juventude', 'Elefante do Anoitecer', 'Gai Noturno (Night Guy)', 'Lótus Oculta Suprema'] },
  { id: 'rock_lee', name: 'Rock Lee', universe: 'Naruto', archetype: 'martial_ki', canFly: false, unlocked: false, stats: [610, 110, 97, 90, 82], vis: { primaryColor: 0x16a34a, secondaryColor: 0xf97316, accentColor: 0x22c55e, hairStyle: 'short', hairColor: 0x0f172a }, forms: [{ name: 'Sexto Portão da Visão', multiplier: 1.55, auraColor: 0x22c55e }], sigs: ['Onda de Chute', 'Furacão da Folha', 'Velocidade Sem Pesos', 'Soco Vendaval', 'Lótus Primária', 'Abertura dos Portões', 'Fôlego Ninja', 'Punho Embriagado', 'Lótus Oculta Total', 'Queda do Falcão'] },
  { id: 'pain', name: 'Pain (Nagato)', universe: 'Naruto', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [650, 155, 88, 91, 90], vis: { primaryColor: 0x111827, secondaryColor: 0x991b1b, accentColor: 0xf97316, cape: true, capeColor: 0x111827, hairStyle: 'spiky', hairColor: 0xf97316 }, sigs: ['Receptores Negros', 'Bansho Tenin (Atração)', 'Chibaku Tensei', 'Canhão Caminho Asura', 'Salto Rinnegan', 'Preta Absorção', 'Seis Caminhos de Pain', 'Caminho Naraka', 'Shinra Tensei Devastador', 'Devastação Planetária'] },
  { id: 'obito', name: 'Obito Uchiha', universe: 'Naruto', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [660, 150, 90, 91, 92], vis: { primaryColor: 0x1e293b, secondaryColor: 0xf97316, accentColor: 0xef4444, helmet: true, faceplateColor: 0xf97316 }, forms: [{ name: 'Jinchuuriki do Dez-Caudas', multiplier: 1.75, primaryColor: 0xf8fafc, auraColor: 0xef4444 }], sigs: ['Esfera da Busca da Verdade', 'Vórtice Kamui', 'Dimensão do Kamui', 'Chamas Bakufu Ranbu', 'Intangibilidade Uchiha', 'Escudo Gudoudama', 'Estacas Mokuton', 'Células Hashirama', 'Espada Nunoboko Divina', 'Lança do Dez-Caudas'] },

  // --- ONE PIECE (10 total) ---
  { id: 'luffy', name: 'Monkey D. Luffy', universe: 'One Piece', archetype: 'brawler_titan', canFly: false, unlocked: true, stats: [680, 130, 94, 95, 90], vis: { primaryColor: 0xdc2626, secondaryColor: 0x1d4ed8, accentColor: 0xf8fafc, hairStyle: 'strawhat', bareArms: true }, forms: [{ name: 'Gear 4: Snakeman', multiplier: 1.48, auraColor: 0xef4444 }, { name: 'Gear 5: Deus do Sol Nika', multiplier: 1.88, primaryColor: 0xf8fafc, auraColor: 0xf8fafc }], sigs: ['Gomu Gomu no Rocket', 'Jet Gatling', 'Gigant Stamp', 'Red Roc Flamejante', 'Explosão de Haki do Rei', 'Tambores da Libertação', 'Balão de Borracha', 'Chão Elástico Nika', 'Bajrang Gun (Punho Divino)', 'King Kong Gun'] },
  { id: 'zoro', name: 'Roronoa Zoro', universe: 'One Piece', archetype: 'swordsman', canFly: false, unlocked: true, stats: [670, 120, 92, 96, 91], vis: { primaryColor: 0x166534, secondaryColor: 0x111827, accentColor: 0x22c55e, hairStyle: 'short', hairColor: 0x22c55e, weapon: 'katana' }, forms: [{ name: 'Rei do Inferno Ashura', multiplier: 1.62, auraColor: 0x22c55e }], sigs: ['Canhão de 1080 Libras', 'Shishi Sonson', 'Santoryu Oni Giri', 'Corte Purgatório', 'Tatsumaki (Tornado do Dragão)', 'Rengoku Onigiri', 'Haki do Armamento', 'Enma Chamas do Rei', 'Ashura: Lâminas do Rei do Inferno', 'Bilionésimo Mundo Triciliocosmo'] },
  { id: 'sanji', name: 'Vinsmoke Sanji', universe: 'One Piece', archetype: 'martial_ki', canFly: true, unlocked: false, stats: [630, 120, 97, 89, 88], vis: { primaryColor: 0x111827, secondaryColor: 0x1e293b, accentColor: 0x38bdf8, hairStyle: 'short', hairColor: 0xfacc15 }, forms: [{ name: 'Ifrit Jambe Chamas Azuis', multiplier: 1.56, auraColor: 0x38bdf8 }], sigs: ['Onda Diable', 'Combo Chutes Flamejantes', 'Sky Walk Instantâneo', 'Raio Térmico', 'Collier Strike', 'Poêle à Frire Spectre', 'Exoesqueleto Germa', 'Flambage Shot', 'Ifrit Jambe: Boeuf Burst', 'Concasser Celestial'] },
  { id: 'ace', name: 'Portgas D. Ace', universe: 'One Piece', archetype: 'blaster', canFly: false, unlocked: false, stats: [610, 140, 91, 88, 82], vis: { primaryColor: 0x111827, secondaryColor: 0xf97316, accentColor: 0xf97316, bareArms: true, hairStyle: 'short', hairColor: 0x0f172a }, sigs: ['Higan (Pistola de Fogo)', 'Vaga-lumes de Fogo', 'Hiken (Punho de Fogo)', 'Investida Logia', 'Pilar Enkai', 'Corpo Intangível de Chamas', 'Vórtice Hotarubi', 'Propulsão Flamejante', 'Dai Enkai: Entei (Imperador de Fogo)', 'Lança de São Elmo'] },
  { id: 'sabo', name: 'Sabo', universe: 'One Piece', archetype: 'martial_ki', canFly: false, unlocked: false, stats: [630, 135, 93, 90, 86], vis: { primaryColor: 0x1e3a8a, secondaryColor: 0x111827, accentColor: 0xf97316, hairStyle: 'short', hairColor: 0xfacc15, weapon: 'staff' }, sigs: ['Sopro Flamejante', 'Garra do Dragão', 'Passo Revolucionário', 'Punho de Fogo Real', 'Investida Ryusoken', 'Núcleo em Chamas', 'Fôlego Revolucionário', 'Cratera do Rei Chama', 'Imperador das Chamas Ryusoken', 'Bafo do Dragão'] },
  { id: 'law', name: 'Trafalgar Law', universe: 'One Piece', archetype: 'mystic_cosmic', canFly: false, unlocked: false, stats: [600, 150, 92, 87, 83], vis: { primaryColor: 0x1e293b, secondaryColor: 0xfacc15, accentColor: 0x38bdf8, weapon: 'katana' }, forms: [{ name: 'Ope Ope Despertada (K-Room)', multiplier: 1.58, auraColor: 0x38bdf8 }], sigs: ['Corte Amputação', 'ROOM Gravitacional', 'Takt Rochas Flutuantes', 'Gamma Knife', 'Shambles Teleporte', 'Curtain Antibalas', 'Bisturi Espacial', 'Cirurgia de Emergência', 'Puncture Wille (Despertar)', 'Shock Wille'] },
  { id: 'shanks', name: 'Shanks, o Ruivo', universe: 'One Piece', archetype: 'swordsman', canFly: false, unlocked: false, stats: [700, 145, 96, 98, 92], vis: { primaryColor: 0xf8fafc, secondaryColor: 0x111827, accentColor: 0xef4444, cape: true, capeColor: 0x0f172a, hairStyle: 'short', hairColor: 0xdc2626, weapon: 'sword' }, sigs: ['Onda de Gryphon', 'Salto do Imperador', 'Esgrima do Yonkou', 'Visão do Futuro', 'Pressão do Haki do Rei', 'Rajada Carmesim', 'Guarda Suprema', 'Domínio do Conquistador', 'Kamusari (Partida Divina)', 'Julgamento do Ruivo'] },
  { id: 'whitebeard', name: 'Barba Branca', universe: 'One Piece', archetype: 'brawler_titan', canFly: false, unlocked: false, stats: [800, 130, 80, 99, 95], vis: { primaryColor: 0xf8fafc, secondaryColor: 0xdc2626, accentColor: 0xe0f2fe, cape: true, capeColor: 0xf8fafc, weapon: 'staff', scale: 1.25, bulk: 1.25 }, sigs: ['Avanço Sísmico', 'Golpes de Murakumogiri', 'Terremoto Gura Gura', 'Onda de Choque Aérea', 'Ruptura Atmosférica', 'Vontade Inabalável', 'Esfera de Tremor', 'Inclinação dos Mares', 'Cataclismo Quebra-Ilhas', 'Soco Quebra-Céu'] },
  { id: 'blackbeard', name: 'Barba Negra', universe: 'One Piece', archetype: 'mystic_cosmic', canFly: false, unlocked: false, stats: [740, 145, 78, 94, 90], vis: { primaryColor: 0x111827, secondaryColor: 0x991b1b, accentColor: 0x1e1b4b, cape: true, capeColor: 0x090d16, hairStyle: 'long', bulk: 1.25 }, sigs: ['Esfera das Trevas', 'Kurouzu (Vórtice Negro)', 'Black Hole Yami Yami', 'Tremor Gura Roubado', 'Passo da Escuridão', 'Manto de Trevas', 'Libertação (Liberation)', 'Absorção Escura', 'Era das Trevas & Terremoto Duplo', 'Esmagamento Abissal'] },
  { id: 'yamato', name: 'Yamato', universe: 'One Piece', archetype: 'brawler_titan', canFly: false, unlocked: false, stats: [680, 130, 92, 92, 92], vis: { primaryColor: 0xf8fafc, secondaryColor: 0xdc2626, accentColor: 0x38bdf8, hairStyle: 'horns', hairColor: 0xf8fafc, weapon: 'staff' }, forms: [{ name: 'Forma Híbrida Okuchi no Makami', multiplier: 1.58, auraColor: 0x38bdf8 }], sigs: ['Investida Takeru', 'Combo Kanabo', 'Geada Divina', 'Nar镝 (Flecha Sonora)', 'Trovão Bagua', 'Vigor Oni', 'Espelho de Gelo', 'Nevasca de Wano', 'Raimei Hakke Divino', 'Sopro Glacial do Lobo'] },

  // --- DRAGON BALL (9 more -> 10 total) ---
  { id: 'vegeta', name: 'Vegeta', universe: 'Dragon Ball', archetype: 'martial_ki', canFly: true, unlocked: true, stats: [670, 140, 95, 96, 88], vis: { primaryColor: 0x1d4ed8, secondaryColor: 0xf8fafc, accentColor: 0xfacc15, hairStyle: 'saiyan', hairColor: 0x0f172a, armorChest: true, gloves: true }, forms: [{ name: 'Super Saiyajin Blue Evolução', multiplier: 1.68, hairColor: 0x2563eb, auraColor: 0x38bdf8 }, { name: 'Ultra Ego Destruidor', multiplier: 1.94, hairColor: 0x581c87, auraColor: 0xf43f5e }], sigs: ['Lucora Gun (Rajada Contínua)', 'Combo Orgulho Saiyajin', 'Impacto Final', 'Galick Ho', 'Investida Real', 'Explosão Final', 'Orgulho Indomável', 'Big Bang Attack', 'Final Flash Supremo', 'Hakai do Príncipe'] },
  { id: 'gohan', name: 'Son Gohan', universe: 'Dragon Ball', archetype: 'martial_ki', canFly: true, unlocked: false, stats: [670, 145, 94, 96, 88], vis: { primaryColor: 0x4c1d95, secondaryColor: 0xdc2626, accentColor: 0xfacc15, hairStyle: 'saiyan', hairColor: 0x0f172a }, forms: [{ name: 'Gohan Místico', multiplier: 1.5, auraColor: 0xf8fafc }, { name: 'Gohan Beast', multiplier: 1.92, hairColor: 0xe2e8f0, auraColor: 0xef4444 }], sigs: ['Esfera Masenko', 'Combo Fera', 'Salto Supersônico', 'Super Kamehameha', 'Voo Explosivo', 'Ruptura de Potencial', 'Concentração Kaioshin', 'Masenko Carregado', 'Makankosappo Beast', 'Golpe Finalizador Fera'] },
  { id: 'broly', name: 'Broly', universe: 'Dragon Ball', archetype: 'brawler_titan', canFly: true, unlocked: false, stats: [780, 150, 91, 100, 94], vis: { primaryColor: 0x166534, secondaryColor: 0x3b0764, accentColor: 0x22c55e, hairStyle: 'saiyan', hairColor: 0x0f172a, bareArms: true, scale: 1.18, bulk: 1.3 }, forms: [{ name: 'Super Saiyajin Lendário Full Power', multiplier: 1.92, hairColor: 0x4ade80, auraColor: 0x22c55e }], sigs: ['Aríete Selvagem', 'Esmagamento Brutal', 'Erupção Lendária', 'Eraser Cannon', 'Onda Gigante Ômega', 'Poder Crescente Infinito', 'Barreira Blaster', 'Pressão Berserker', 'Meteoro Gigante Ômega', 'Lariat Destruidor'] },
  { id: 'frieza', name: 'Freeza', universe: 'Dragon Ball', archetype: 'blaster', canFly: true, unlocked: false, stats: [650, 150, 96, 93, 88], vis: { primaryColor: 0xf8fafc, secondaryColor: 0x6b21a8, accentColor: 0xef4444, skinColor: 0xf8fafc, bald: true, glowEyes: true, scale: 0.96 }, forms: [{ name: 'Freeza Dourado', multiplier: 1.62, primaryColor: 0xfacc15, auraColor: 0xfacc15 }, { name: 'Black Freeza', multiplier: 1.95, primaryColor: 0x111827, auraColor: 0xf43f5e }], sigs: ['Raio da Morte', 'Chuva Imperador', 'Onda da Morte', 'Investida Tirana', 'Explosão Psicocinética', 'Barreira Imperial', 'Discos Perseguidores', 'Voo Imperial', 'Supernova Destruidora de Planetas', 'Raio Perfurante no Coração'] },
  { id: 'piccolo', name: 'Piccolo', universe: 'Dragon Ball', archetype: 'martial_ki', canFly: true, unlocked: false, stats: [660, 135, 90, 91, 93], vis: { primaryColor: 0x3b0764, secondaryColor: 0xf8fafc, accentColor: 0xfacc15, skinColor: 0x16a34a, cape: true, capeColor: 0xf8fafc, bald: true }, forms: [{ name: 'Orange Piccolo', multiplier: 1.78, primaryColor: 0xea580c, auraColor: 0xf97316 }], sigs: ['Masenko Namekusei', 'Braços Esticados', 'Contra-Teleporte', 'Makankosappo', 'Investida Demoníaca', 'Zona de Granadas Infernais', 'Regeneração Namekuseijin', 'Canhão de Luz', 'Explosão Colossal Orange', 'Punho Gigante Namek'] },
  { id: 'trunks', name: 'Trunks do Futuro', universe: 'Dragon Ball', archetype: 'swordsman', canFly: true, unlocked: false, stats: [640, 135, 93, 92, 86], vis: { primaryColor: 0x1d4ed8, secondaryColor: 0x1e293b, accentColor: 0xfacc15, hairStyle: 'short', hairColor: 0x60a5fa, weapon: 'sword' }, forms: [{ name: 'Super Saiyajin Rage', multiplier: 1.65, hairColor: 0xfacc15, auraColor: 0x38bdf8 }], sigs: ['Corte Brilhante', 'Avanço Capsule Corp', 'Dança da Espada Z', 'Teleporte Retalhador', 'Burning Attack', 'Rajada Buster', 'Guarda do Futuro', 'Fenda Temporal', 'Espada da Esperança (Genki)', 'Heat Dome Attack'] },
  { id: 'cell', name: 'Cell Perfeito', universe: 'Dragon Ball', archetype: 'martial_ki', canFly: true, unlocked: false, stats: [690, 140, 92, 93, 91], vis: { primaryColor: 0x15803d, secondaryColor: 0x111827, accentColor: 0xfacc15, helmet: true, hairStyle: 'horns', wings: true }, sigs: ['Raio Perfeito', 'Combo Bio-Androide', 'Teletransporte Roubado', 'Kamehameha Solar', 'Investida Perfeita', 'Barreira Perfeita', 'Regeneração Celular', 'Genki Absorvida', 'Kamehameha Destruidor do Sistema Solar', 'Absorção Suprema'] },
  { id: 'majin_buu', name: 'Majin Boo', universe: 'Dragon Ball', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [750, 145, 88, 92, 94], vis: { primaryColor: 0xf472b6, secondaryColor: 0xf8fafc, accentColor: 0xf43f5e, skinColor: 0xf9a8d4, cape: true, capeColor: 0x4c1d95, bulk: 1.2 }, sigs: ['Raio Transforma em Doce', 'Prisão de Goma', 'Grito Rasga-Dimensão', 'Kamehameha Rosa', 'Teleporte Kaioshin', 'Corpo Elástico', 'Clones Mini-Boo', 'Cura Mágica & Regeneração', 'Chuva de Extinção Humana', 'Esfera Destruidora Planetária'] },
  { id: 'jiren', name: 'Jiren, o Cinzento', universe: 'Dragon Ball', archetype: 'martial_ki', canFly: true, unlocked: false, stats: [750, 145, 97, 99, 96], vis: { primaryColor: 0xdc2626, secondaryColor: 0x111827, accentColor: 0xef4444, skinColor: 0xcbd5e1, bald: true, glowEyes: true, bulk: 1.18 }, forms: [{ name: 'Poder Total Incandescente', multiplier: 1.85, auraColor: 0xef4444 }], sigs: ['Impacto Invisível do Olhar', 'Rajada de Socos Infinitos', 'Passo Além da Velocidade', 'Onda de Calor Carmesim', 'Investida da Tropa do Orgulho', 'Muralha de Pressão', 'Meditação Absoluta', 'Power Impact', 'Ômega Heat Magnetron', 'Punho da Força Absoluta'] },

  // --- BOKU NO HERO ACADEMIA (10 total) ---
  { id: 'deku', name: 'Izuku Midoriya (Deku)', universe: 'Boku no Hero', archetype: 'martial_ki', canFly: true, unlocked: true, stats: [630, 130, 95, 93, 85], vis: { primaryColor: 0x0f766e, secondaryColor: 0x111827, accentColor: 0x22c55e, hairStyle: 'spiky', hairColor: 0x14532d }, forms: [{ name: 'One For All 100% Full Cowl', multiplier: 1.62, auraColor: 0x22c55e }, { name: 'Overdrive Gearshift', multiplier: 1.85, auraColor: 0x38bdf8 }], sigs: ['Delaware Smash Air Force', 'Manchester Smash Combo', 'Fa Jin + Chicote Negro', 'Detroit Smash Onda', 'Shoot Style Investida', 'Smokescreen & Impacto', 'Segundo Fôlego dos Portadores', 'St. Louis Smash Carregado', 'United States of World Smash', '1,000,000% Delaware Detroit Smash'] },
  { id: 'all_might', name: 'All Might', universe: 'Boku no Hero', archetype: 'brawler_titan', canFly: false, unlocked: false, stats: [740, 115, 94, 98, 92], vis: { primaryColor: 0x1d4ed8, secondaryColor: 0xdc2626, accentColor: 0xfacc15, hairStyle: 'horns', hairColor: 0xfacc15, scale: 1.16, bulk: 1.26 }, sigs: ['Carolina Smash', 'Missouri Smash', 'Oklahoma Smash Tornado', 'Pressão de Vento', 'Texas Smash Explosivo', 'Símbolo da Paz', 'Guarda Plus Ultra', 'Mudança Climática', 'United States of Smash!', 'Plus Ultra Finalizador'] },
  { id: 'bakugo', name: 'Katsuki Bakugo', universe: 'Boku no Hero', archetype: 'blaster', canFly: true, unlocked: true, stats: [610, 135, 95, 90, 82], vis: { primaryColor: 0x111827, secondaryColor: 0xf97316, accentColor: 0xf97316, hairStyle: 'spiky', hairColor: 0xfde047, gloves: true }, forms: [{ name: 'Cluster Despertar Explosivo', multiplier: 1.58, auraColor: 0xf97316 }], sigs: ['Stun Grenade', 'Rajada Cluster', 'AP Shot Auto-Cannon', 'Turbo Explosivo', 'Granada Bracer', 'Cortina de Explosão', 'Minas Terrestres', 'Voo por Propulsão', 'Howitzer Impact Cluster', 'AP Shot Perfurante'] },
  { id: 'todoroki', name: 'Shoto Todoroki', universe: 'Boku no Hero', archetype: 'shinobi_elemental', canFly: false, unlocked: false, stats: [620, 145, 88, 90, 88], vis: { primaryColor: 0x1e3a8a, secondaryColor: 0xf8fafc, accentColor: 0x38bdf8, hairStyle: 'short', hairColor: 0xdc2626 }, forms: [{ name: 'Fósforo (Chama Fria)', multiplier: 1.58, auraColor: 0x38bdf8 }], sigs: ['Estacas de Gelo', 'Deslize Glacial', 'Muralha Céu de Gelo & Fogo', 'Pilares Glaciais', 'Passo Térmico', 'Flashfreeze Heatwave', 'Onda Incandescente', 'Punho Fósforo', 'Grande Muralha Glacial Flamejante', 'Lança Zero Absoluto'] },
  { id: 'endeavor', name: 'Endeavor', universe: 'Boku no Hero', archetype: 'blaster', canFly: true, unlocked: false, stats: [680, 140, 88, 93, 88], vis: { primaryColor: 0x1e3a8a, secondaryColor: 0xf97316, accentColor: 0xf97316, hairStyle: 'spiky', hairColor: 0xdc2626, bulk: 1.15 }, sigs: ['Flashfire Fist', 'Hell Spider (Fios de Fogo)', 'Jet Burn Feixe', 'Voo Hellflame', 'Hell’s Curtain', 'Manto Incandescente', 'Colunas de Magma', 'Turbina Térmica', 'Prominence Burn!', 'Keraunos Lança de Fogo'] },
  { id: 'shigaraki', name: 'Tomura Shigaraki', universe: 'Boku no Hero', archetype: 'mystic_cosmic', canFly: false, unlocked: false, stats: [700, 145, 93, 94, 90], vis: { primaryColor: 0x111827, secondaryColor: 0x991b1b, accentColor: 0xef4444, cape: true, capeColor: 0x7f1d1d, hairStyle: 'long', hairColor: 0xe2e8f0 }, sigs: ['Canhão de Ar', 'Onda de Deterioração', 'Propagação Decay', 'Rivet Stab', 'Salto Super-Regenerativo', 'Muralha de Mãos', 'Tentáculos AFO', 'Super Regeneração', 'Deterioração Total da Cidade', 'Toque Desintegrador'] },
  { id: 'dabi', name: 'Dabi (Toya Todoroki)', universe: 'Boku no Hero', archetype: 'blaster', canFly: false, unlocked: false, stats: [560, 155, 88, 94, 72], vis: { primaryColor: 0x111827, secondaryColor: 0x334155, accentColor: 0x38bdf8, cape: true, capeColor: 0x0f172a, hairStyle: 'spiky', hairColor: 0xf8fafc }, sigs: ['Chama Azul', 'Rajada Crematória', 'Jet Burn Azul', 'Avanço Incinerador', 'Flashfire Cremation', 'Anel de Fogo Azul', 'Fagulhas Perseguidoras', 'Impulso Térmico', 'Prominence Burn Azul Suicida', 'Lança de 2000 Graus'] },
  { id: 'hawks', name: 'Hawks', universe: 'Boku no Hero', archetype: 'swordsman', canFly: true, unlocked: false, stats: [570, 125, 99, 83, 78], vis: { primaryColor: 0x78350f, secondaryColor: 0xfacc15, accentColor: 0xdc2626, wings: true, hairStyle: 'spiky', hairColor: 0xfacc15, weapon: 'katana' }, sigs: ['Pena Afiada', 'Mergulho do Falcão', 'Espadas Escarlates Duplas', 'Manobra Supersônica', 'Tempestade de Penas', 'Chuva Teleguiada', 'Escudo de Asas', 'Radar de Penas', 'Asas Ferozes: Impacto Carmesim', 'Corte na Velocidade do Som'] },
  { id: 'mirio', name: 'Mirio Togata (Lemillion)', universe: 'Boku no Hero', archetype: 'martial_ki', canFly: false, unlocked: false, stats: [640, 115, 94, 88, 90], vis: { primaryColor: 0xf8fafc, secondaryColor: 0x1d4ed8, accentColor: 0xfacc15, cape: true, capeColor: 0xdc2626, hairStyle: 'spiky', hairColor: 0xfacc15 }, sigs: ['Onda de Pressão', 'Blinder Touch Combo', 'Permeação Subterrânea', 'Soco Ejetado', 'Disparo Fantasma', 'Impacto Emergente', 'Postura Intangível', 'Gancho Lemillion', 'Phantom Menace!', 'POWERRR! Finalizador'] },
  { id: 'tokoyami', name: 'Fumikage Tokoyami', universe: 'Boku no Hero', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [600, 135, 90, 88, 85], vis: { primaryColor: 0x0f172a, secondaryColor: 0x1e1b4b, accentColor: 0xef4444, cape: true, capeColor: 0x090d16, glowEyes: true }, forms: [{ name: 'Dark Shadow Ragnarok', multiplier: 1.62, auraColor: 0x1e1b4b }], sigs: ['Garra Sombria', 'Abismo Negro', 'Noite Eterna', 'Investida Dark Shadow', 'Voo Anjo Negro', 'Manto Black Ankh', 'Sombra Autônoma', 'Recarga nas Trevas', 'Ragnarok: Flecha do Crepúsculo', 'Garras do Abismo'] },

  // --- JUJUTSU KAISEN (2) ---
  { id: 'gojo', name: 'Satoru Gojo', universe: 'Jujutsu Kaisen', archetype: 'mystic_cosmic', canFly: true, unlocked: true, stats: [680, 165, 98, 94, 98], vis: { primaryColor: 0x0f172a, secondaryColor: 0x1e293b, accentColor: 0x38bdf8, hairStyle: 'spiky', hairColor: 0xf8fafc, glowEyes: true }, forms: [{ name: 'Seis Olhos Despertar Ilimitado', multiplier: 1.72, auraColor: 0x38bdf8 }], sigs: ['Vermelho (Reversão)', 'Azul (Atração Infinita)', 'Expansão: Vazio Infinito', 'Feixe Amaldiçoado', 'Teleporte Ilimitado', 'Mugen (Infinito Intocável)', 'Esferas Orbitais Azuis', 'Energia Reversa (RCT)', 'Vazio Roxo 200% (Hollow Purple)', 'Black Flash dos Seis Olhos'] },
  { id: 'yuji', name: 'Yuji Itadori', universe: 'Jujutsu Kaisen', archetype: 'martial_ki', canFly: false, unlocked: false, stats: [670, 125, 94, 93, 90], vis: { primaryColor: 0x0f172a, secondaryColor: 0xdc2626, accentColor: 0xef4444, hairStyle: 'spiky', hairColor: 0xf472b6 }, sigs: ['Sangue Perfurante', 'Combo Punho Divergente', 'Passo Sobre-Humano', 'Desmantelar da Alma', 'Investida Manji Kick', 'Onda de Energia Negra', 'Técnica Reversa', 'Soco Concentrado', 'Sequência de 8 Black Flashes', 'Kokusen Supremo'] },

  // --- BLEACH (2) ---
  { id: 'ichigo', name: 'Ichigo Kurosaki', universe: 'Bleach', archetype: 'swordsman', canFly: true, unlocked: true, stats: [680, 145, 97, 95, 88], vis: { primaryColor: 0x0f172a, secondaryColor: 0xf8fafc, accentColor: 0x38bdf8, cape: true, capeColor: 0x0f172a, hairStyle: 'spiky', hairColor: 0xf97316, weapon: 'katana' }, forms: [{ name: 'Tensa Zangetsu Bankai', multiplier: 1.55, auraColor: 0xef4444 }, { name: 'Horn of Salvation True Bankai', multiplier: 1.9, hairColor: 0xf97316, auraColor: 0xfacc15 }], sigs: ['Getsuga Tenshou', 'Shunpo (Passo Flash)', 'Cortes Zangetsu', 'Sonído Instantâneo', 'Reiatsu Explosivo', 'Getsuga Jujishou Duplo', 'Blut Vene Defensivo', 'Gran Rey Cero', 'Mugetsu (Getsuga Final)', 'True Bankai Corte Destino'] },
  { id: 'aizen', name: 'Sosuke Aizen', universe: 'Bleach', archetype: 'mystic_cosmic', canFly: true, unlocked: false, stats: [700, 165, 95, 94, 94], vis: { primaryColor: 0xf8fafc, secondaryColor: 0x1e1b4b, accentColor: 0x38bdf8, cape: true, capeColor: 0xf8fafc, hairStyle: 'short', hairColor: 0x451a03, weapon: 'katana' }, forms: [{ name: 'Fusão Hogyoku Transcendente', multiplier: 1.82, wings: true, auraColor: 0xe2e8f0 }], sigs: ['Raikoho (Hado 63)', 'Kurohitsugi (Hado 90)', 'Kyoka Suigetsu Hipnose', 'Fragor Ultra', 'Shunpo Ilusório', 'El Escudo (Bakudo 81)', 'Miragens Absolutas', 'Imortalidade do Hogyoku', 'Hado 99: Goryutenmetsu', 'Ultrafragor Anel'] },

  // --- DEMON SLAYER (2) ---
  { id: 'tanjiro', name: 'Tanjiro Kamado', universe: 'Demon Slayer', archetype: 'swordsman', canFly: false, unlocked: true, stats: [610, 125, 93, 89, 86], vis: { primaryColor: 0x15803d, secondaryColor: 0x111827, accentColor: 0xf97316, hairStyle: 'short', hairColor: 0x7f1d1d, weapon: 'katana' }, forms: [{ name: 'Marca do Caçador & Mundo Transparente', multiplier: 1.58, auraColor: 0xf97316 }], sigs: ['Roda d’Água', 'Valsar Flamejante', 'Dança Hinokami Kagura', 'Passo Trovão Respirado', 'Céu Azul Claro', 'Dragão Solar Halo', 'Fluxo Constante', 'Sol Ardente', 'Décima Terceira Forma Solar', 'Decapitação Nichirin Carmesim'] },
  { id: 'rengoku', name: 'Kyojuro Rengoku', universe: 'Demon Slayer', archetype: 'swordsman', canFly: false, unlocked: false, stats: [650, 130, 92, 93, 88], vis: { primaryColor: 0x111827, secondaryColor: 0xf8fafc, accentColor: 0xf97316, cape: true, capeColor: 0xf97316, hairStyle: 'spiky', hairColor: 0xfacc15, weapon: 'katana' }, sigs: ['Mar de Fogo', 'Fogo Desconhecido', 'Sol Nascente Ardente', 'Investida Hashira', 'Chama Ondulante', 'Tigre de Chamas', 'Espírito Inabalável', 'Coração em Chamas', 'Nona Forma: Rengoku (Purgatório)', 'Corte Final do Pilar das Chamas'] },

  // --- ONE PUNCH MAN (2) ---
  { id: 'saitama', name: 'Saitama', universe: 'One Punch Man', archetype: 'brawler_titan', canFly: false, unlocked: false, stats: [850, 120, 100, 100, 100], vis: { primaryColor: 0xfacc15, secondaryColor: 0xdc2626, accentColor: 0xfef08a, cape: true, capeColor: 0xf8fafc, bald: true, gloves: true }, sigs: ['Salto Sério', 'Socos Normais Consecutivos', 'Virada de Mesa Séria', 'Onda de Pressão do Soco', 'Cabeçada Séria', 'Resistência Inabalável', 'Postura Indiferente', 'Passos Laterais Sérios', 'Série Mortal Séria: Soco Sério!', 'Espirro Sério Destruidor'] },
  { id: 'genos', name: 'Genos (Ciborgue Demônio)', universe: 'One Punch Man', archetype: 'blaster', canFly: true, unlocked: false, stats: [600, 140, 95, 89, 82], vis: { primaryColor: 0x1e293b, secondaryColor: 0x475569, accentColor: 0xf97316, hairStyle: 'spiky', hairColor: 0xfacc15, metallic: true, glowEyes: true }, sigs: ['Incinerar!', 'Metralhadora de Socos Jet', 'Canhão Incinerador Espiral', 'Propulsor Jato nas Costas', 'Bomba Térmica', 'Blindagem Anti-Desastre', 'Braços Destacáveis', 'Modo Sobrecarga 10s', 'Canhão Dragão Relâmpago Verdadeiro', 'Lâmina Térmica Alta Voltagem'] },

  // --- ATTACK ON TITAN (2) ---
  { id: 'levi', name: 'Levi Ackerman', universe: 'Attack on Titan', archetype: 'swordsman', canFly: false, unlocked: true, stats: [610, 120, 100, 91, 84], vis: { primaryColor: 0x14532d, secondaryColor: 0x78350f, accentColor: 0xe2e8f0, cape: true, capeColor: 0x166534, hairStyle: 'short', hairColor: 0x0f172a, weapon: 'katana' }, sigs: ['Lâmina Arremessada', 'Arpéu DMT Supersônico', 'Giro Beyblade Ackerman', 'Emboscada na Nuca', 'Turbilhão de Aço', 'Lanças do Trovão', 'Esquiva a Gás', 'Zona de Fios DMT', 'Massacre do Soldado Mais Forte', 'Execução Ackerman'] },
  { id: 'eren', name: 'Eren Yeager', universe: 'Attack on Titan', archetype: 'brawler_titan', canFly: false, unlocked: false, stats: [700, 130, 88, 95, 92], vis: { primaryColor: 0x1c1917, secondaryColor: 0x44403c, accentColor: 0x22c55e, hairStyle: 'long', hairColor: 0x292524, glowEyes: true }, forms: [{ name: 'Forma Titã de Ataque & Martelo de Guerra', multiplier: 1.72, auraColor: 0x22c55e }], sigs: ['Investida Titã de Ataque', 'Punhos Endurecidos', 'Espinhos do Martelo de Guerra', 'Lança de Cristal', 'Rugido do Coordenada', 'Regeneração a Vapor', 'Cristalização Endurecida', 'Prisão de Estacas', 'Estrondo da Terra (Rumbling)', 'Soco Titânico de Liberdade'] }
];

function hydrateBlueprint(bp, index) {
  const [hp, energy, speed, strength, defense] = bp.stats;
  const styleNames = {
    blaster: 'Artilharia & Energia à Distância',
    martial_ki: 'Artes Marciais & Energia Vital',
    paragon: 'Supremacia Aérea & Poder Divino',
    swordsman: 'Mestre de Armas & Velocidade',
    mystic_cosmic: 'Manipulação Dimensional & Cósmica',
    brawler_titan: 'Força Colossal & Impacto Brutal',
    shinobi_elemental: 'Combate Tático & Elemental'
  };

  return {
    id: bp.id,
    name: bp.name,
    universe: bp.universe,
    unlockedByDefault: Boolean(bp.unlocked),
    unlockCost: bp.unlocked ? 0 : 250 + (index % 6) * 120,
    canFly: Boolean(bp.canFly),
    specialEntry: bp.canFly ? 'hover' : 'impact',
    combatStyle: styleNames[bp.archetype] || 'Combate Multiversal',
    description: `${bp.name} do universo ${bp.universe}. Especialista em ${
      styleNames[bp.archetype] || 'combate híbrido'
    }, equipado com 10 habilidades exclusivas e finalização cinematográfica.`,
    stats: { hp, energy, speed, strength, defense },
    visual: {
      skinColor: 0xf1c27d,
      scale: 1.0,
      bulk: 1.0,
      ...bp.vis
    },
    customSkins: bp.customSkins || null,
    transformations: bp.forms || [],
    skills: buildSkillsFromSignatures(bp.archetype, bp.vis.accentColor ?? 0x38bdf8, bp.sigs)
  };
}

function applyCanonicalOverride(charObj) {
  const ov = CANONICAL_CHARACTER_OVERRIDES[charObj.id];
  if (!ov) return charObj;
  const skills = [...charObj.skills];
  if (ov.ultimateOverride && skills[8]) {
    skills[8] = {
      ...skills[8],
      ...ov.ultimateOverride
    };
  }
  return {
    ...charObj,
    customSkins: ov.customSkins || charObj.customSkins || null,
    transformations: ov.transformations || charObj.transformations,
    skills
  };
}

export const CHARACTER_REGISTRY = [
  ...FEATURED_CHARACTERS,
  ...ROSTER_BLUEPRINTS.map((bp, i) => hydrateBlueprint(bp, i)),
  ...EXPANSION_BLUEPRINTS.map((bp, i) => hydrateBlueprint(bp, i + 100)),
  ...ERA_VARIANT_BLUEPRINTS.map((bp, i) => hydrateBlueprint(bp, i + 200))
]
  .map(applyCanonicalOverride)
  .map(upgradeCharacterBaseSkillsToV4);

export const UNIVERSES_LIST = [
  'Todos',
  'Marvel',
  'DC',
  'Dragon Ball',
  'Naruto',
  'One Piece',
  'Boku no Hero',
  'Jujutsu Kaisen',
  'Bleach',
  'Demon Slayer',
  'One Punch Man',
  'Attack on Titan'
];

export function getCharacterById(id) {
  return CHARACTER_REGISTRY.find((c) => c.id === id) || CHARACTER_REGISTRY[0];
}
