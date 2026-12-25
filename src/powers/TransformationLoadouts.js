// THE MULTIVERSE FIGHTS - V4 Signature Power Mechanics Mapper & Full Transformation Loadouts
// 1. Upgrades every character's skills from generic projectiles into unmistakable Blox-Fruits/Anime 3D spectacles
//    (Army Summons, Rasenshurikens, Hollow Purple Fusion, Falling Meteors, Colossal Sky Fists, Serpentine Dragons,
//    Slash Hurricanes, Glacier Crystal Fans, Accretion Black Holes, Lightning Kirin Storms, Hold-to-Charge Beams!).
// 2. Switches the ENTIRE 10-skill loadout dynamically whenever a character transforms!

// Helper to create a rich V4 skill entry
function sk(name, mechanic, dmg, cd, cost, range, color, extra = {}) {
  return {
    name,
    mechanic,
    damage: dmg,
    cooldown: cd,
    energyCost: cost,
    range,
    color,
    holdable: Boolean(
      extra.holdable ||
        mechanic === 'beam' ||
        mechanic === 'charged_blast' ||
        mechanic === 'rasenshuriken' ||
        mechanic === 'meteor_rain' ||
        mechanic === 'colossal_fist' ||
        mechanic === 'black_hole_pull'
    ),
    ...extra
  };
}

// Bespoke Complete Transformation Loadouts for Iconic Characters!
// Whenever transformIndex >= 0, we select the matching tier loadout so EVERY button P1..P8 + Ultimate changes!
export const BESPOKE_FORM_LOADOUTS = {
  // ==========================================================================
  // NARUTO UZUMAKI (Changes completely across Tail Cloak -> 4/6 Tails -> Sage/KCM -> Six Paths / Baryon!)
  // ==========================================================================
  naruto: [
    // Tier A (Forms 0, 1, 2: 1 to 3 Tails Cloak)
    {
      matchForms: [0, 1, 2],
      skills: [
        sk('Garras Carmesins da Raposa', 'slash_hurricane', 48, 2.4, 12, 9, 0xef4444),
        sk('Braço Esticado de Chakra Vermelho', 'dash_assault', 52, 3.4, 14, 16, 0xef4444),
        sk('Rugido Sônico da Kyuubi', 'conqueror_haki', 58, 5.2, 20, 13, 0xdc2626),
        sk('Exército de Clones Furiosos', 'army_summon', 46, 10.5, 26, 16, 0xf97316, { armyType: 'clone', armyCount: 4 }),
        sk('Rasengan Vermelho Violento (Segure)', 'rasenshuriken', 66, 5.5, 22, 24, 0xef4444, { holdable: true }),
        sk('Onda Sísmica das Caudas', 'colossal_fist', 64, 6.8, 24, 14, 0xdc2626),
        sk('Salto Predador Bestial', 'teleport_strike', 50, 4.0, 15, 18, 0xef4444),
        sk('Manto Fervente Regenerativo', 'regeneration', 0, 11.0, 18, 5, 0xef4444),
        sk('Rasengan Vermelho Cataclísmico do Vale do Fim', 'domain_ultimate', 145, 15.0, 55, 22, 0xef4444),
        sk('Rasgo Selvagem da Raposa', 'world_slash', 88, 8.5, 30, 26, 0xdc2626)
      ]
    },
    // Tier B (Forms 3, 4: 4 Tails & 6 Tails Berserk Mini-Kurama!)
    {
      matchForms: [3, 4],
      skills: [
        sk('Bijuudama Concentrada (Segure p/ Crescer)', 'charged_blast', 78, 4.2, 22, 34, 0x991b1b, { holdable: true }),
        sk('Feixe Contínuo da Besta de Caudas', 'beam', 76, 5.8, 26, 34, 0xdc2626, { holdable: true, width: 1.3 }),
        sk('Mãos Subterrâneas de Chakra', 'glacier_eruption', 64, 5.0, 20, 16, 0xb91c1c),
        sk('Furacão Corrosivo de Seis Caudas', 'slash_hurricane', 68, 6.0, 22, 11, 0xef4444),
        sk('Chuva de Esferas Bijuu', 'meteor_rain', 72, 7.5, 26, 20, 0xdc2626),
        sk(' Rugido Devastador de Orochimaru', 'conqueror_haki', 66, 5.5, 20, 14, 0xef4444),
        sk('Investida Esqueleto Kurama', 'dash_assault', 60, 3.8, 15, 16, 0xb91c1c),
        sk('Sangue Fervente Imortal', 'shield_barrier', 34, 8.5, 18, 6, 0xdc2626),
        sk('Bijuudama Colossal de Seis Caudas!', 'domain_ultimate', 158, 15.0, 58, 24, 0xb91c1c),
        sk('Esmagamento da Garra Gigante', 'colossal_fist', 92, 8.5, 30, 16, 0xdc2626)
      ]
    },
    // Tier C (Forms 5, 6: Sage Mode & KCM Golden Kurama!)
    {
      matchForms: [5, 6],
      skills: [
        sk('Arte Sábia: Rasenshuriken Gigante (Segure)', 'rasenshuriken', 76, 4.5, 20, 30, 0x38bdf8, { holdable: true }),
        sk('Exército de Clones Dourados KCM', 'army_summon', 56, 10.0, 26, 18, 0xfacc15, { armyType: 'clone', armyCount: 5 }),
        sk('Barragem Odama Rasengan Gigante', 'meteor_rain', 74, 6.5, 24, 18, 0xfacc15),
        sk('Cintilação Relâmpago Amarelo', 'teleport_strike', 62, 3.6, 15, 22, 0xfacc15),
        sk('Punho Kata dos Sapos / Braços Planetários', 'colossal_fist', 70, 6.0, 22, 15, 0xf59e0b),
        sk('Avatar Cabeça de Kurama: Feixe Dourado', 'beam', 78, 6.0, 26, 34, 0xfacc15, { holdable: true, width: 1.25 }),
        sk('Rugido Sábio de Monte Myoboku', 'conqueror_haki', 64, 5.5, 20, 13, 0xfacc15),
        sk('Energia Natural Infinita', 'regeneration', 0, 10.5, 18, 5, 0x22c55e),
        sk('Modo Kurama Completo: Super Bijuudama!', 'domain_ultimate', 165, 15.0, 58, 25, 0xfacc15),
        sk('Rasengan Planetário Triplo', 'dragon_serpent', 90, 8.0, 28, 28, 0xfacc15)
      ]
    },
    // Tier D (Forms 7, 8: Six Paths Gudoudamas & Baryon Mode!)
    {
      matchForms: [7, 8],
      skills: [
        sk('Rasenshuriken de Lava & Magnetismo (Segure)', 'rasenshuriken', 88, 4.2, 20, 32, 0xf97316, { holdable: true }),
        sk('Lanças Perfurantes Gudoudama', 'world_slash', 82, 3.8, 18, 34, 0x111827),
        sk('Exército de Avatares Asura Kurama', 'army_summon', 66, 10.5, 28, 18, 0xfacc15, { armyType: 'clone', armyCount: 5 }),
        sk('Impacto Nuclear Baryon (Drena Vida)', 'colossal_fist', 92, 5.5, 24, 16, 0xef4444),
        sk('Chuva de 9 Bijuudama Rasenshurikens', 'meteor_rain', 90, 7.0, 28, 22, 0xfacc15),
        sk('Feixe Fusão Solar Baryon', 'beam', 92, 5.8, 26, 36, 0xef4444, { holdable: true, width: 1.4 }),
        sk('Cúpula Absoluta da Busca da Verdade', 'shield_barrier', 48, 8.0, 20, 7, 0xfacc15),
        sk('Salto Dimensional Instantâneo', 'teleport_strike', 74, 3.4, 15, 24, 0xf97316),
        sk('Arte Sábia: Duplo Ultra Rasenshuriken Planetário!', 'domain_ultimate', 180, 15.0, 60, 26, 0xf97316),
        sk('Dragão Dourado de Nove Caudas', 'dragon_serpent', 98, 7.5, 28, 30, 0xfacc15)
      ]
    }
  ],

  // ==========================================================================
  // SON GOKU (Changes across Kaioken -> Super Saiyan 1/2/3 -> God/Blue -> Ultra Instinct!)
  // ==========================================================================
  goku: [
    {
      matchForms: [0], // Kaioken x20
      skills: [
        sk('Kamehameha Kaioken x20 (Segure)', 'beam', 78, 4.8, 24, 34, 0xef4444, { holdable: true, width: 1.2 }),
        sk('Investida Meteoro Carmesim', 'dash_assault', 64, 3.2, 14, 16, 0xef4444),
        sk('Explosão de Aura Rubra', 'conqueror_haki', 68, 5.5, 20, 13, 0xdc2626),
        sk('Barragem Furiosa Kaioken', 'rapid_barrage', 58, 3.0, 15, 28, 0xef4444, { count: 8 }),
        sk('Punho Sônico Ascendente', 'colossal_fist', 70, 6.0, 22, 14, 0xef4444),
        sk('Zanzoken Triplo', 'teleport_strike', 58, 3.6, 15, 22, 0xef4444),
        sk('Onda Cortante de Ki', 'world_slash', 66, 5.0, 18, 30, 0xf97316),
        sk('Segundo Fôlego Saiyajin', 'regeneration', 0, 11.0, 18, 5, 0xef4444),
        sk('Super Genki Dama Planetária!', 'domain_ultimate', 155, 15.0, 58, 25, 0x38bdf8),
        sk('Esfera Destrutiva Carregada', 'charged_blast', 84, 7.0, 26, 34, 0xef4444, { holdable: true })
      ]
    },
    {
      matchForms: [1, 2, 3], // SSJ1, SSJ2, SSJ3
      skills: [
        sk('Super Kamehameha Dourado (Segure)', 'beam', 84, 4.8, 24, 36, 0x38bdf8, { holdable: true, width: 1.3 }),
        sk('Punho do Dragão Dourado (Dragon Fist!)', 'dragon_serpent', 90, 6.0, 24, 30, 0xfacc15),
        sk('Tempestade Bioelétrica SSJ2/SSJ3', 'lightning_kirin', 76, 5.5, 22, 16, 0xfacc15),
        sk('Teletransporte Kamehameha à Queima-Roupa', 'teleport_strike', 72, 3.8, 16, 22, 0x38bdf8),
        sk('Chuva Furiosa de Esferas Douradas', 'meteor_rain', 76, 6.5, 24, 20, 0xfacc15),
        sk('Explosão Sísmica Super Saiyajin 3', 'conqueror_haki', 78, 5.8, 22, 14, 0xfacc15),
        sk('Remanescentes de Velocidade', 'army_summon', 58, 10.5, 26, 16, 0xfacc15, { armyType: 'clone', armyCount: 3 }),
        sk('Escudo de Ki Dourado', 'shield_barrier', 38, 8.5, 18, 6, 0xfacc15),
        sk('Punho do Dragão Supremo & Genki Dama SSJ3!', 'domain_ultimate', 168, 15.0, 58, 26, 0xfacc15),
        sk('Big Bang Kamehameha Esférico', 'charged_blast', 92, 7.5, 28, 34, 0xfacc15, { holdable: true })
      ]
    },
    {
      matchForms: [4, 5], // SSJ God & SSJ Blue
      skills: [
        sk('Kamehameha Divino Blue (Segure)', 'beam', 90, 4.5, 24, 38, 0x06b6d4, { holdable: true, width: 1.38 }),
        sk('God Bind (Prisão Gravitacional Divina)', 'black_hole_pull', 74, 6.0, 22, 18, 0xf43f5e),
        sk('Hakai de Goku (Esfera Destruidora)', 'charged_blast', 94, 7.0, 28, 32, 0xa855f7, { holdable: true }),
        sk('Dragão Divino Carmesim-Azul', 'dragon_serpent', 88, 6.0, 24, 30, 0x38bdf8),
        sk('Investida Blue Kaioken x20', 'chidori_rush', 82, 3.8, 16, 18, 0xef4444),
        sk('Explosão de Ki Divino', 'conqueror_haki', 80, 5.5, 22, 15, 0x38bdf8),
        sk('Cura do Deus Super Saiyajin', 'regeneration', 0, 10.0, 18, 5, 0xf43f5e),
        sk('Disparo Perfurante de Dedo God', 'world_slash', 78, 4.2, 18, 36, 0xf43f5e),
        sk('Limite Quebrado: Kamehameha Blue Kaioken x20!', 'domain_ultimate', 176, 15.0, 60, 26, 0x38bdf8),
        sk('Impacto Meteoro Celestial', 'colossal_fist', 92, 7.5, 26, 16, 0x06b6d4)
      ]
    },
    {
      matchForms: [6, 7], // Ultra Instinct Omen & Mastered Ultra Instinct!
      skills: [
        sk('Kamehameha Supremo do Instinto Superior (Segure)', 'beam', 98, 4.2, 24, 40, 0xe0f2fe, { holdable: true, width: 1.48 }),
        sk('Soar Invisível de Mil Golpes Prateados', 'slash_hurricane', 90, 4.0, 18, 12, 0xffffff),
        sk('Avatar Gigante de Luz do Instinto Superior!', 'colossal_fist', 98, 5.8, 26, 18, 0xe0f2fe),
        sk('Dragão Prateado da Galáxia', 'dragon_serpent', 94, 5.8, 24, 32, 0xf8fafc),
        sk('Deslize no Kamehameha Instantâneo', 'teleport_strike', 86, 3.2, 15, 24, 0xffffff),
        sk('Julgamento Estelar (Chuva de Galáxias)', 'meteor_rain', 92, 6.5, 26, 22, 0xbae6fd),
        sk('Esquiva Autônoma Perfeita', 'shield_barrier', 52, 7.5, 18, 7, 0xffffff),
        sk('Pulso Cósmico Prateado', 'conqueror_haki', 88, 5.0, 20, 16, 0xffffff),
        sk('Domínio dos Deuses: Galáxia do Instinto Superior!', 'domain_ultimate', 188, 15.0, 60, 28, 0xffffff),
        sk('Soco Transcendente do Vazio', 'world_slash', 96, 6.5, 26, 36, 0xe0f2fe)
      ]
    }
  ],

  // ==========================================================================
  // DOCTOR DOOM (Army of Doombots + Cosmic Siphon + Battleworld God Emperor!)
  // ==========================================================================
  doctor_doom: [
    {
      matchForms: [0, 1, 2],
      skills: [
        sk('Invocar Exército da Latvéria (Legião de Doombots!)', 'army_summon', 66, 9.0, 26, 20, 0x22c55e, { armyType: 'doombot', armyCount: 5 }),
        sk('Canhão Arcano-Cósmico de Doom (Segure)', 'beam', 88, 5.0, 24, 36, 0x22c55e, { holdable: true, width: 1.35 }),
        sk('Singularidade Negra dos Beyonders (Segure)', 'black_hole_pull', 82, 6.0, 24, 18, 0x10b981, { holdable: true }),
        sk('Bombardeio Orbital de Satélites da Latvéria', 'orbital_strike', 84, 6.5, 24, 22, 0x38bdf8),
        sk('Tempestade de Relâmpagos Esmeralda', 'lightning_kirin', 80, 5.5, 22, 16, 0x22c55e),
        sk('Mão Colossal do Imperador Deus', 'colossal_fist', 88, 6.2, 24, 16, 0xfacc15),
        sk('Domo Místico-Tecnológico Inviolável', 'shield_barrier', 46, 8.0, 20, 7, 0x22c55e),
        sk('Plataforma Temporal Instantânea', 'teleport_strike', 74, 3.8, 16, 22, 0x22c55e),
        sk('Domínio do Mundo Bélico: Julgamento do Imperador Deus!', 'domain_ultimate', 182, 15.0, 60, 26, 0xfacc15),
        sk('Queda de Meteoros do Mundo Bélico', 'meteor_rain', 90, 7.0, 28, 22, 0x22c55e)
      ]
    }
  ],

  // ==========================================================================
  // IRON MAN (Hulkbuster / Godbuster Heavy Artillery + Iron Legion Army!)
  // ==========================================================================
  iron_man: [
    {
      matchForms: [0, 1, 2],
      skills: [
        sk('Protocolo Festa em Casa: Exército Legião de Ferro!', 'army_summon', 62, 9.5, 26, 20, 0x38bdf8, { armyType: 'iron_legion', armyCount: 5 }),
        sk('Mega Unibeam Peitoral Máximo (Segure)', 'beam', 88, 5.0, 24, 36, 0x38bdf8, { holdable: true, width: 1.4 }),
        sk('Satélite Veronica: Bombardeio Orbital Stark', 'orbital_strike', 84, 6.2, 24, 22, 0xf97316),
        sk('Punho Pneumático Colossal Hulkbuster!', 'colossal_fist', 86, 5.8, 22, 15, 0xf59e0b),
        sk('Chuva de Mísseis Jericho Termobáricos', 'meteor_rain', 82, 6.5, 24, 20, 0xef4444),
        sk('Investida Propulsora Mach-10', 'chidori_rush', 74, 3.6, 15, 18, 0x38bdf8),
        sk('Cúpula Nano-Escudo Godbuster', 'shield_barrier', 44, 8.0, 18, 7, 0x38bdf8),
        sk('Pulso EMP de Sobrecarga Elétrica', 'lightning_kirin', 78, 5.5, 20, 16, 0x22d3ee),
        sk('Arsenal Total Stark: Canhão Godbuster Planetário!', 'domain_ultimate', 175, 15.0, 60, 26, 0x38bdf8),
        sk('Lâmina de Plasma Corta-Titãs', 'world_slash', 84, 6.5, 24, 34, 0x38bdf8)
      ]
    }
  ],

  // ==========================================================================
  // RYOMEN SUKUNA (Shibuya -> Meguna Mahoraga Army -> True Heian 4-Arms!)
  // ==========================================================================
  sukuna_playable: [
    {
      matchForms: [0, 1, 2],
      skills: [
        sk('Rede Mundial de Cortes: Desmantelar!', 'slash_hurricane', 86, 3.6, 18, 12, 0xef4444),
        sk('Corte que Corta o Mundo (Segure)', 'world_slash', 94, 5.0, 24, 38, 0xf8fafc, { holdable: true }),
        sk('Fuga (Kamino): Flecha de Fogo Termobárica!', 'meteor_rain', 92, 6.5, 26, 20, 0xf97316),
        sk('Invocar Mahoraga & Bestas das Sombras!', 'army_summon', 68, 10.5, 28, 18, 0xfacc15, { armyType: 'shikigami', armyCount: 3 }),
        sk('Kamutoke: Tempestade de Raios Amaldiçoados', 'lightning_kirin', 82, 5.2, 22, 16, 0xfacc15),
        sk('Clivar Teia de Aranha (Racha a Arena)', 'colossal_fist', 84, 5.8, 22, 15, 0xdc2626),
        sk('Passo Demoníaco de Quatro Braços', 'teleport_strike', 74, 3.6, 15, 22, 0xef4444),
        sk('Energia Amaldiçoada Reversa Máxima', 'regeneration', 0, 10.0, 18, 5, 0xef4444),
        sk('Expansão de Domínio: Santuário Malevolente!', 'domain_ultimate', 184, 15.0, 60, 26, 0xdc2626, { domainType: 'malevolent_shrine' }),
        sk('Pressão do Rei das Maldições', 'conqueror_haki', 80, 5.5, 20, 15, 0xef4444)
      ]
    }
  ],

  // ==========================================================================
  // SATORU GOJO (Awakened Six Eyes -> Hollow Purple Fusion + Infinite Void!)
  // ==========================================================================
  gojo: [
    {
      matchForms: [0, 1],
      skills: [
        sk('Vazio Roxo 200% (Fusão Azul + Vermelho!)', 'hollow_purple', 96, 6.0, 26, 38, 0xa855f7, { holdable: true }),
        sk('Saída Máxima: Azul (Buraco Negro Atrator)', 'black_hole_pull', 80, 5.2, 22, 18, 0x0ea5e9, { holdable: true }),
        sk('Reversão deFeitiço: Vermelho Explosivo', 'conqueror_haki', 82, 4.8, 20, 14, 0xef4444),
        sk('Órbita Dupla de Esferas Azuis', 'slash_hurricane', 78, 5.5, 20, 11, 0x38bdf8),
        sk('Feixe Ilimitado dos Seis Olhos (Segure)', 'beam', 86, 5.2, 24, 36, 0x38bdf8, { holdable: true, width: 1.3 }),
        sk('Teleporte Espacial Comprimido + Black Flash', 'teleport_strike', 78, 3.5, 15, 24, 0x38bdf8),
        sk('Mugen Absoluto (Barreira Intocável)', 'shield_barrier', 45, 8.0, 18, 7, 0x38bdf8),
        sk('Circuito de Cura Reversa (RCT)', 'regeneration', 0, 10.0, 18, 5, 0x38bdf8),
        sk('Expansão de Domínio: Vazio Infinito (Muryokusho)!', 'domain_ultimate', 182, 15.0, 60, 26, 0x38bdf8, { domainType: 'infinite_void' }),
        sk('Detonação Remota do Vazio Roxo Irrestrito!', 'meteor_rain', 94, 7.2, 28, 22, 0xa855f7)
      ]
    }
  ],

  // ==========================================================================
  // MONKEY D. LUFFY (Gear 2 -> Gear 4 -> Gear 5 Sun God Nika!)
  // ==========================================================================
  luffy: [
    {
      matchForms: [0, 1, 2], // Gear 2 & Gear 4
      skills: [
        sk('King Kong Gun Colossal! (Segure)', 'colossal_fist', 86, 5.5, 24, 16, 0xef4444, { holdable: true }),
        sk('Explosão de Haki do Rei Conquistador!', 'conqueror_haki', 80, 5.0, 20, 15, 0xdc2626),
        sk('Python: Serpente Culverin Perseguidora', 'dragon_serpent', 82, 5.5, 22, 28, 0xef4444),
        sk('Jet / Kong Organ Gatling Furacão', 'slash_hurricane', 78, 4.2, 18, 10, 0xf97316),
        sk('Red Roc Meteoro Incandescente', 'meteor_rain', 82, 6.2, 24, 18, 0xf97316),
        sk('Soru Propulsão Elástica', 'chidori_rush', 70, 3.5, 14, 18, 0xef4444),
        sk('Tankman Borracha Blindada', 'shield_barrier', 40, 8.5, 18, 6, 0x991b1b),
        sk('Carne de Banquete Pirata', 'regeneration', 0, 10.5, 18, 5, 0x22c55e),
        sk('Over Kong Gun Supremo de Onigashima!', 'domain_ultimate', 170, 15.0, 58, 24, 0xef4444),
        sk('Leo Bazooka Onda Dupla', 'world_slash', 84, 6.0, 22, 30, 0xef4444)
      ]
    },
    {
      matchForms: [3], // Gear 5 Sun God Nika!
      skills: [
        sk('Gomu Gomu no Bajrang Gun (Punho Ilha Colossal!)', 'colossal_fist', 98, 5.2, 26, 18, 0xf8fafc, { holdable: true }),
        sk('Gomu Gomu no Kaminari (Arremesso de Relâmpago!)', 'lightning_kirin', 90, 4.6, 22, 18, 0xfef08a),
        sk('Haki do Rei Supremo dos Tambores da Libertação!', 'conqueror_haki', 88, 4.8, 20, 16, 0xef4444),
        sk('Dawn Star Gun (Soco Atravessa-Crânio)', 'teleport_strike', 84, 3.4, 15, 22, 0xffffff),
        sk('Gigante Nika: Pular Corda com Dragão', 'slash_hurricane', 86, 5.0, 22, 13, 0xf8fafc),
        sk('Chão de Borracha Eruptivo', 'glacier_eruption', 82, 5.2, 20, 16, 0xf8fafc),
        sk('Liberdade Toon Force Invulnerável', 'shield_barrier', 50, 8.0, 18, 7, 0xffffff),
        sk('Batida do Coração de Joy Boy', 'regeneration', 0, 9.5, 18, 5, 0xffffff),
        sk('Despertar do Deus do Sol Nika: Bajrang Cataclismo!', 'domain_ultimate', 186, 15.0, 60, 28, 0xffffff),
        sk('Dawn Rocket Supersônico', 'dragon_serpent', 92, 6.0, 24, 30, 0xf8fafc)
      ]
    }
  ],

  // ==========================================================================
  // SASUKE, KAKASHI & MADARA (Susanoo & Six Paths Transformations!)
  // ==========================================================================
  sasuke: [
    {
      matchForms: [0, 1, 2, 3, 4],
      skills: [
        sk('Kirin: Dragão do Trovão Celestial!', 'lightning_kirin', 90, 5.2, 24, 18, 0x38bdf8),
        sk('Espada Colossal do Susanoo Perfeito', 'world_slash', 88, 4.2, 20, 36, 0x818cf8, { holdable: true }),
        sk('Chibaku Tensei (Satélite Gravitacional)', 'black_hole_pull', 84, 6.0, 24, 18, 0xa855f7, { holdable: true }),
        sk('Inferno Kagutsuchi: Furacão Amaterasu', 'slash_hurricane', 82, 5.0, 22, 12, 0x7c3aed),
        sk('Investida Chidori Ônix Rinnegan', 'chidori_rush', 80, 3.6, 15, 18, 0x818cf8),
        sk('Flecha Perfurante do Susanoo de Indra (Segure)', 'beam', 88, 5.2, 24, 38, 0x818cf8, { holdable: true, width: 1.35 }),
        sk('Amenotejikara (Troca Espacial Instantânea)', 'teleport_strike', 76, 3.4, 15, 24, 0xa855f7),
        sk('Armadura Absoluta do Susanoo', 'shield_barrier', 48, 8.0, 18, 7, 0x818cf8),
        sk('Susanoo de Indra: Flecha de Indra Cataclísmica!', 'domain_ultimate', 180, 15.0, 60, 26, 0x818cf8),
        sk('Chuva de Meteoros Flamejantes Uchiha', 'meteor_rain', 86, 6.8, 26, 20, 0xef4444)
      ]
    }
  ],
  kakashi: [
    {
      matchForms: [0, 1, 2],
      skills: [
        sk('Kamui Shuriken Gigante do Susanoo!', 'rasenshuriken', 88, 4.6, 22, 32, 0x38bdf8, { holdable: true }),
        sk('Kamui Raikiri (Investida Intangível Relâmpago)', 'chidori_rush', 84, 3.6, 16, 20, 0x38bdf8),
        sk('Corte Colossal da Katana do Susanoo Azul', 'world_slash', 86, 4.5, 20, 36, 0x38bdf8),
        sk('Vórtice Dimensional do Kamui', 'black_hole_pull', 80, 5.8, 22, 18, 0x0284c7),
        sk('Dragão do Trovão Copiado', 'dragon_serpent', 82, 5.8, 22, 28, 0x38bdf8),
        sk('Exército de Clones & Cães Ninjas', 'army_summon', 58, 10.0, 24, 16, 0x38bdf8, { armyType: 'clone', armyCount: 4 }),
        sk('Intangibilidade Obito Duplo Mangekyou', 'shield_barrier', 46, 8.0, 18, 7, 0x38bdf8),
        sk('Teleporte Dimensional Kamui', 'teleport_strike', 74, 3.5, 15, 22, 0x38bdf8),
        sk('Susanoo Perfeito DMS: Julgamento Kamui Raikiri!', 'domain_ultimate', 176, 15.0, 58, 26, 0x38bdf8),
        sk('Tempestade Relâmpago do Sexto Hokage', 'lightning_kirin', 84, 5.5, 22, 16, 0x38bdf8)
      ]
    }
  ],
  madara_playable: [
    {
      matchForms: [0, 1, 2],
      skills: [
        sk('Tengai Shinsei: Queda de Duplo Meteoro Colossal!', 'meteor_rain', 96, 5.8, 26, 22, 0xf97316, { holdable: true }),
        sk('Exército de Sombras do Limbo & Clones Susanoo!', 'army_summon', 70, 9.5, 28, 20, 0x38bdf8, { armyType: 'susanoo_clone', armyCount: 4 }),
        sk('Corte do Susanoo Quebra-Montanhas', 'world_slash', 90, 4.2, 20, 38, 0x2563eb),
        sk('Arte Sábia: Presa da Luz (Feixe Velocidade da Luz)', 'beam', 90, 5.0, 24, 38, 0xf43f5e, { holdable: true, width: 1.3 }),
        sk('Chibaku Tensei Planetário Múltiplo', 'black_hole_pull', 86, 6.0, 24, 18, 0xa855f7),
        sk('Arte Sábia: Relâmpago Yin Inton Raiha', 'lightning_kirin', 84, 5.2, 22, 16, 0xa855f7),
        sk('Esfera Gudoudama Protetora', 'shield_barrier', 50, 8.0, 18, 7, 0x111827),
        sk('Imortalidade da Árvore Divina Shinju', 'regeneration', 0, 10.0, 18, 5, 0x22c55e),
        sk('Tsukuyomi Infinito & Devastação Celestial!', 'domain_ultimate', 186, 15.0, 60, 28, 0xf43f5e),
        sk('Majestosa Destruição do Dragão de Fogo', 'dragon_serpent', 88, 5.8, 24, 30, 0xef4444)
      ]
    }
  ],

  // ==========================================================================
  // SUPERMAN & ICHIGO (Solar God & True Bankai Loadouts!)
  // ==========================================================================
  superman: [
    {
      matchForms: [0, 1, 2],
      skills: [
        sk('Visão de Calor Orbital Prime (Segure)', 'beam', 92, 4.4, 22, 38, 0xef4444, { holdable: true, width: 1.35 }),
        sk('Soco Quebra-Realidade de Um Milhão de Sóis!', 'colossal_fist', 94, 5.5, 24, 16, 0xfacc15, { holdable: true }),
        sk('Era Glacial: Muralha Ártica Kryptoniana', 'glacier_eruption', 82, 5.2, 20, 18, 0x38bdf8),
        sk('Onda de Choque Estelar Dourada', 'conqueror_haki', 86, 5.0, 20, 16, 0xfacc15),
        sk('Voo Rasante Velocidade Acima da Luz', 'chidori_rush', 82, 3.4, 15, 20, 0xfacc15),
        sk('Tornado Supersônico Kryptoniano', 'slash_hurricane', 80, 5.2, 20, 12, 0x38bdf8),
        sk('Armadura Solar Dourada Invulnerável', 'shield_barrier', 50, 8.0, 18, 7, 0xfacc15),
        sk('Absorção Direta do Núcleo do Sol', 'regeneration', 0, 10.0, 18, 5, 0xfacc15),
        sk('Supernova Solar Prime One Million!', 'domain_ultimate', 185, 15.0, 60, 28, 0xfacc15),
        sk('Queda Orbital Meteórica', 'meteor_rain', 88, 6.5, 24, 20, 0xf59e0b)
      ]
    }
  ],
  ichigo: [
    {
      matchForms: [0, 1, 2, 3, 4],
      skills: [
        sk('Getsuga Jujishou Colossal (Cruz Dupla • Segure)', 'world_slash', 92, 4.0, 20, 38, 0xfacc15, { holdable: true }),
        sk('Gran Rey Cero + Getsuga Tenshou (Segure)', 'beam', 90, 5.0, 24, 38, 0xef4444, { holdable: true, width: 1.38 }),
        sk('Furacão Reiatsu de Tensa Zangetsu', 'slash_hurricane', 86, 4.6, 20, 12, 0xef4444),
        sk('Sonído Transcendente Vasto Lorde', 'chidori_rush', 82, 3.4, 15, 20, 0xef4444),
        sk('Pressão Espiritual Esmagadora', 'conqueror_haki', 84, 5.0, 20, 15, 0xdc2626),
        sk('Miragens de Alta Velocidade Bankai', 'army_summon', 60, 10.0, 24, 16, 0xef4444, { armyType: 'clone', armyCount: 4 }),
        sk('Blut Vene & Hierro Completo', 'shield_barrier', 46, 8.0, 18, 7, 0x38bdf8),
        sk('Regeneração Instantânea Hollow', 'regeneration', 0, 10.0, 18, 5, 0xef4444),
        sk('Mugetsu & True Bankai: Corte do Fim do Céu!', 'domain_ultimate', 184, 15.0, 60, 28, 0xef4444),
        sk('Dragão Negro de Mugetsu', 'dragon_serpent', 90, 6.0, 24, 30, 0xdc2626)
      ]
    }
  ]
};

// Intelligent Mechanic Upgrader: Converts EVERY character's base 10 skills from generic balls/beams
// into signature Blox-Fruits/Anime 3D mechanics based on skill name, character identity & universe!
export function upgradeCharacterBaseSkillsToV4(charObj) {
  const accent = charObj.visual?.accentColor ?? 0x38bdf8;

  const upgradedSkills = (charObj.skills || []).map((skill, idx) => {
    const nm = (skill.name || '').toLowerCase();
    let mech = skill.mechanic;
    let holdable = false;
    let extra = {};

    if (idx === 8 || mech === 'ultimate' || mech === 'domain_ultimate') {
      mech = 'domain_ultimate';
    } else if (/rasenshuriken|shuriken gigante|disco|glaive/i.test(nm)) {
      mech = 'rasenshuriken';
      holdable = true;
    } else if (/vazio roxo|hollow purple/i.test(nm)) {
      mech = 'hollow_purple';
      holdable = true;
    } else if (
      /clones|legião|drones|exército|doombots|sentinelas|invocação|matilha|caminhos|sombras|limbo|avatares|variantes|corvos|titãs|mahoraga/i.test(
        nm
      ) ||
      mech === 'summon'
    ) {
      mech = 'army_summon';
      extra.armyCount = 4;
      extra.armyType = /doom/i.test(charObj.id)
        ? 'doombot'
        : /iron|ultron|cyborg|genos|kang|beetle/i.test(charObj.id)
        ? 'iron_legion'
        : 'clone';
    } else if (
      /meteoro|tengai|chuva|bombardeio|jericho|mísseis|ryusei|bijuudama|supernova|fuga|flecha de fogo|arremesso de lua|planeta/i.test(
        nm
      )
    ) {
      mech = 'meteor_rain';
      holdable = true;
    } else if (/orbital|satélite|laser orbital|mother flame|tiamat/i.test(nm)) {
      mech = 'orbital_strike';
    } else if (
      /dragão|kirin|serpente|cobra|culverin|hidra|ryusoken|susanoo.*flecha|pavão|tigre/i.test(nm)
    ) {
      mech = 'dragon_serpent';
    } else if (
      /gelo|glacial|ártic|geada|nevasca|estacas|espinhos|madeira|árvores|areia|cristal|pedra/i.test(
        nm
      )
    ) {
      mech = 'glacier_eruption';
    } else if (
      /relâmpago|trovão|raio de zeus|kaminari|mjolnir|aton|raikiri|chidori|elétric|emp|choque/i.test(
        nm
      )
    ) {
      mech = mech === 'dash_assault' ? 'chidori_rush' : 'lightning_kirin';
    } else if (
      /gravidade|singularidade|buraco negro|kurouzu|chibaku|bansho|azul|azarath|poço|kamui/i.test(
        nm
      ) ||
      mech === 'gravity_well'
    ) {
      mech = 'black_hole_pull';
      holdable = true;
    } else if (
      /bajrang|king kong|gigant|esmagamento|terremoto|colossal|pisada|buda|mil mãos|smash|soco sério|hulk|massa infinita/i.test(
        nm
      )
    ) {
      mech = 'colossal_fist';
      holdable = true;
    } else if (
      /getsuga|desmantelar|clivar|corte|espada|lâmina|katanas|santoryu|ashura|dança|tatsumaki|tornado|turbilhão|garras/i.test(
        nm
      )
    ) {
      mech =
        mech === 'area_nova' || mech === 'melee_flurry' || /tornado|turbilhão|dança|fúria|rede/i.test(nm)
          ? 'slash_hurricane'
          : 'world_slash';
    } else if (/haki|rugido|pressão|shinra tensei|explosão de ki|kaioken|onda|impacto sísmico/i.test(nm) || mech === 'area_nova') {
      mech = 'conqueror_haki';
    } else if (mech === 'dash_assault') {
      mech = 'chidori_rush';
    } else if (mech === 'elemental_storm' || mech === 'dimensional_rift') {
      mech = 'slash_hurricane';
    } else if (mech === 'sniper_pierce') {
      mech = 'world_slash';
    } else if (mech === 'melee_flurry') {
      mech = 'colossal_fist';
    }

    if (mech === 'beam' || mech === 'charged_blast' || mech === 'world_slash') {
      holdable = true;
    }

    return {
      ...skill,
      mechanic: mech,
      holdable,
      color: skill.color ?? accent,
      ...extra
    };
  });

  return {
    ...charObj,
    baseSkills: upgradedSkills,
    skills: upgradedSkills
  };
}

// Returns a completely NEW 10-skill transformed loadout when ANY of the 175 characters transforms!
export function getTransformedLoadout(charData, formIndex, formObj) {
  if (formIndex < 0 || !formObj) {
    return charData.baseSkills || charData.skills;
  }

  // 1. Check bespoke handcrafted transformation loadouts first
  const bespokeTiers = BESPOKE_FORM_LOADOUTS[charData.id];
  if (bespokeTiers) {
    const matched =
      bespokeTiers.find((t) => t.matchForms.includes(formIndex)) ||
      bespokeTiers[bespokeTiers.length - 1];
    if (matched && matched.skills) {
      return matched.skills;
    }
  }

  // 2. Dynamic Awakened Form Loadout Evolution for every other character in the 175 roster!
  // Evolves names, swaps mechanics to heavier cataclysmic anime tiers, boosts AoE & colors to match the transformation!
  const formColor = formObj.auraColor ?? charData.visual?.accentColor ?? 0xfacc15;
  const formTag = (formObj.name || 'Desperto').split('(')[0].trim();
  const base = charData.baseSkills || charData.skills;

  const awakenedCycle = [
    'world_slash',
    'beam',
    'meteor_rain',
    'chidori_rush',
    'colossal_fist',
    'black_hole_pull',
    'army_summon',
    'lightning_kirin',
    'domain_ultimate',
    'dragon_serpent'
  ];

  return base.map((skItem, idx) => {
    if (skItem.mechanic === 'regeneration' || skItem.mechanic === 'shield_barrier') {
      return {
        ...skItem,
        name: `${skItem.name} [${formTag}]`,
        color: formColor
      };
    }
    const evolvedMech = idx === 8 ? 'domain_ultimate' : awakenedCycle[idx % awakenedCycle.length];
    return {
      ...skItem,
      name: idx === 8 ? `${formTag}: ${skItem.name}` : `${skItem.name} Supremo`,
      mechanic: evolvedMech,
      damage: Math.round((skItem.damage || 45) * 1.25),
      range: Math.max(20, (skItem.range || 18) * 1.2),
      color: formColor,
      holdable:
        evolvedMech === 'beam' ||
        evolvedMech === 'meteor_rain' ||
        evolvedMech === 'colossal_fist' ||
        evolvedMech === 'black_hole_pull' ||
        evolvedMech === 'world_slash',
      armyCount: 4,
      armyType: 'clone'
    };
  });
}
