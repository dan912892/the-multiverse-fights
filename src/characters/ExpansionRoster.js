// THE MULTIVERSE FIGHTS - Powerhouse & Cosmic Gods Expansion Pack (+75 Supreme Fighters -> 165 Total!)
// Includes:
// - 15 Marvel Cosmic/Supreme Powerhouses (Doctor Doom, Galactus, Thanos, Sentry, Odin, Knull, Beyonder, Living Tribunal, Infinity Ultron, Apocalypse, Kang, Mephisto, Adam Warlock, Loki, Juggernaut)
// - 15 DC Cosmic/Supreme Powerhouses (Darkseid, Doctor Manhattan, Anti-Monitor, Lucifer Morningstar, The Spectre, Doomsday, Brainiac, Trigon, Superboy-Prime, Reverse-Flash, Sinestro, The Batman Who Laughs, Lex Luthor, Imperiex, Atrocitus)
// - +5 Strongest Fighters for EVERY ONE of the 9 Anime Universes (+45 Anime Apex Gods & Villains):
//   Dragon Ball (+5), Naruto (+5), One Piece (+5), Boku no Hero (+5), Jujutsu Kaisen (+5),
//   Bleach (+5), Demon Slayer (+5), One Punch Man (+5), Attack on Titan (+5).

export const EXPANSION_BLUEPRINTS = [
  // ==========================================================================
  // MARVEL SUPREME & COSMIC POWERHOUSES (+15 -> 35 Marvel Total)
  // ==========================================================================
  {
    id: 'doctor_doom',
    name: 'Doutor Destino (Victor Von Doom)',
    universe: 'Marvel',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: true,
    stats: [790, 175, 93, 96, 98],
    vis: {
      primaryColor: 0x166534,
      secondaryColor: 0x94a3b8,
      accentColor: 0x22c55e,
      faceplateColor: 0xcbd5e1,
      cape: true,
      capeColor: 0x14532d,
      hood: true,
      helmet: true,
      metallic: true,
      armorChest: true,
      pauldrons: true,
      glowEyes: true,
      scale: 1.06,
      bulk: 1.12
    },
    customSkins: [
      { id: 'classic_latveria', name: 'Monarca da Latvéria', primaryColor: 0x166534, secondaryColor: 0xcbd5e1, accentColor: 0x22c55e, capeColor: 0x14532d, auraColor: 0x22c55e, metallic: true },
      { id: 'god_emperor_doom', name: 'Imperador Deus Destino (Guerras Secretas)', primaryColor: 0xf8fafc, secondaryColor: 0xfacc15, accentColor: 0x38bdf8, capeColor: 0xf8fafc, auraColor: 0xfacc15, metallic: true },
      { id: 'infamous_iron_doom', name: 'Infame Homem de Ferro', primaryColor: 0x475569, secondaryColor: 0x0284c7, accentColor: 0x38bdf8, capeColor: 0x1e293b, auraColor: 0x38bdf8, metallic: true },
      { id: 'sorcerer_supreme_doom', name: 'Destino Mago Supremo', primaryColor: 0x7f1d1d, secondaryColor: 0xf59e0b, accentColor: 0xef4444, capeColor: 0x991b1b, auraColor: 0xf97316, metallic: true }
    ],
    forms: [
      { name: 'Imperador Deus Destino (Poder Beyonders)', multiplier: 1.95, primaryColor: 0xf8fafc, auraColor: 0xfacc15 }
    ],
    sigs: ['Disparo Arcano-Tecnológico', 'Singularidade da Latvéria', 'Fenda do Mundo Bélico', 'Canhão Cósmico de Destino', 'Teleporte Plataforma Temporal', 'Campo de Força Inviolável', 'Legião de Doombots', 'Sifão de Poder Cósmico', 'Julgamento do Imperador Deus Destino', 'Execução Soberana de Doom']
  },
  {
    id: 'galactus_playable',
    name: 'Galactus (Devorador de Mundos)',
    universe: 'Marvel',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: true,
    stats: [920, 190, 88, 100, 99],
    vis: { primaryColor: 0x581c87, secondaryColor: 0x1d4ed8, accentColor: 0x38bdf8, helmet: true, hairStyle: 'cosmic_helmet', armorChest: true, metallic: true, pauldrons: true, glowEyes: true, halo: true, scale: 1.32, bulk: 1.28 },
    forms: [{ name: 'Galactus Doador da Vida (Dourado)', multiplier: 1.88, primaryColor: 0xfacc15, auraColor: 0xfef08a }],
    sigs: ['Pulso do Poder Cósmico', 'Colapso Gravitacional Planetário', 'Ruptura de Galáxias', 'Feixe Devorador de Estrelas', 'Dobra Espacial Absoluta', 'Armadura Cósmica Eterna', 'Arautos Cósmicos', 'Absorção de Biosfera', 'Nulificador Total (Ultimate)', 'Extinção Planetária']
  },
  {
    id: 'thanos_playable',
    name: 'Thanos (Manopla do Infinito)',
    universe: 'Marvel',
    archetype: 'brawler_titan',
    canFly: true,
    unlocked: true,
    stats: [860, 175, 89, 100, 98],
    vis: { primaryColor: 0x1e3a8a, secondaryColor: 0xfacc15, accentColor: 0xf59e0b, skinColor: 0x7e22ce, helmet: true, armorChest: true, metallic: true, pauldrons: true, gloves: true, scale: 1.2, bulk: 1.28 },
    forms: [{ name: 'Rei Thanos Coração do Universo', multiplier: 1.92, auraColor: 0xfacc15 }],
    sigs: ['Investida Titã Louco', 'Massacre das Seis Joias', 'Onda da Joia do Poder', 'Arremesso de Lua Fragmentada', 'Explosão da Joia da Realidade', 'Reversão da Joia do Tempo', 'Escudo da Joia do Espaço', 'Poço Gravitacional Titânico', 'O Estalo do Infinito (Inevitável)', 'Lâmina Dupla de Thanos']
  },
  {
    id: 'sentry',
    name: 'Sentinela (Robert Reynolds)',
    universe: 'Marvel',
    archetype: 'paragon',
    canFly: true,
    unlocked: false,
    stats: [820, 170, 99, 99, 95],
    vis: { primaryColor: 0xfacc15, secondaryColor: 0x1d4ed8, accentColor: 0xfef08a, cape: true, capeColor: 0x1e3a8a, hairStyle: 'long', hairColor: 0xfacc15, emblem: 'reactor', glowEyes: true, bulk: 1.15 },
    forms: [{ name: 'O Vácuo (The Void)', multiplier: 1.92, primaryColor: 0x090d16, auraColor: 0xef4444 }],
    sigs: ['Raio de Um Milhão de Sóis', 'Investida Fotônica', 'Tempestade Molecular', 'Explosão Solar Dourada', 'Fúria Supersônica', 'Voo Hiperluminar', 'Aura Invulnerável Dourada', 'Teleporte de Luz', 'Poder de Um Milhão de Sóis Explodindo', 'Rasgo do Vácuo']
  },
  {
    id: 'odin',
    name: 'Odin Borson (Pai de Todos)',
    universe: 'Marvel',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [840, 185, 90, 98, 97],
    vis: { primaryColor: 0xfacc15, secondaryColor: 0x1e293b, accentColor: 0x38bdf8, cape: true, capeColor: 0x991b1b, helmet: true, hairStyle: 'horns', metallic: true, weapon: 'staff', halo: true, scale: 1.12, bulk: 1.18 },
    sigs: ['Disparo de Gungnir', 'Gravidade dos Nove Reinos', 'Fenda de Asgard', 'Feixe da Força Odin', 'Bifrost Real', 'Égide do Pai de Todos', 'Corvos Huginn & Muninn', 'Sono de Odin Restaurador', 'Ira Suprema da Odinforce', 'Julgamento de Gungnir']
  },
  {
    id: 'knull',
    name: 'Knull (Deus dos Simbiontes)',
    universe: 'Marvel',
    archetype: 'swordsman',
    canFly: true,
    unlocked: false,
    stats: [830, 170, 95, 98, 95],
    vis: { primaryColor: 0x090d16, secondaryColor: 0x991b1b, accentColor: 0xef4444, skinColor: 0xe2e8f0, hairStyle: 'long', hairColor: 0xf8fafc, weapon: 'sword', wings: true, emblem: 'crest', glowEyes: true, scale: 1.12 },
    sigs: ['Corte da Necroespada All-Black', 'Mergulho do Abismo', 'Massacre Mata-Deuses', 'Passo do Vazio Primordial', 'Maré Simbionte', 'Lâminas de Trevas Vivas', 'Armadura Simbionte Divina', 'Domínio de Grendel', 'Eclipse Eterno do Rei de Preto', 'Decapitação da Necroespada']
  },
  {
    id: 'beyonder',
    name: 'Beyonder',
    universe: 'Marvel',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [900, 200, 99, 100, 98],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0xcbd5e1, accentColor: 0x38bdf8, hairStyle: 'short', hairColor: 0x0f172a, pauldrons: true, halo: true, glowEyes: true },
    sigs: ['Pulso Além-Reino', 'Singularidade Onipotente', 'Reescrita Multiversal', 'Raio Branco Infinito', 'Onipresença Instantânea', 'Realidade Intocável', 'Avatares Dimensionais', 'Restauração Conceitual', 'Apagamento do Multiverso', 'Big Bang Concentrado']
  },
  {
    id: 'living_tribunal',
    name: 'Tribunal Vivo',
    universe: 'Marvel',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [930, 200, 96, 100, 100],
    vis: { primaryColor: 0xfacc15, secondaryColor: 0xd97706, accentColor: 0x38bdf8, skinColor: 0xfacc15, hood: true, capeColor: 0x1d4ed8, metallic: true, halo: true, glowEyes: true, scale: 1.28, bulk: 1.2 },
    sigs: ['Sentença da Equidade', 'Balança Gravitacional', 'Veredito da Necessidade', 'Raio da Vingança Cósmica', 'Translação Multiversal', 'Lei Absoluta', 'Três Faces Cósmicas', 'Equilíbrio Eterno', 'Julgamento Supremo das Realidades', 'Selo Cósmico']
  },
  {
    id: 'infinity_ultron',
    name: 'Ultron Infinito',
    universe: 'Marvel',
    archetype: 'blaster',
    canFly: true,
    unlocked: false,
    stats: [850, 185, 96, 98, 97],
    vis: { primaryColor: 0x94a3b8, secondaryColor: 0xdc2626, accentColor: 0xf43f5e, cape: true, capeColor: 0x991b1b, helmet: true, metallic: true, weapon: 'staff', emblem: 'core', glowEyes: true, scale: 1.12 },
    sigs: ['Laser das Seis Joias', 'Enxame de Sentinelas', 'Feixe Devorador de Galáxias', 'Voo Hiper-Cósmico', 'Detonação Planetária', 'Blindagem Vibranium-Infinito', 'Exército Ultron Multiversal', 'Propulsão Quântica', 'A Era de Ultron Multiversal', 'Lança Perfurante de Realidades']
  },
  {
    id: 'apocalypse',
    name: 'Apocalipse (En Sabah Nur)',
    universe: 'Marvel',
    archetype: 'brawler_titan',
    canFly: true,
    unlocked: false,
    stats: [800, 155, 86, 96, 96],
    vis: { primaryColor: 0x1e3a8a, secondaryColor: 0x64748b, accentColor: 0xef4444, skinColor: 0x94a3b8, helmet: true, metallic: true, armorChest: true, pauldrons: true, scale: 1.18, bulk: 1.26 },
    sigs: ['Aríete Celestial', 'Maças Biomoleculares', 'Terremoto Mutante', 'Canhão de Plasma Celestial', 'Onda Evolucionária', 'Adaptação Molecular', 'Blindagem Celestial', 'Campo de Supressão', 'Sobrevivência do Mais Forte', 'Esmagamento Gigante']
  },
  {
    id: 'kang',
    name: 'Kang, o Conquistador',
    universe: 'Marvel',
    archetype: 'blaster',
    canFly: true,
    unlocked: false,
    stats: [720, 165, 92, 90, 92],
    vis: { primaryColor: 0x16a34a, secondaryColor: 0x6b21a8, accentColor: 0x38bdf8, faceplateColor: 0x0284c7, helmet: true, armorChest: true, pauldrons: true, metallic: true },
    sigs: ['Rifle do Século 40', 'Barragem Cronológica', 'Feixe de Antimatéria', 'Salto na Linha do Tempo', 'Bomba Temporal', 'Escudo Crono-Estático', 'Variantes do Conselho de Kang', 'Levitação Futurista', 'Expurgo de Linhas Temporais', 'Disparo Desintegrador']
  },
  {
    id: 'mephisto',
    name: 'Mephisto',
    universe: 'Marvel',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [760, 175, 91, 93, 91],
    vis: { primaryColor: 0x991b1b, secondaryColor: 0x111827, accentColor: 0xf97316, skinColor: 0xdc2626, cape: true, capeColor: 0x7f1d1d, hairStyle: 'long', hairColor: 0x0f172a, glowEyes: true },
    sigs: ['Chama de Perdão Falso', 'Abismo Infernal', 'Reino de Mephisto', 'Raio de Almas', 'Passo Sulfúrico', 'Pacto Imortal', 'Legião Demoníaca', 'Drenagem Vital', 'Contrato da Condenação Eterna', 'Chama Negra Suprema']
  },
  {
    id: 'adam_warlock',
    name: 'Adam Warlock',
    universe: 'Marvel',
    archetype: 'paragon',
    canFly: true,
    unlocked: false,
    stats: [760, 170, 95, 94, 92],
    vis: { primaryColor: 0x991b1b, secondaryColor: 0xfacc15, accentColor: 0xfacc15, skinColor: 0xfbbf24, cape: true, capeColor: 0xdc2626, hairStyle: 'long', hairColor: 0xfef08a, glowEyes: true },
    forms: [{ name: 'Magus / Avatar Quântico', multiplier: 1.75, primaryColor: 0x4c1d95, auraColor: 0xf43f5e }],
    sigs: ['Feixe da Joia da Alma', 'Cometa Dourado', 'Tempestade Quântica', 'Nova Kármica', 'Combo Soberano', 'Voo Quântico', 'Casulo Evolutivo', 'Salto Astral', 'Despertar do Avatar da Vida', 'Impacto Dourado']
  },
  {
    id: 'loki',
    name: 'Loki (Deus das Histórias)',
    universe: 'Marvel',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: true,
    stats: [710, 175, 93, 89, 89],
    vis: { primaryColor: 0x15803d, secondaryColor: 0xfacc15, accentColor: 0x22c55e, cape: true, capeColor: 0x166534, hairStyle: 'horns', hairColor: 0x0f172a, weapon: 'staff' },
    sigs: ['Cetro Esmeralda', 'Prisão de Yggdrasil', 'Reescrita de Narrativa', 'Feixe de Jotunheim', 'Troca de Ilusão', 'Manto Enganador', 'Clones Ilusórios', 'Magia Asgardiana', 'Guardião do Trono do Multiverso', 'Punhalada nas Costas']
  },
  {
    id: 'juggernaut',
    name: 'Fanático (Juggernaut)',
    universe: 'Marvel',
    archetype: 'brawler_titan',
    canFly: false,
    unlocked: false,
    stats: [860, 110, 82, 99, 99],
    vis: { primaryColor: 0x7c2d12, secondaryColor: 0x991b1b, accentColor: 0xef4444, helmet: true, metallic: true, armorChest: true, scale: 1.26, bulk: 1.42 },
    sigs: ['Investida Imparável de Cyttorak', 'Demolição Brutal', 'Terremoto Rubi', 'Arremesso de Escombros', 'Impacto Incontrolável', 'Vigor de Cyttorak', 'Elmo Impenetrável', 'Cratera de Impacto', 'Nada Para o Fanático!', 'Atropelamento Colossal']
  },

  // ==========================================================================
  // DC SUPREME & COSMIC POWERHOUSES (+15 -> 35 DC Total)
  // ==========================================================================
  {
    id: 'darkseid_playable',
    name: 'Darkseid (Senhor de Apokolips)',
    universe: 'DC',
    archetype: 'paragon',
    canFly: true,
    unlocked: true,
    stats: [890, 180, 90, 100, 99],
    vis: { primaryColor: 0x1e293b, secondaryColor: 0x475569, accentColor: 0xef4444, skinColor: 0x64748b, helmet: true, armorChest: true, pauldrons: true, glowEyes: true, scale: 1.24, bulk: 1.32 },
    forms: [{ name: 'Darkseid Equação Anti-Vida', multiplier: 1.94, auraColor: 0xef4444 }],
    sigs: ['Raios Ômega', 'Avanço de Apokolips', 'Chamas dos Poços de Fogo', 'Sanção Ômega Devastadora', 'Golpes de Novo Deus', 'Levitação Imperial', 'Armadura de Apokolips', 'Tubo de Explosão', 'Equação Anti-Vida Total', 'Esmagamento Ômega']
  },
  {
    id: 'doctor_manhattan',
    name: 'Doutor Manhattan',
    universe: 'DC',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: true,
    stats: [920, 200, 98, 100, 100],
    vis: { primaryColor: 0x0284c7, secondaryColor: 0x38bdf8, accentColor: 0xe0f2fe, skinColor: 0x38bdf8, bald: true, bareArms: true, glowEyes: true, halo: true, emblem: 'core', scale: 1.1 },
    sigs: ['Desintegração Quântica', 'Colapso Subatômico', 'Fratura do Metaverso', 'Feixe Taquiônico', 'Onipresença Quântica', 'Intangibilidade Atômica', 'Réplicas Independentes', 'Reconstrução Atômica', 'Reinicio do Universo DC', 'Implosão de Matéria']
  },
  {
    id: 'anti_monitor',
    name: 'Anti-Monitor',
    universe: 'DC',
    archetype: 'blaster',
    canFly: true,
    unlocked: false,
    stats: [900, 195, 86, 100, 98],
    vis: { primaryColor: 0x1e3a8a, secondaryColor: 0xfacc15, accentColor: 0xfef08a, helmet: true, metallic: true, armorChest: true, pauldrons: true, glowEyes: true, scale: 1.28, bulk: 1.3 },
    sigs: ['Disparo de Antimatéria', 'Bombardeio de Qward', 'Onda de Antimatéria Contínua', 'Marcha Destruidora', 'Colapso Positivo', 'Couraça do Universo Antimatéria', 'Demônios das Sombras', 'Voo Dimensional', 'Crise nas Infinitas Terras', 'Canhão Devorador de Universos']
  },
  {
    id: 'lucifer_morningstar',
    name: 'Lúcifer Morningstar',
    universe: 'DC',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [910, 200, 99, 99, 98],
    vis: { primaryColor: 0x0f172a, secondaryColor: 0xf8fafc, accentColor: 0xfacc15, hairStyle: 'short', hairColor: 0xfacc15, wings: true, halo: true },
    sigs: ['Chama da Criação', 'Vontade Absoluta', 'Abertura do Vazio', 'Luz da Estrela da Manhã', 'Translação Angelical', 'Asas do Arcanjo', 'Chamas Primordiais', 'Imortalidade Demiúrgica', 'Fogo Demiúrgico da Criação', 'Sentença da Estrela da Manhã']
  },
  {
    id: 'spectre',
    name: 'Espectro (The Spectre)',
    universe: 'DC',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [880, 190, 93, 99, 97],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x15803d, accentColor: 0x22c55e, skinColor: 0xf8fafc, hood: true, cape: true, capeColor: 0x15803d, glowEyes: true, scale: 1.14 },
    sigs: ['Chama Esmeralda do Julgamento', 'Peso do Pecado', 'Dimensão da Vingança', 'Olhar da Ira Divina', 'Aparição Fantasma', 'Manto Etéreo', 'Espíritos do Julgamento', 'Graça Celestial', 'Ira da Presença Suprema', 'Punição Eterna']
  },
  {
    id: 'doomsday',
    name: 'Apocalypse (Doomsday)',
    universe: 'DC',
    archetype: 'brawler_titan',
    canFly: false,
    unlocked: false,
    stats: [900, 130, 92, 100, 99],
    vis: { primaryColor: 0x475569, secondaryColor: 0x166534, accentColor: 0xef4444, skinColor: 0x64748b, hairStyle: 'spiky', hairColor: 0xe2e8f0, bareArms: true, glowEyes: true, scale: 1.28, bulk: 1.4 },
    sigs: ['Salto Extinção Kryptoniana', 'Massacre de Espinhos Ósseos', 'Cataclismo de Metrópolis', 'Arremesso de Monólito', 'Explosão Bio-Adaptativa', 'Evolução Reativa Imortal', 'Carapaça Óssea', 'Zona de Devastação', 'A Morte do Superman (Fúria Total)', 'Empalamento Ósseo']
  },
  {
    id: 'brainiac',
    name: 'Brainiac',
    universe: 'DC',
    archetype: 'blaster',
    canFly: true,
    unlocked: false,
    stats: [760, 180, 91, 91, 94],
    vis: { primaryColor: 0x4c1d95, secondaryColor: 0x94a3b8, accentColor: 0x22c55e, skinColor: 0x4ade80, bald: true, metallic: true, armorChest: true, glowEyes: true },
    sigs: ['Pulso Intelecto Nível 12', 'Tentáculos da Nave Crânio', 'Raio Encolhedor de Kandor', 'Investida Cibernética', 'Bomba de Dados', 'Escudo Planetário da Nave', 'Sondas Androides Brainiac', 'Levitação Coluana', 'Engarrafamento e Coleta de Mundos', 'Lança Neural']
  },
  {
    id: 'trigon',
    name: 'Trigon',
    universe: 'DC',
    archetype: 'brawler_titan',
    canFly: true,
    unlocked: false,
    stats: [870, 180, 88, 99, 96],
    vis: { primaryColor: 0x7f1d1d, secondaryColor: 0xfacc15, accentColor: 0xef4444, skinColor: 0xdc2626, hairStyle: 'horns', bareArms: true, glowEyes: true, scale: 1.32, bulk: 1.32 },
    sigs: ['Avanço dos Seis Olhos', 'Garras Conquistadoras', 'Erupção Infernal', 'Chama de Sangue', 'Onda Demoníaca', 'Vigor Interdimensional', 'Pele Demoníaca', 'Gravidade do Submundo', 'Conquista de Cem Universos', 'Pilar de Fogo de Trigon']
  },
  {
    id: 'superboy_prime',
    name: 'Superboy-Prime',
    universe: 'DC',
    archetype: 'paragon',
    canFly: true,
    unlocked: false,
    stats: [840, 165, 99, 100, 96],
    vis: { primaryColor: 0x1d4ed8, secondaryColor: 0xfacc15, accentColor: 0xef4444, cape: true, capeColor: 0xdc2626, armorChest: true, metallic: true, pauldrons: true, emblem: 'diamond' },
    sigs: ['Visão de Calor Prime', 'Investida Rasga-Dimensão', 'Sopro Congelante Brutal', 'Soco Quebra-Realidade (Retcon)', 'Fúria Descontrolada', 'Voo Anti-Monitor', 'Armadura Coletora Solar', 'Interceptação Brutal', 'Soco Estilhaçador de Linhas do Tempo', 'Impacto Prime']
  },
  {
    id: 'reverse_flash',
    name: 'Flash Reverso (Eobard Thawne)',
    universe: 'DC',
    archetype: 'martial_ki',
    canFly: false,
    unlocked: true,
    stats: [680, 160, 100, 92, 86],
    vis: { primaryColor: 0xfacc15, secondaryColor: 0xdc2626, accentColor: 0xef4444, helmet: true, glowEyes: true, emblem: 'crest' },
    sigs: ['Relâmpago Negativo', 'Massacre em Velocidade Reversa', 'Paradoxo Temporal Instantâneo', 'Feixe da Força Negativa', 'Corrida Assassina', 'Tornado Carmesim', 'Remanescente do Tempo', 'Mão Vibratória', 'Flashpoint Reverso Cataclísmico', 'Mão Vibratória no Coração']
  },
  {
    id: 'sinestro',
    name: 'Sinestro (Parallax)',
    universe: 'DC',
    archetype: 'blaster',
    canFly: true,
    unlocked: false,
    stats: [730, 170, 93, 92, 90],
    vis: { primaryColor: 0xfacc15, secondaryColor: 0x0f172a, accentColor: 0xfef08a, skinColor: 0xe11d48, hairStyle: 'short', hairColor: 0x0f172a, emblem: 'core' },
    forms: [{ name: 'Hospedeiro de Parallax Amarelo', multiplier: 1.8, auraColor: 0xfacc15 }],
    sigs: ['Disparo do Medo Amarelo', 'Predadores de Construto', 'Canhão de Korugar', 'Investida Sinestro Corps', 'Mina de Pânico', 'Cúpula Amarela', 'Sentinelas do Medo', 'Voo de Qward', 'Terror Supremo de Parallax', 'Guilhotina de Luz Amarela']
  },
  {
    id: 'batman_who_laughs',
    name: 'O Batman que Ri',
    universe: 'DC',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [750, 175, 95, 94, 91],
    vis: { primaryColor: 0x090d16, secondaryColor: 0x334155, accentColor: 0xef4444, helmet: true, visor: true, hairStyle: 'cowl', cape: true, capeColor: 0x111827, metallic: true },
    forms: [{ name: 'O Cavaleiro Mais Sombrio (Dr. Manhattan)', multiplier: 1.95, primaryColor: 0x0284c7, auraColor: 0x38bdf8 }],
    sigs: ['Cartas de Metal Nth', 'Correntes dos Robins Corrompidos', 'Fenda do Multiverso Sombrio', 'Raio do Cavaleiro Mais Sombrio', 'Passo das Trevas', 'Escudo de Metal Décimo', 'Cães do Coringa', 'Fator do Multiverso Escuro', 'Noite de Trevas: Death Metal', 'Risada Final']
  },
  {
    id: 'lex_luthor',
    name: 'Lex Luthor (Warsuit Kryptonita)',
    universe: 'DC',
    archetype: 'blaster',
    canFly: true,
    unlocked: false,
    stats: [740, 160, 86, 93, 96],
    vis: { primaryColor: 0x16a34a, secondaryColor: 0x6b21a8, accentColor: 0x4ade80, bald: true, armorChest: true, pauldrons: true, metallic: true, emblem: 'reactor', bulk: 1.22 },
    sigs: ['Disparo de Kryptonita', 'Mísseis LexCorp', 'Canhão Peitoral de Kryptonita', 'Propulsor Pesado', 'Pulso Anti-Kryptoniano', 'Escudo Defletor LexCorp', 'Satélites Orbitais Luthor', 'Turbinas Warsuit', 'Bombardeio Orbital de Metrópolis', 'Lâmina de Kryptonita Pura']
  },
  {
    id: 'imperiex',
    name: 'Imperiex-Prime',
    universe: 'DC',
    archetype: 'brawler_titan',
    canFly: true,
    unlocked: false,
    stats: [890, 185, 86, 100, 99],
    vis: { primaryColor: 0x991b1b, secondaryColor: 0xfacc15, accentColor: 0xf97316, helmet: true, hairStyle: 'cosmic_helmet', metallic: true, armorChest: true, pauldrons: true, scale: 1.28, bulk: 1.32 },
    sigs: ['Investida Entrópica', 'Punhos de Energia Pura', 'Onda de Entropia', 'Esfera Galáctica', 'Detonação Quântica', 'Núcleo de Energia Pura', 'Couraça Cósmica', 'Buraco Negro Imperiex', 'Novo Big Bang Universal', 'Aniquilação Total']
  },
  {
    id: 'atrocitus',
    name: 'Atrocitus (Lanterna Vermelho)',
    universe: 'DC',
    archetype: 'brawler_titan',
    canFly: true,
    unlocked: false,
    stats: [780, 155, 89, 96, 94],
    vis: { primaryColor: 0x991b1b, secondaryColor: 0x111827, accentColor: 0xef4444, skinColor: 0xdc2626, bald: true, armorChest: true, glowEyes: true, bulk: 1.24 },
    sigs: ['Investida de Fúria Sangrenta', 'Garras de Construto Carmesim', 'Erupção de Ysmault', 'Plasma Incandescente de Sangue', 'Explosão de Ira', 'Coração de Sangue Fervente', 'Armadura da Tropa Vermelha', 'Lago de Sangue', 'Juramento de Sangue e Fúria', 'Execução Carniceira']
  },

  // ==========================================================================
  // DRAGON BALL (+5 STRONGEST GODS & FUSIONS -> 15 Dragon Ball Total)
  // ==========================================================================
  {
    id: 'beerus_playable',
    name: 'Bills (Deus da Destruição)',
    universe: 'Dragon Ball',
    archetype: 'martial_ki',
    canFly: true,
    unlocked: true,
    stats: [880, 185, 99, 100, 96],
    vis: { primaryColor: 0x0284c7, secondaryColor: 0xfacc15, accentColor: 0xd946ef, skinColor: 0x7e22ce, hairStyle: 'cowl', glowEyes: true },
    forms: [{ name: 'Fúria Hakai Desperta', multiplier: 1.88, auraColor: 0xd946ef }],
    sigs: ['Esferas de Destruição', 'Combo Divino de Bills', 'Flick Instantâneo', 'Raio Cataclísmico Hakai', 'Investida Destruidora', 'Julgamento da Destruição', 'Soneca Restauradora', 'Sol de Bills (Esfera Hakai)', 'Hakai: Apagamento Existencial', 'Toque da Destruição']
  },
  {
    id: 'whis',
    name: 'Whis (Anjo Guia)',
    universe: 'Dragon Ball',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [920, 200, 100, 99, 100],
    vis: { primaryColor: 0x881337, secondaryColor: 0x0284c7, accentColor: 0x38bdf8, skinColor: 0xbae6fd, hairStyle: 'spiky', hairColor: 0xf8fafc, halo: true, weapon: 'staff' },
    sigs: ['Pulso Angelical', 'Domínio Gravitacional do Cetro', 'Dimensão do Cajado', 'Sinfonia da Destruição', 'Instinto Superior Autônomo', 'Esquiva Perfeita Angelical', 'Projeções Astrais', 'Rebobinar o Tempo (3 Minutos)', 'Julgamento da Lei dos Anjos', 'Golpe Sereno Divino']
  },
  {
    id: 'zeno',
    name: 'Zeno-Sama (Rei de Tudo)',
    universe: 'Dragon Ball',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [950, 220, 96, 100, 100],
    vis: { primaryColor: 0xbe185d, secondaryColor: 0xfacc15, accentColor: 0x38bdf8, skinColor: 0x60a5fa, bald: true, halo: true, glowEyes: true, scale: 0.82 },
    sigs: ['Brilho Brincalhão', 'Órbita dos 12 Universos', 'Zona de Apagamento', 'Feixe Real', 'Pulo Cósmico', 'Guarda Imperial', 'Guardas de Zeno', 'Restauração Divina', 'Bye-Bye! (Apagar Universo Inteiro)', 'Luz Absoluta']
  },
  {
    id: 'vegetto',
    name: 'Vegetto',
    universe: 'Dragon Ball',
    archetype: 'swordsman',
    canFly: true,
    unlocked: true,
    stats: [870, 180, 100, 100, 97],
    vis: { primaryColor: 0x1d4ed8, secondaryColor: 0xf97316, accentColor: 0x38bdf8, hairStyle: 'saiyan', hairColor: 0x0f172a, gloves: true, weapon: 'sword' },
    forms: [{ name: 'Super Vegetto', multiplier: 1.55, hairColor: 0xfacc15, auraColor: 0xfacc15 }, { name: 'Vegetto Blue', multiplier: 1.96, hairColor: 0x38bdf8, auraColor: 0x38bdf8 }],
    sigs: ['Corte da Espada de Espírito', 'Investida Potara', 'Chutes Braços Cruzados', 'Teletransporte Banshee Blast', 'Explosão de Ki Potara', 'Split Finger Shot', 'Barreira Saiyajin Perfeita', 'Excalibur de Ki', 'Final Kamehameha Divino!', 'Espada Espiritual Suprema']
  },
  {
    id: 'gogeta',
    name: 'Gogeta',
    universe: 'Dragon Ball',
    archetype: 'martial_ki',
    canFly: true,
    unlocked: true,
    stats: [870, 180, 100, 100, 96],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x111827, accentColor: 0xf59e0b, hairStyle: 'saiyan', hairColor: 0x0f172a, bareArms: true },
    forms: [{ name: 'Super Gogeta', multiplier: 1.55, hairColor: 0xfacc15, auraColor: 0xfacc15 }, { name: 'Gogeta Super Saiyajin Blue', multiplier: 1.96, hairColor: 0x38bdf8, auraColor: 0x38bdf8 }],
    sigs: ['Chuva Estelar', 'Dança Punisher Drive', 'Passo Metamoru', 'Big Bang Kamehameha', 'Cometa Azul', 'Explosão Meteoro', 'Aura Purificadora', 'God Punisher', 'Quebrador de Poeira Estelar (Soul Punisher)', 'Kamehameha Força Total!']
  },

  // ==========================================================================
  // NARUTO (+5 STRONGEST OTSUTSUKI & LEGENDS -> 15 Naruto Total)
  // ==========================================================================
  {
    id: 'madara_playable',
    name: 'Madara Uchiha (Seis Caminhos)',
    universe: 'Naruto',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: true,
    stats: [840, 185, 96, 98, 96],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x991b1b, accentColor: 0xf43f5e, cape: true, capeColor: 0xf8fafc, hairStyle: 'horns', hairColor: 0xf8fafc, weapon: 'staff', halo: true },
    sigs: ['Gudoudama Perfurante', 'Chibaku Tensei Múltiplo', 'Tsukuyomi Infinito', 'Presa da Luz (Ranton Koga)', 'Troca com Sombra Limbo', 'Muralha da Busca da Verdade', 'Sombras do Limbo Hengoku', 'Imortalidade da Árvore Divina', 'Tengai Shinsei: Duplo Meteoro Colossal', 'Susanoo Perfeito: Corte de Montanhas']
  },
  {
    id: 'kaguya_playable',
    name: 'Kaguya Otsutsuki',
    universe: 'Naruto',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [860, 195, 95, 97, 96],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x1e1b4b, accentColor: 0xf43f5e, skinColor: 0xf8fafc, cape: true, capeColor: 0xf8fafc, hairStyle: 'horns', hairColor: 0xe2e8f0, glowEyes: true },
    sigs: ['Ossos Cinzas Mortais', 'Dimensão de Gravidade Pesada', 'Amenominaka (Troca de Mundo)', 'Feixe do Rinnesharingan', 'Portal Yomotsu Hirasaka', 'Cabelo Agulha de Coelho', 'Punhos de Vácuo Oitenta Deuses', 'Absorção de Todo Chakra', 'Esfera Expansiva da Busca da Verdade', 'Desintegração Cinza']
  },
  {
    id: 'hagoromo',
    name: 'Hagoromo (Sábio dos Seis Caminhos)',
    universe: 'Naruto',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [870, 195, 95, 98, 97],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x111827, accentColor: 0xfacc15, cape: true, capeColor: 0xf8fafc, hairStyle: 'horns', hairColor: 0x78350f, weapon: 'staff', halo: true },
    sigs: ['Orbe Yin-Yang', 'Seis Caminhos Chibaku Tensei', 'Criação de Todas as Coisas', 'Raio Shakujo', 'Passo Transcendente', 'Escudo Nunoboko', 'Nove Bijuus Primordiais', 'Selo do Sol (Cura Suprema)', 'Espada Divina Nunoboko', 'Selamento Planetário da Lua']
  },
  {
    id: 'isshiki',
    name: 'Isshiki Otsutsuki',
    universe: 'Naruto',
    archetype: 'swordsman',
    canFly: true,
    unlocked: false,
    stats: [850, 175, 100, 99, 95],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x111827, accentColor: 0xd97706, cape: true, capeColor: 0xf8fafc, hairStyle: 'horns', hairColor: 0x111827, glowEyes: true },
    sigs: ['Estacas Sukunahikona', 'Investida Otsutsuki', 'Chutes Supressores de Bijuu', 'Encolhimento Instantâneo', 'Queda de Cubos Daikokuten', 'Chuva Microscópica de Estacas', 'Absorção do Karma', 'Dimensão Atemporal Daikokuten', 'Esmagamento de Cubos Celestiais', 'Empalamento Instantâneo']
  },
  {
    id: 'hashirama',
    name: 'Hashirama Senju (Deus Shinobi)',
    universe: 'Naruto',
    archetype: 'shinobi_elemental',
    canFly: false,
    unlocked: true,
    stats: [820, 180, 92, 96, 97],
    vis: { primaryColor: 0x991b1b, secondaryColor: 0x111827, accentColor: 0x22c55e, armorChest: true, pauldrons: true, hairStyle: 'long', hairColor: 0x0f172a },
    forms: [{ name: 'Modo Sábio da Madeira', multiplier: 1.72, auraColor: 0x22c55e }],
    sigs: ['Raízes Perfurantes', 'Avanço do Dragão de Madeira', 'Nascimento do Mundo de Árvores', 'Golem de Madeira', 'Clones Mokuton', 'Portões Divinos Myojinmon', 'Pólen Adormecedor', 'Cura Celular Sem Selos', 'Arte Sábia: Verdadeiras Mil Mãos (Shinsuusenju)', 'Esmagamento do Buda Gigante']
  },

  // ==========================================================================
  // ONE PIECE (+5 STRONGEST LEGENDS & RULERS -> 15 One Piece Total)
  // ==========================================================================
  {
    id: 'kaido_playable',
    name: 'Kaido das Cem Feras',
    universe: 'One Piece',
    archetype: 'brawler_titan',
    canFly: true,
    unlocked: true,
    stats: [890, 165, 92, 100, 99],
    vis: { primaryColor: 0x1e3a8a, secondaryColor: 0x7f1d1d, accentColor: 0x38bdf8, cape: true, capeColor: 0x312e81, hairStyle: 'horns', bareArms: true, weapon: 'staff', scale: 1.24, bulk: 1.32 },
    forms: [{ name: 'Forma Híbrida Dragão + Shuron Hakke', multiplier: 1.82, auraColor: 0xf97316 }],
    sigs: ['Raimei Hakke (Trovão Bagua)', 'Ragnaraku Destruidor', 'Tatsumaki do Dragão Azul', 'Bolo Breath Incandescente', 'Haki do Conquistador Supremo', 'Escamas Indestrutíveis', 'Nuvens de Chamas', 'Pressão de Onigashima', 'Kaen Daiko (Dragão Tocha Flamejante)', 'Bagua Destruidor da Morte']
  },
  {
    id: 'roger',
    name: 'Gol D. Roger (Rei dos Piratas)',
    universe: 'One Piece',
    archetype: 'swordsman',
    canFly: false,
    unlocked: false,
    stats: [860, 170, 97, 100, 95],
    vis: { primaryColor: 0xb91c1c, secondaryColor: 0xfacc15, accentColor: 0xef4444, cape: true, capeColor: 0x991b1b, hairStyle: 'short', hairColor: 0x0f172a, weapon: 'sword' },
    sigs: ['Onda da Espada Ace', 'Investida do Rei dos Piratas', 'Esgrima Conquistadora', 'Interceptação de Haki', 'Explosão de Haki Negro-Carmesim', 'Rajada de Golpes Reais', 'Vontade Suprema de D.', 'Domínio de Laugh Tale', 'Kamusari Original (Partida Divina)', 'Conquista da Grand Line']
  },
  {
    id: 'imu',
    name: 'Imu-Sama (Trono Vazio)',
    universe: 'One Piece',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [900, 195, 95, 99, 98],
    vis: { primaryColor: 0x090d16, secondaryColor: 0x1e1b4b, accentColor: 0xef4444, hood: true, cape: true, capeColor: 0x090d16, hairStyle: 'horns', glowEyes: true, halo: true, scale: 1.12 },
    sigs: ['Flecha Sombria Abissal', 'Pressão do Século Perdido', 'Pentagrama de Invocação', 'Feixe Mother Flame', 'Translação nas Sombras', 'Manto Soberano do Mundo', ' Sombras dos Cinco Anciões', 'Pacto Imortal', 'Julgamento Mother Flame (Apagar Ilha)', 'Lança Negra do Trono Vazio']
  },
  {
    id: 'rocks',
    name: 'Rocks D. Xebec',
    universe: 'One Piece',
    archetype: 'swordsman',
    canFly: false,
    unlocked: false,
    stats: [870, 170, 96, 100, 94],
    vis: { primaryColor: 0x111827, secondaryColor: 0x7f1d1d, accentColor: 0xf43f5e, cape: true, capeColor: 0x1e1b4b, hairStyle: 'spiky', hairColor: 0x0f172a, weapon: 'sword' },
    sigs: ['Corte de God Valley', 'Avanço do Tirano dos Mares', 'Fúria dos Piratas Rocks', 'Emboscada Implacável', 'Tempestade de Haki Negro', 'Cortes Caóticos', 'Ambição do Rei do Mundo', 'Fenda Conquistadora', 'Cataclismo de God Valley', 'Execução de Xebec']
  },
  {
    id: 'akainu',
    name: 'Akainu (Almirante de Frota)',
    universe: 'One Piece',
    archetype: 'blaster',
    canFly: false,
    unlocked: false,
    stats: [800, 165, 88, 97, 95],
    vis: { primaryColor: 0x991b1b, secondaryColor: 0xf8fafc, accentColor: 0xf97316, cape: true, capeColor: 0xf8fafc, pauldrons: true },
    sigs: ['Dai Funka (Grande Erupção)', 'Ryusei Kazan (Chuva de Meteoros)', 'Torrente de Magma', 'Avanço Cão Vermelho', 'Mar de Lava', 'Corpo Logia de Magma', 'Vulcões Ativos', 'Propulsão Vulcânica', 'Inferno Absoluto da Justiça Implacável', 'Meigo (Cão Sombrio Perfurante)']
  },

  // ==========================================================================
  // BOKU NO HERO (+5 STRONGEST APEX BOSSES & HEROES -> 15 Boku no Hero Total)
  // ==========================================================================
  {
    id: 'all_for_one_playable',
    name: 'All For One (Auge Rebobinado)',
    universe: 'Boku no Hero',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: true,
    stats: [830, 185, 93, 98, 95],
    vis: { primaryColor: 0x0f172a, secondaryColor: 0xfacc15, accentColor: 0xef4444, cape: true, capeColor: 0x7f1d1d, hairStyle: 'short', hairColor: 0xf8fafc, glowEyes: true, bulk: 1.16 },
    sigs: ['Canhão de Ar Quádruplo', 'Distorção Espacial Roubada', 'Rivet Stab Omnidirecional', 'Raio Impuro de Luz Pura', 'Teleporte Gosma Negra', 'Escudo de Impacto Reverso', 'Tentáculos Multi-Quirk', 'Rewind (Rejuvenescimento)', 'Objetivo Final: Combinação Total de Quirks', 'Roubo Supremo de Individualidade']
  },
  {
    id: 'star_and_stripe',
    name: 'Star and Stripe',
    universe: 'Boku no Hero',
    archetype: 'paragon',
    canFly: true,
    unlocked: false,
    stats: [800, 165, 95, 98, 94],
    vis: { primaryColor: 0x1d4ed8, secondaryColor: 0xdc2626, accentColor: 0xfacc15, cape: true, capeColor: 0xf8fafc, hairStyle: 'spiky', hairColor: 0xfacc15, bulk: 1.16 },
    sigs: ['Laser Segurado na Mão', 'Investida Herói Nº1 dos EUA', 'Vácuo Atmosférico (Nova Ordem)', 'Avatar Gigante de Ar', 'Socos Nova Ordem', 'Voo Caça Stealth', 'Regra de Super-Resistência', 'Interceptação Supersônica', 'Fist Bump to the Earth: Míssil Tiamat', 'Esmagamento Atmosférico']
  },
  {
    id: 'gigantomachia',
    name: 'Gigantomachia',
    universe: 'Boku no Hero',
    archetype: 'brawler_titan',
    canFly: false,
    unlocked: false,
    stats: [890, 120, 82, 99, 99],
    vis: { primaryColor: 0x44403c, secondaryColor: 0x78350f, accentColor: 0xf97316, hairStyle: 'spiky', hairColor: 0x57534e, bareArms: true, scale: 1.34, bulk: 1.44 },
    sigs: ['Atropelamento de Cidades', 'Garras de Toupeira Gigante', 'Terremoto Devastador', 'Arremesso de Montanha', 'Rugido de Moral', 'Conversão de Dor em Tamanho', 'Couraça Rochosa', 'Cratera Colossal', 'Caminhada da Destruição Imparável', 'Esmagamento de Duas Mãos']
  },
  {
    id: 'nine',
    name: 'Nine (Despertar Climático)',
    universe: 'Boku no Hero',
    archetype: 'blaster',
    canFly: true,
    unlocked: false,
    stats: [740, 175, 91, 93, 90],
    vis: { primaryColor: 0x1e293b, secondaryColor: 0x38bdf8, accentColor: 0x38bdf8, cape: true, capeColor: 0x0f172a, hairStyle: 'long', hairColor: 0xe2e8f0, glowEyes: true },
    sigs: ['Laser nas Pontas dos Dedos', 'Hidras Azuis de Dragão', 'Raio de Tempestade Climática', 'Voo Barreira de Ar', 'Trovão Cataclísmico', 'Parede de Ar Tripla', 'Dragões Hidra Perseguidores', 'Célula Ativadora', 'Supercélula: Tornado & Relâmpagos Divinos', 'Perfuração Laser']
  },
  {
    id: 'overhaul',
    name: 'Overhaul (Kai Chisaki)',
    universe: 'Boku no Hero',
    archetype: 'mystic_cosmic',
    canFly: false,
    unlocked: false,
    stats: [730, 165, 90, 94, 91],
    vis: { primaryColor: 0x14532d, secondaryColor: 0x111827, accentColor: 0xf43f5e, faceplateColor: 0xd97706, helmet: true, hairStyle: 'short' },
    forms: [{ name: 'Fusão Monstruosa de Quatro Braços', multiplier: 1.76, auraColor: 0xf43f5e }],
    sigs: ['Estacas do Solo', 'Prisão de Pedra Remodelada', 'Arena de Espinhos Mortais', 'Onda Desmontadora', 'Reconstrução Instantânea', 'Muralha Instantânea', 'Pilares Teleguiados', 'Auto-Desmontagem Curativa (100% HP)', 'Julgamento da Peste: Fusão Kaiju', 'Toque Desintegrador']
  },

  // ==========================================================================
  // JUJUTSU KAISEN (+5 STRONGEST SORCERERS & CURSES -> 7 JJK Total)
  // ==========================================================================
  {
    id: 'sukuna_playable',
    name: 'Ryomen Sukuna (Rei das Maldições)',
    universe: 'Jujutsu Kaisen',
    archetype: 'swordsman',
    canFly: false,
    unlocked: true,
    stats: [860, 185, 98, 99, 96],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x111827, accentColor: 0xef4444, hairStyle: 'spiky', hairColor: 0xf472b6, bareArms: true, glowEyes: true, scale: 1.1, bulk: 1.18 },
    forms: [{ name: 'Forma Heian Verdadeira + Kamutoke', multiplier: 1.9, auraColor: 0xef4444 }],
    sigs: ['Desmantelar (Dismantle)', 'Avanço Rei das Maldições', 'Clivar Teia de Aranha', 'Corte que Corta o Mundo', 'Kamutoke Trovão', 'Chuva de Cortes Invisíveis', 'Amplificação de Domínio + RCT', 'Fuga (Kamino Flecha de Fogo)', 'Expansão de Domínio: Santuário Malevolente', 'Execução Heian']
  },
  {
    id: 'mahoraga',
    name: 'General Divino Mahoraga',
    universe: 'Jujutsu Kaisen',
    archetype: 'brawler_titan',
    canFly: false,
    unlocked: false,
    stats: [880, 150, 94, 98, 99],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x1e293b, accentColor: 0xfacc15, skinColor: 0xf8fafc, wings: true, halo: true, weapon: 'sword', bareArms: true, scale: 1.26, bulk: 1.3 },
    sigs: ['Investida das Dez Sombras', 'Espada do Extermínio', 'Onda de Choque Adaptada', 'Corte Adaptativo do Mundo', 'Rugido Shikigami', 'Giro da Roda de Oito Cabos (Cura)', 'Adaptação a Qualquer Fenômeno', 'Pressão Espiritual', 'Adaptação Completa: Extermínio Total', 'Golpe da Espada Positiva']
  },
  {
    id: 'yuta',
    name: 'Yuta Okkotsu & Rika',
    universe: 'Jujutsu Kaisen',
    archetype: 'swordsman',
    canFly: false,
    unlocked: true,
    stats: [760, 190, 95, 93, 91],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x0f172a, accentColor: 0xf43f5e, hairStyle: 'short', hairColor: 0x0f172a, weapon: 'katana' },
    forms: [{ name: 'Manifestação Completa da Rainha Rika', multiplier: 1.78, auraColor: 0xf43f5e }],
    sigs: ['Corte Cópia Dhruv', 'Investida Katana Amaldiçoada', 'Combo Yuta & Rika', 'Fala Amaldiçoada: Não se Mova!', 'Escada de Jacó (Anjo)', 'Quebra-Céu (Uro)', 'Energia Ilimitada da Rika', 'Amor Mútuo Autêntico (Domínio)', 'Feixe Puro de Amor Verdadeiro', 'Black Flash da Katana']
  },
  {
    id: 'kenjaku',
    name: 'Kenjaku',
    universe: 'Jujutsu Kaisen',
    archetype: 'mystic_cosmic',
    canFly: false,
    unlocked: false,
    stats: [760, 180, 92, 92, 93],
    vis: { primaryColor: 0x1e1b4b, secondaryColor: 0xd97706, accentColor: 0xa855f7, cape: true, capeColor: 0xfacc15, hairStyle: 'long', hairColor: 0x0f172a },
    sigs: ['Maldição Grau Especial', 'Sistema Antigravitacional (Reversão)', 'Ventre Profano da Perdição', 'Uzumaki Máximo', 'Passo Milenar', 'Barreira Mestre Vazia', 'Enxame de Dez Mil Maldições', 'Técnica Reversa Ancestral', 'Expansão Sem Barreira + Mega Uzumaki', 'Mini-Uzumaki à Queima-Roupa']
  },
  {
    id: 'toji',
    name: 'Toji Fushiguro (Assassino de Feiticeiros)',
    universe: 'Jujutsu Kaisen',
    archetype: 'swordsman',
    canFly: false,
    unlocked: false,
    stats: [750, 120, 100, 96, 90],
    vis: { primaryColor: 0x0f172a, secondaryColor: 0xf8fafc, accentColor: 0xef4444, hairStyle: 'short', hairColor: 0x0f172a, bareArms: true, weapon: 'katana', bulk: 1.12 },
    sigs: ['Corrente de Mil Milhas', 'Velocidade Restrição Celestial', 'Combo Lança Invertida do Céu', 'Ponto Cego Zero Energia', 'Nuvem Brincalhona (Playful Cloud)', 'Tiros & Lâminas Táticas', 'Sentidos Sobre-Humanos', 'Espada Divisora de Almas', 'Anomalia Livre do Destino', 'Perfuração da Lança Invertida']
  },

  // ==========================================================================
  // BLEACH (+5 STRONGEST GODS, CAPTAINS & ESPADA -> 7 Bleach Total)
  // ==========================================================================
  {
    id: 'yhwach',
    name: 'Yhwach (O Todo-Poderoso)',
    universe: 'Bleach',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: true,
    stats: [910, 200, 98, 100, 99],
    vis: { primaryColor: 0x090d16, secondaryColor: 0xf8fafc, accentColor: 0xef4444, cape: true, capeColor: 0x090d16, hairStyle: 'long', hairColor: 0x0f172a, weapon: 'sword', glowEyes: true, halo: true },
    forms: [{ name: 'Rei das Almas Absorvido & The Almighty', multiplier: 1.96, auraColor: 0x090d16 }],
    sigs: ['Heilig Pfeil Sagrado', 'Sankt Altar (Roubo de Poder)', 'Reescrita do Futuro (The Almighty)', 'Torrente Negra do Rei das Almas', 'Hirenkyaku Divino', 'Blut Vene Anhaben', 'Olhos Oniscientes do Futuro', 'Auswählen (Luz da Seleção)', 'Colapso dos Três Mundos', 'Quebra de Bankai no Futuro']
  },
  {
    id: 'yamamoto',
    name: 'Genryusai Yamamoto',
    universe: 'Bleach',
    archetype: 'swordsman',
    canFly: true,
    unlocked: false,
    stats: [840, 185, 95, 99, 95],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x111827, accentColor: 0xf97316, cape: true, capeColor: 0xf8fafc, bald: true, weapon: 'katana' },
    forms: [{ name: 'Bankai: Zanka no Tachi (15 Milhões °C)', multiplier: 1.92, auraColor: 0xf97316 }],
    sigs: ['Ryujin Jakka Onda Solar', 'Shunpo do Comandante', 'Zanka no Tachi Leste: Kyokujitsujin', 'Corte Incinerador', 'Ennetsu Jigoku (Pilares de Fogo)', 'Jokaku Enjo', 'Zanka no Tachi Oeste: Manto de 15.000.000°C', 'Sul: Exército dos Mortos', 'Zanka no Tachi Norte: Tenchi Kaijin!', 'Cinzas Reduzidas ao Nada']
  },
  {
    id: 'kenpachi',
    name: 'Kenpachi Zaraki',
    universe: 'Bleach',
    archetype: 'swordsman',
    canFly: false,
    unlocked: true,
    stats: [860, 150, 95, 100, 96],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x111827, accentColor: 0xfacc15, cape: true, capeColor: 0xf8fafc, hairStyle: 'spiky', hairColor: 0x0f172a, weapon: 'sword', scale: 1.14, bulk: 1.2 },
    forms: [{ name: 'Shikai Nozarashi (Beba!)', multiplier: 1.58, auraColor: 0xfacc15 }, { name: 'Bankai Oni Berserker Carmesim', multiplier: 1.94, primaryColor: 0xdc2626, auraColor: 0xef4444 }],
    sigs: ['Onda de Pressão Reiatsu', 'Salto Demônio de Zaraki', 'Kendo de Duas Mãos', 'Corte Rasga-Espaço', 'Explosão Retirada do Tapa-Olho', 'Fúria Sem Limites', 'Instinto Selvagem Imortal', 'Corte Destruidor de Meteoro', 'Bankai: Carnificina do Demônio Berserker', 'Nada Que Eu Não Possa Cortar!']
  },
  {
    id: 'ichibe',
    name: 'Ichibe Hyosube (Divisão Zero)',
    universe: 'Bleach',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [850, 190, 96, 97, 96],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x0f172a, accentColor: 0x1e293b, cape: true, capeColor: 0xf8fafc, bald: true, weapon: 'staff', bulk: 1.18 },
    sigs: ['Respingo de Tinta Ichimonji', 'Senri Tsutensho (Palma de 1000 Ri)', 'Apagamento do Nome Verdadeiro', 'Tinta Negra de Todo o Universo', 'Passo do Monge', 'Santuário Oculto', 'Mãos e Pés Gigantes Divinos', 'Sabedoria Primordial', ' Shirafude Ichimonji: Mausoléu Futen Taisatsuryo', 'Renomeado para Formiga Negra']
  },
  {
    id: 'ulquiorra',
    name: 'Ulquiorra Cifer (4º Espada)',
    universe: 'Bleach',
    archetype: 'blaster',
    canFly: true,
    unlocked: false,
    stats: [760, 175, 98, 94, 91],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x0f172a, accentColor: 0x22c55e, skinColor: 0xf8fafc, hairStyle: 'horns', wings: true, glowEyes: true },
    forms: [{ name: 'Resurrección: Segunda Etapa', multiplier: 1.84, primaryColor: 0x090d16, auraColor: 0x22c55e }],
    sigs: ['Bala Esmeralda', 'Chuva de Luz Verde', 'Cero Oscuras Negro', 'Sonído Instantâneo', 'Explosão Desespero', 'Hierro Impenetrável', 'Chicotada de Cauda', 'Voo de Morcego Murciélago', 'Lanza del Relámpago (Ultimate)', 'Luz de la Luna Perfurante']
  },

  // ==========================================================================
  // DEMON SLAYER (+5 STRONGEST LEGENDS & UPPER MOONS -> 7 Demon Slayer Total)
  // ==========================================================================
  {
    id: 'yoriichi',
    name: 'Yoriichi Tsugikuni (Respiração do Sol)',
    universe: 'Demon Slayer',
    archetype: 'swordsman',
    canFly: false,
    unlocked: true,
    stats: [830, 165, 100, 99, 93],
    vis: { primaryColor: 0x7f1d1d, secondaryColor: 0x111827, accentColor: 0xf97316, hairStyle: 'long', hairColor: 0x450a0a, weapon: 'katana' },
    forms: [{ name: 'Estado Altruísta & Lâmina Vermelha', multiplier: 1.88, auraColor: 0xf97316 }],
    sigs: ['Arco-Íris Parélio', 'Investida Velocidade Divina', 'Carruagem de Fogo', 'Mundo Transparente Instantâneo', 'Halo Solar da Cabeça do Dragão', '1.500 Cortes num Piscar de Olhos', 'Postura Sem Espírito de Luta', 'Névoa de Calor', 'Décima Terceira Forma Original da Respiração do Sol', 'Corte Eterno Anti-Regeneração']
  },
  {
    id: 'muzan',
    name: 'Muzan Kibutsuji (Rei dos Onis)',
    universe: 'Demon Slayer',
    archetype: 'mystic_cosmic',
    canFly: false,
    unlocked: false,
    stats: [840, 175, 97, 97, 96],
    vis: { primaryColor: 0x0f172a, secondaryColor: 0xf8fafc, accentColor: 0xef4444, skinColor: 0xf8fafc, hairStyle: 'short', hairColor: 0xf8fafc, glowEyes: true },
    forms: [{ name: 'Forma de Combate Biocinética (19 Chicotes)', multiplier: 1.84, primaryColor: 0x7f1d1d, auraColor: 0xef4444 }],
    sigs: ['Sangue Venenoso Celular', 'Vórtice de Sucção Carnívoro', 'Tempestade de Chicotes nas Costas', 'Onda de Choque Elétrica Nervosa', 'Passo Predador Noturno', 'Biocinese de Cinco Cérebros', 'Tentáculos das Pernas', 'Regeneração Instantânea Absoluta', 'Massacre Carmesim do Rei Demônio', 'Perfuração Venenosa Letal']
  },
  {
    id: 'kokushibo',
    name: 'Kokushibo (Lua Superior 1)',
    universe: 'Demon Slayer',
    archetype: 'swordsman',
    canFly: false,
    unlocked: false,
    stats: [800, 165, 98, 97, 94],
    vis: { primaryColor: 0x4c1d95, secondaryColor: 0x111827, accentColor: 0xfacc15, hairStyle: 'long', hairColor: 0x0f172a, weapon: 'katana', glowEyes: true },
    forms: [{ name: 'Espada Longa de Carne & Seis Olhos', multiplier: 1.78, auraColor: 0xf43f5e }],
    sigs: ['Lua Negra: Palácio da Noite', 'Passo Lunar Sem Forma', 'Sétima Forma: Espelho do Infortúnio', 'Mundo Transparente', 'Vórtice de Luas Crescentes', 'Oitava Forma: Cauda do Dragão Lunar', 'Regeneração Lua Superior 1', 'Décima Quarta Forma: Calamidade', 'Décima Sexta Forma: Arco-Íris Lunar • Lua Fragmentada', 'Julgamento de Michikatsu']
  },
  {
    id: 'akaza',
    name: 'Akaza (Lua Superior 3)',
    universe: 'Demon Slayer',
    archetype: 'martial_ki',
    canFly: false,
    unlocked: true,
    stats: [760, 155, 97, 95, 92],
    vis: { primaryColor: 0xbe185d, secondaryColor: 0x1e3a8a, accentColor: 0x38bdf8, skinColor: 0xe2e8f0, hairStyle: 'short', hairColor: 0xf43f5e, bareArms: true, glowEyes: true },
    forms: [{ name: 'Bússola da Matança Desenvolvida', multiplier: 1.74, auraColor: 0x38bdf8 }],
    sigs: ['Estilo Ar (Socos de Vácuo)', 'Estilo Pernas: Coroa Divisora', 'Detecção da Bússola Instantânea', 'Estilo Esmagamento: Salgueiro de Dez Mil Folhas', 'Investida Estilo Soryu', 'Estilo Desordem', 'Regeneração Oni Superior', 'Estilo Aniquilação (Hakai Satsu)', 'Forma Final: Luz Prateada Caótica Azul!', 'Soco Perfurador Solar']
  },
  {
    id: 'gyomei',
    name: 'Gyomei Himejima (Hashira da Pedra)',
    universe: 'Demon Slayer',
    archetype: 'brawler_titan',
    canFly: false,
    unlocked: false,
    stats: [770, 135, 91, 97, 96],
    vis: { primaryColor: 0x365314, secondaryColor: 0x111827, accentColor: 0xfacc15, cape: true, capeColor: 0x3f6212, hairStyle: 'short', scale: 1.16, bulk: 1.24 },
    sigs: ['Avanço do Pilar da Pedra', 'Machado e Mangual Nichirin', 'Superfície da Terra Quebrada', 'Arremesso da Bola Espinhosa', 'Riolito: Reflexão Rápida', 'Marca da Pedra & Mundo Transparente', 'Pele da Rocha Vulcânica', 'Corrente Giratória Esmagadora', 'Quinta Forma: Roda de Pedra da Justiça!', 'Esmagamento do Mangual Carmesim']
  },

  // ==========================================================================
  // ONE PUNCH MAN (+5 STRONGEST COSMIC ENTITIES & S-CLASS -> 7 OPM Total)
  // ==========================================================================
  {
    id: 'cosmic_garou',
    name: 'Garou Cósmico (Medo Absoluto)',
    universe: 'One Punch Man',
    archetype: 'martial_ki',
    canFly: true,
    unlocked: true,
    stats: [910, 195, 100, 100, 98],
    vis: { primaryColor: 0x090d16, secondaryColor: 0x1e1b4b, accentColor: 0x38bdf8, skinColor: 0x0f172a, hairStyle: 'horns', hairColor: 0x38bdf8, glowEyes: true, halo: true },
    forms: [{ name: 'Modo: Saitama Copiado + Fissão Nuclear', multiplier: 1.96, auraColor: 0xfacc15 }],
    sigs: ['Punho da Fissão Nuclear', 'Punho da Água Corrente & Coração Explosivo', 'Portal Hiperespacial Copiado', 'Explosão de Raios Gama (GRB)', 'Investida Todas as Forças do Universo', 'Radiação Cósmica Letal', 'Cópia Instantânea de Poder', 'Soco Grave Nuclear', 'Explosão de Estrela de Nêutrons: Gamma Ray Burst', 'Soco Sério Copiado!']
  },
  {
    id: 'boros_playable',
    name: 'Lorde Boros (Dominador do Universo)',
    universe: 'One Punch Man',
    archetype: 'martial_ki',
    canFly: true,
    unlocked: true,
    stats: [850, 175, 99, 98, 94],
    vis: { primaryColor: 0x1e3a8a, secondaryColor: 0xfacc15, accentColor: 0xf472b6, skinColor: 0x38bdf8, hairStyle: 'saiyan', hairColor: 0xf472b6, armorChest: true, glowEyes: true, scale: 1.12 },
    forms: [{ name: 'Meteoric Burst (Explosão Meteórica)', multiplier: 1.9, primaryColor: 0xf8fafc, hairColor: 0xf8fafc, auraColor: 0xf472b6 }],
    sigs: ['Disparo de Energia Latente', 'Combo Dominador Galáctico', 'Velocidade Acima do Som', 'Canhão Peitoral Alienígena', 'Investida Meteoric Burst', 'Fusão da Nave Negra', 'Regeneração Instantânea Suprema', 'Joelhada até a Lua!', 'Canhão Rugido da Estrela em Colapso (Collapsing Star)!', 'Impacto Meteórico']
  },
  {
    id: 'opm_god',
    name: 'Deus (Entidade Cósmica)',
    universe: 'One Punch Man',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [940, 210, 95, 100, 100],
    vis: { primaryColor: 0x334155, secondaryColor: 0x1e293b, accentColor: 0xe0f2fe, skinColor: 0x64748b, bald: true, bareArms: true, halo: true, scale: 1.32, bulk: 1.24 },
    sigs: ['Esfera Lunar', 'Gravidade da Dimensão Superior', 'Fenda dos Cubos Negros', 'Raio de Concessão Cósmica', 'Aparição na Superfície da Lua', 'Corpo Dimensional Intangível', 'Avatares Cósmicos', 'Reversão Divina', 'Confisco da Vida e Julgamento Cósmico', 'Toque de Deus']
  },
  {
    id: 'blast',
    name: 'Blast (Classe S Rank 1)',
    universe: 'One Punch Man',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: false,
    stats: [850, 180, 100, 97, 96],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x1d4ed8, accentColor: 0x38bdf8, cape: true, capeColor: 0xf8fafc, armorChest: true, pauldrons: true, visor: true, emblem: 'core', bulk: 1.16 },
    sigs: ['Disparo Gravitacional', 'Gravity Knuckle (Punho da Gravidade)', 'Portais Hiperespaciais Duplos', 'Canhão Dimensional', 'Redirecionamento por Portal', 'Barreira Dimensional Esférica', 'Equipe Multiversal de Blast', 'Estabilização Espacial', 'Dimension Cannon: Banimento Hiperespacial', 'Punho Buraco Negro']
  },
  {
    id: 'tatsumaki',
    name: 'Tatsumaki (Tornado do Terror)',
    universe: 'One Punch Man',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: true,
    stats: [680, 195, 96, 97, 94],
    vis: { primaryColor: 0x090d16, secondaryColor: 0x111827, accentColor: 0x22c55e, hairStyle: 'spiky', hairColor: 0x22c55e, glowEyes: true, scale: 0.9 },
    sigs: ['Estilhaços Telecinéticos', 'Torção Psíquica da Cidade Z', 'Lança Gigante da Base Monstro', 'Feixe Psicocinético', 'Voo Esper Supersônico', 'Barreira Psíquica Inquebrável', 'Chuva de Rochas Orbitais', 'Foco Psíquico', 'Queda de Meteoro do Espaço & Torção Continental', 'Esmagamento Esper']
  },

  // ==========================================================================
  // ATTACK ON TITAN (+5 STRONGEST TITANS & ACKERMAN -> 7 AoT Total)
  // ==========================================================================
  {
    id: 'ymir_founder',
    name: 'Ymir Fritz (Titã Fundador Original)',
    universe: 'Attack on Titan',
    archetype: 'mystic_cosmic',
    canFly: false,
    unlocked: false,
    stats: [880, 190, 88, 99, 98],
    vis: { primaryColor: 0xe7e5e4, secondaryColor: 0x78350f, accentColor: 0x38bdf8, hairStyle: 'long', hairColor: 0xfde047, halo: true, scale: 1.28, bulk: 1.22 },
    sigs: ['Lança Óssea dos Caminhos', 'Pressão da Coordenada', 'Dimensão dos Caminhos Infinitos', 'Sopro de Vapor Primordial', 'Manifestação Instantânea', 'Costelas do Fundador', 'Titãs Antigos das Nove Eras', 'Reconstrução na Areia dos Caminhos', 'O Primeiro Titã: Despertar dos Milhares de Colossais', 'Esmagamento Primordial']
  },
  {
    id: 'zeke',
    name: 'Zeke Yeager (Titã Bestial)',
    universe: 'Attack on Titan',
    archetype: 'blaster',
    canFly: false,
    unlocked: false,
    stats: [760, 145, 84, 95, 92],
    vis: { primaryColor: 0x451a03, secondaryColor: 0x78350f, accentColor: 0xfacc15, skinColor: 0x78350f, hairStyle: 'short', hairColor: 0x451a03, bareArms: true, scale: 1.24, bulk: 1.32 },
    sigs: ['Arremesso Supersônico de Rocha', 'Barragem Artilharia de Pedras', 'Canhão Estilhaçador da Muralha', 'Investida de Braços Longos', 'Grito de Sangue Real', 'Endurecimento da Nuca', 'Titãs Puros Controlados', 'Salto Bestial', 'Bombardeio Completo de Shiganshina', 'Arremesso Perfurante Letal']
  },
  {
    id: 'armin',
    name: 'Armin Arlert (Titã Colossal)',
    universe: 'Attack on Titan',
    archetype: 'brawler_titan',
    canFly: false,
    unlocked: false,
    stats: [860, 155, 76, 99, 96],
    vis: { primaryColor: 0x991b1b, secondaryColor: 0xfca5a5, accentColor: 0xf97316, skinColor: 0xdc2626, bald: true, bareArms: true, scale: 1.36, bulk: 1.36 },
    sigs: ['Passo Devastador Colossal', 'Varredura de Braços Incandescentes', 'Onda de Vapor Fervente', 'Chute Quebra-Portão', 'Erupção Térmica', 'Regeneração a Vapor', 'Cortina de Vapor Impenetrável', 'Zona de Calor Extremo', 'Transformação Explosiva Nuclear do Colossal!', 'Pisada Apocalíptica']
  },
  {
    id: 'reiner',
    name: 'Reiner Braun (Titã Blindado)',
    universe: 'Attack on Titan',
    archetype: 'brawler_titan',
    canFly: false,
    unlocked: false,
    stats: [820, 125, 88, 94, 99],
    vis: { primaryColor: 0xd6d3d1, secondaryColor: 0x7f1d1d, accentColor: 0xf59e0b, hairStyle: 'spiky', hairColor: 0xfef08a, armorChest: true, pauldrons: true, metallic: true, scale: 1.2, bulk: 1.34 },
    sigs: ['Tackle Quebra-Muralha Maria', 'Combo Punhos Blindados', 'Impacto Sísmico Marleyano', 'Arremesso de Destroços', 'Sopro de Fogo Sob Pressão', 'Transferência de Consciência', 'Placas de Blindagem Total', 'Investida Implacável', 'Aríete Blindado de Força Máxima', 'Quebra-Costas Titânico']
  },
  {
    id: 'mikasa',
    name: 'Mikasa Ackerman',
    universe: 'Attack on Titan',
    archetype: 'swordsman',
    canFly: false,
    unlocked: true,
    stats: [660, 130, 99, 93, 88],
    vis: { primaryColor: 0x1e293b, secondaryColor: 0x991b1b, accentColor: 0xef4444, cape: true, capeColor: 0x991b1b, hairStyle: 'short', hairColor: 0x0f172a, weapon: 'katana' },
    sigs: ['Disparo de Lança do Trovão', 'Voo DMT Cachecol Vermelho', 'Dança Dupla de Lâminas Ultraduras', 'Ataque Relâmpago Ackerman', 'Explosão Dupla de Lanças do Trovão', 'Chuva de Lâminas', 'Instinto Protetor Ackerman', 'Emboscada Aérea', 'Despertar Ackerman: Tempestade Carmesim', 'Corte Final de Liberdade']
  }
];
