// THE MULTIVERSE FIGHTS - 10 Multiverse Bosses with Multi-Phase AI, Telegraph Rings & Cinematic Defeats
// Bosses: Galactus, Darkseid, Thanos, Madara, Kaguya, Bills (Beerus), Sukuna, Kaido, All For One, Boros.

export const BOSS_CATALOG = [
  {
    id: 'thanos',
    name: 'Thanos (Manopla do Infinito)',
    universe: 'Marvel',
    title: 'O Titã Louco',
    canFly: false,
    stats: { hp: 2200, energy: 200, speed: 74, strength: 98, defense: 92 },
    rewardCoins: 280,
    rewardXp: 350,
    visual: {
      primaryColor: 0x1e3a8a,
      secondaryColor: 0xfacc15,
      accentColor: 0xf59e0b,
      skinColor: 0x7e22ce,
      armorChest: true,
      metallic: true,
      helmet: true,
      gloves: true,
      scale: 1.38,
      bulk: 1.32
    },
    skills: [
      { name: 'Joia do Poder: Onda Destrutiva', mechanic: 'area_nova', damage: 42, aoeRadius: 9, color: 0xa855f7 },
      { name: 'Joia do Espaço: Singularidade', mechanic: 'gravity_well', damage: 34, range: 18, color: 0x38bdf8 },
      { name: 'Joia da Realidade: Chuva de Meteoros', mechanic: 'rapid_barrage', damage: 38, count: 6, range: 28, color: 0xef4444 },
      { name: 'Estalo Cósmico Parcial', mechanic: 'beam', damage: 48, range: 28, width: 1.0, duration: 0.95, color: 0xfacc15 }
    ]
  },
  {
    id: 'darkseid',
    name: 'Darkseid',
    universe: 'DC',
    title: 'Senhor de Apokolips',
    canFly: true,
    stats: { hp: 2450, energy: 220, speed: 76, strength: 99, defense: 96 },
    rewardCoins: 310,
    rewardXp: 390,
    visual: {
      primaryColor: 0x1e293b,
      secondaryColor: 0x334155,
      accentColor: 0xef4444,
      skinColor: 0x64748b,
      armorChest: true,
      helmet: true,
      glowEyes: true,
      scale: 1.42,
      bulk: 1.36
    },
    skills: [
      { name: 'Raios Ômega Teleguiados', mechanic: 'rapid_barrage', damage: 44, count: 4, homing: true, range: 32, color: 0xef4444 },
      { name: 'Sancão Ômega Contínua', mechanic: 'beam', damage: 52, range: 30, width: 0.9, duration: 0.9, color: 0xdc2626 },
      { name: 'Impacto de Apokolips', mechanic: 'area_nova', damage: 46, aoeRadius: 9.5, color: 0xf97316 },
      { name: 'Tubo de Explosão Dimensional', mechanic: 'teleport_strike', damage: 42, range: 22, color: 0xef4444 }
    ]
  },
  {
    id: 'madara',
    name: 'Madara Uchiha (Seis Caminhos)',
    universe: 'Naruto',
    title: 'Fantasma dos Uchiha',
    canFly: true,
    stats: { hp: 2300, energy: 230, speed: 90, strength: 94, defense: 88 },
    rewardCoins: 300,
    rewardXp: 380,
    visual: {
      primaryColor: 0x991b1b,
      secondaryColor: 0x111827,
      accentColor: 0x38bdf8,
      hairStyle: 'long',
      hairColor: 0x0f172a,
      armorChest: true,
      cape: true,
      capeColor: 0xf8fafc,
      weapon: 'staff',
      scale: 1.22,
      bulk: 1.12
    },
    skills: [
      { name: 'Tengai Shinsei (Meteoro Duplo)', mechanic: 'charged_blast', damage: 54, range: 30, color: 0xf97316 },
      { name: 'Susanoo Perfeito: Corte Colossal', mechanic: 'sniper_pierce', damage: 46, range: 34, pierce: true, color: 0x38bdf8 },
      { name: 'Limbo: Hengoku', mechanic: 'summon', damage: 38, range: 14, color: 0xf43f5e },
      { name: 'Majestosa Destruição Flamejante', mechanic: 'elemental_storm', damage: 42, range: 16, color: 0xef4444 }
    ]
  },
  {
    id: 'kaguya',
    name: 'Kaguya Otsutsuki',
    universe: 'Naruto',
    title: 'Progenitora do Chakra',
    canFly: true,
    stats: { hp: 2400, energy: 260, speed: 88, strength: 92, defense: 90 },
    rewardCoins: 320,
    rewardXp: 400,
    visual: {
      primaryColor: 0xf8fafc,
      secondaryColor: 0x1e1b4b,
      accentColor: 0xf43f5e,
      skinColor: 0xf8fafc,
      hairStyle: 'horns',
      hairColor: 0xe2e8f0,
      cape: true,
      capeColor: 0xf8fafc,
      glowEyes: true,
      scale: 1.28,
      bulk: 1.05
    },
    skills: [
      { name: 'Ossos Cinzas que Tudo Matam', mechanic: 'sniper_pierce', damage: 50, range: 36, pierce: true, color: 0xe2e8f0 },
      { name: 'Amenominaka: Troca Dimensional', mechanic: 'dimensional_rift', damage: 44, range: 18, color: 0xf43f5e },
      { name: 'Oitenta Deuses Punhos de Vácuo', mechanic: 'rapid_barrage', damage: 42, count: 7, range: 26, color: 0x38bdf8 },
      { name: 'Esfera Expansiva da Busca da Verdade', mechanic: 'area_nova', damage: 54, aoeRadius: 11, color: 0x111827 }
    ]
  },
  {
    id: 'beerus',
    name: 'Bills (Beerus)',
    universe: 'Dragon Ball',
    title: 'Deus da Destruição do Universo 7',
    canFly: true,
    stats: { hp: 2650, energy: 250, speed: 98, strength: 99, defense: 94 },
    rewardCoins: 360,
    rewardXp: 450,
    visual: {
      primaryColor: 0x0284c7,
      secondaryColor: 0xfacc15,
      accentColor: 0xd946ef,
      skinColor: 0x7e22ce,
      hairStyle: 'cowl',
      glowEyes: true,
      scale: 1.22,
      bulk: 1.05
    },
    skills: [
      { name: 'Esfera da Destruição (Hakai)', mechanic: 'charged_blast', damage: 58, range: 32, color: 0xd946ef },
      { name: 'Ira do Deus da Destruição', mechanic: 'rapid_barrage', damage: 44, count: 8, range: 28, color: 0xfacc15 },
      { name: 'Julgamento de Bills', mechanic: 'beam', damage: 54, range: 30, width: 0.95, duration: 0.9, color: 0xf43f5e },
      { name: 'Flick Supersônico Divino', mechanic: 'teleport_strike', damage: 46, range: 22, color: 0xfacc15 }
    ]
  },
  {
    id: 'sukuna',
    name: 'Ryomen Sukuna (Forma Original)',
    universe: 'Jujutsu Kaisen',
    title: 'Rei das Maldições',
    canFly: false,
    stats: { hp: 2350, energy: 230, speed: 95, strength: 96, defense: 90 },
    rewardCoins: 320,
    rewardXp: 410,
    visual: {
      primaryColor: 0xf8fafc,
      secondaryColor: 0x111827,
      accentColor: 0xef4444,
      hairStyle: 'spiky',
      hairColor: 0xf472b6,
      bareArms: true,
      glowEyes: true,
      scale: 1.28,
      bulk: 1.22
    },
    skills: [
      { name: 'Clivar & Desmantelar', mechanic: 'rapid_barrage', damage: 46, count: 6, range: 28, color: 0xef4444 },
      { name: 'Corte que Corta o Mundo', mechanic: 'sniper_pierce', damage: 56, range: 38, pierce: true, color: 0xf8fafc },
      { name: 'Fuga (Flecha de Fogo Divina)', mechanic: 'charged_blast', damage: 54, range: 30, color: 0xf97316 },
      { name: 'Santuário Malevolente', mechanic: 'dimensional_rift', damage: 48, range: 16, color: 0xdc2626 }
    ]
  },
  {
    id: 'kaido',
    name: 'Kaido das Cem Feras',
    universe: 'One Piece',
    title: 'A Criatura Mais Forte do Mundo',
    canFly: true,
    stats: { hp: 2750, energy: 210, speed: 84, strength: 100, defense: 98 },
    rewardCoins: 350,
    rewardXp: 440,
    visual: {
      primaryColor: 0x1e3a8a,
      secondaryColor: 0x7f1d1d,
      accentColor: 0x38bdf8,
      hairStyle: 'horns',
      hairColor: 0x0f172a,
      cape: true,
      capeColor: 0x312e81,
      bareArms: true,
      weapon: 'staff',
      scale: 1.48,
      bulk: 1.42
    },
    skills: [
      { name: 'Bolo Breath (Sopro Incandescente)', mechanic: 'beam', damage: 54, range: 32, width: 1.1, duration: 1.0, color: 0xf97316 },
      { name: 'Raimei Hakke (Trovão Bagua)', mechanic: 'dash_assault', damage: 50, range: 16, color: 0xef4444 },
      { name: 'Tatsumaki Kaifu (Lâminas de Vento)', mechanic: 'rapid_barrage', damage: 42, count: 6, range: 28, color: 0x38bdf8 },
      { name: 'Kaen Daiko (Dragão Flamejante)', mechanic: 'area_nova', damage: 56, aoeRadius: 10.5, color: 0xf97316 }
    ]
  },
  {
    id: 'all_for_one',
    name: 'All For One',
    universe: 'Boku no Hero',
    title: 'Símbolo do Mal',
    canFly: true,
    stats: { hp: 2250, energy: 240, speed: 84, strength: 95, defense: 91 },
    rewardCoins: 290,
    rewardXp: 370,
    visual: {
      primaryColor: 0x0f172a,
      secondaryColor: 0x1e293b,
      accentColor: 0xef4444,
      helmet: true,
      faceplateColor: 0x334155,
      metallic: true,
      scale: 1.26,
      bulk: 1.22
    },
    skills: [
      { name: 'Canhão de Ar + Multiplicador Cinético', mechanic: 'charged_blast', damage: 52, range: 30, color: 0xef4444 },
      { name: 'Rivet Stab Omnidirecional', mechanic: 'area_nova', damage: 46, aoeRadius: 9.0, color: 0xdc2626 },
      { name: 'Distorção Espacial Roubada', mechanic: 'gravity_well', damage: 38, range: 16, color: 0x7f1d1d },
      { name: 'Combinação Suprema de Individualidades', mechanic: 'beam', damage: 50, range: 28, width: 1.0, duration: 0.9, color: 0xf43f5e }
    ]
  },
  {
    id: 'boros',
    name: 'Lorde Boros',
    universe: 'One Punch Man',
    title: 'Dominador do Universo',
    canFly: true,
    stats: { hp: 2550, energy: 240, speed: 99, strength: 98, defense: 92 },
    rewardCoins: 340,
    rewardXp: 430,
    visual: {
      primaryColor: 0x1e3a8a,
      secondaryColor: 0xfacc15,
      accentColor: 0x38bdf8,
      skinColor: 0x38bdf8,
      hairStyle: 'saiyan',
      hairColor: 0xf472b6,
      glowEyes: true,
      scale: 1.28,
      bulk: 1.18
    },
    skills: [
      { name: 'Meteoric Burst Investida', mechanic: 'dash_assault', damage: 52, range: 18, color: 0xf472b6 },
      { name: 'Chute até a Lua', mechanic: 'teleport_strike', damage: 48, range: 22, color: 0x38bdf8 },
      { name: 'Regeneração Alienígena Instantânea', mechanic: 'regeneration', damage: 0, range: 4, color: 0x22c55e },
      { name: 'Canhão Rugido da Estrela em Colapso', mechanic: 'beam', damage: 60, range: 34, width: 1.2, duration: 1.05, color: 0x38bdf8 }
    ]
  },
  {
    id: 'galactus',
    name: 'Galactus',
    universe: 'Marvel',
    title: 'O Devorador de Mundos',
    canFly: true,
    stats: { hp: 3100, energy: 280, speed: 70, strength: 100, defense: 99 },
    rewardCoins: 420,
    rewardXp: 520,
    visual: {
      primaryColor: 0x4c1d95,
      secondaryColor: 0x1d4ed8,
      accentColor: 0x38bdf8,
      helmet: true,
      hairStyle: 'cosmic_helmet',
      armorChest: true,
      metallic: true,
      glowEyes: true,
      scale: 1.72,
      bulk: 1.38
    },
    skills: [
      { name: 'Feixe do Poder Cósmico', mechanic: 'beam', damage: 58, range: 36, width: 1.25, duration: 1.0, color: 0x38bdf8 },
      { name: 'Colapso Gravitacional Planetário', mechanic: 'gravity_well', damage: 44, range: 20, color: 0xa855f7 },
      { name: 'Chuva de Cometas Cósmicos', mechanic: 'rapid_barrage', damage: 46, count: 7, range: 32, color: 0xfacc15 },
      { name: 'Fome Devoradora de Mundos', mechanic: 'area_nova', damage: 62, aoeRadius: 12.5, color: 0x38bdf8 }
    ]
  }
];
