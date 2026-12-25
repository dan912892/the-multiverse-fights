// THE MULTIVERSE FIGHTS - V3 Canonical Multi-Stage Transformations, Story/Movie Skins & Era Variants
// Upgrades major protagonists, rivals, villains & cosmic gods with full anime/manga/comic transformation ladders
// (with physical 3D morphs: 1..9 Kurama tails, Susanoo avatars, Gudoudamas, Heian 4-arms, Gear 5 Hagoromo clouds, SSJ3 mane, giant scale),
// authentic story/movie skins, Domain Expansion / signature Ultimates, and playable Era Variants!

export const CANONICAL_CHARACTER_OVERRIDES = {
  // --- NARUTO UNIVERSE ---
  naruto: {
    customSkins: [
      { id: 'naruto_shippuden', name: 'Naruto Shippuden (Jaqueta Laranja & Preta)', primaryColor: 0xea580c, secondaryColor: 0x111827, accentColor: 0x38bdf8, capeColor: 0xdc2626, auraColor: 0xfacc15, metallic: false },
      { id: 'naruto_classic', name: 'Naruto Clássico (Jaqueta Laranja & Azul)', primaryColor: 0xf97316, secondaryColor: 0x1d4ed8, accentColor: 0x38bdf8, capeColor: 0xf8fafc, auraColor: 0xf97316, metallic: false },
      { id: 'naruto_sage_cloak', name: 'Manto Vermelho Modo Sábio (Saga Pain)', primaryColor: 0xdc2626, secondaryColor: 0x111827, accentColor: 0xfacc15, capeColor: 0xb91c1c, auraColor: 0xfacc15, metallic: false },
      { id: 'naruto_hokage', name: 'Sétimo Hokage (Manto Branco & Chamas)', primaryColor: 0xf97316, secondaryColor: 0xf8fafc, accentColor: 0xfacc15, capeColor: 0xf8fafc, auraColor: 0xfacc15, metallic: false }
    ],
    transformations: [
      { name: 'Manto da Raposa: 1 Cauda', multiplier: 1.2, auraColor: 0xef4444, tails: 1, tailColor: 0xef4444 },
      { name: 'Manto da Raposa: 2 Caudas', multiplier: 1.28, auraColor: 0xef4444, tails: 2, tailColor: 0xef4444 },
      { name: 'Manto da Raposa: 3 Caudas', multiplier: 1.36, auraColor: 0xdc2626, tails: 3, tailColor: 0xdc2626 },
      { name: 'Fúria Kurama: 4 Caudas (Sangue Negro)', multiplier: 1.48, primaryColor: 0x7f1d1d, skinGlow: 0xdc2626, auraColor: 0xdc2626, tails: 4, tailColor: 0xb91c1c },
      { name: 'Fúria Kurama: 6 Caudas (Esqueleto)', multiplier: 1.6, primaryColor: 0x991b1b, secondaryColor: 0xf8fafc, skinGlow: 0xef4444, auraColor: 0xef4444, tails: 6, tailColor: 0xdc2626 },
      { name: 'Modo Sábio dos Sapos', multiplier: 1.68, primaryColor: 0xdc2626, auraColor: 0xf59e0b },
      { name: 'Modo Chakra da Kurama (KCM Dourado)', multiplier: 1.82, primaryColor: 0xfacc15, hairColor: 0xfef08a, auraColor: 0xfacc15, tails: 9, tailColor: 0xfacc15 },
      { name: 'Modo Sábio dos Seis Caminhos (Gudoudamas)', multiplier: 2.02, primaryColor: 0xfacc15, secondaryColor: 0x111827, auraColor: 0xfef08a, tails: 9, tailColor: 0xfacc15, gudoudama: true },
      { name: 'Modo Baryon (Fusão Nuclear Kurama)', multiplier: 2.25, primaryColor: 0xf8fafc, secondaryColor: 0xdc2626, auraColor: 0xf97316, tails: 9, tailColor: 0xef4444, hagoromo: true, hagoromoColor: 0xef4444 }
    ],
    ultimateOverride: {
      name: 'Seis Caminhos: Ultra Big Ball Rasenshuriken',
      mechanic: 'domain_ultimate',
      domainType: 'kurama_cataclysm',
      damage: 148,
      color: 0xfacc15
    }
  },
  sasuke: {
    customSkins: [
      { id: 'sasuke_hebi', name: 'Início Shippuden (Túnica Branca Hebi)', primaryColor: 0xf8fafc, secondaryColor: 0x312e81, accentColor: 0x38bdf8, capeColor: 0x1e1b4b, auraColor: 0x38bdf8, metallic: false },
      { id: 'sasuke_classic', name: 'Sasuke Clássico (Traje Azul Uchiha)', primaryColor: 0x1e3a8a, secondaryColor: 0xf8fafc, accentColor: 0x38bdf8, capeColor: 0x1e3a8a, auraColor: 0x38bdf8, metallic: false },
      { id: 'sasuke_taka', name: 'Manto Akatsuki (Nuvens Vermelhas)', primaryColor: 0x0f172a, secondaryColor: 0xdc2626, accentColor: 0xef4444, capeColor: 0x090d16, auraColor: 0xa855f7, metallic: false },
      { id: 'sasuke_rinnegan', name: 'Final da Guerra / Sasuke Adulto (Capa Negra)', primaryColor: 0x1e293b, secondaryColor: 0x0f172a, accentColor: 0xa855f7, capeColor: 0x0f172a, auraColor: 0x818cf8, metallic: false }
    ],
    transformations: [
      { name: 'Sharingan de 3 Tomoes', multiplier: 1.25, auraColor: 0xef4444 },
      { name: 'Marca da Maldição Nível 2 (Asas Negras)', multiplier: 1.45, hairColor: 0x312e81, skinGlow: 0x475569, auraColor: 0x7e22ce },
      { name: 'Mangekyou Sharingan Eterno', multiplier: 1.62, auraColor: 0xa855f7 },
      { name: 'Susanoo Blindado de Indra', multiplier: 1.85, auraColor: 0x818cf8, susanoo: true, susanooColor: 0x7c3aed },
      { name: 'Susanoo Perfeito Rinnegan (9 Bijuus)', multiplier: 2.15, auraColor: 0x60a5fa, susanoo: true, susanooColor: 0x6366f1 }
    ],
    ultimateOverride: {
      name: 'Susanoo de Indra: Flecha de Indra Suprema',
      mechanic: 'domain_ultimate',
      domainType: 'indra_storm',
      damage: 146,
      color: 0x818cf8
    }
  },
  kakashi: {
    customSkins: [
      { id: 'kakashi_jounin', name: 'Colete Jounin de Konoha Clássico', primaryColor: 0x166534, secondaryColor: 0x1e293b, accentColor: 0x38bdf8, capeColor: 0xf8fafc, auraColor: 0x38bdf8, metallic: false },
      { id: 'kakashi_anbu', name: 'Uniforme Tático ANBU Raiz', primaryColor: 0x334155, secondaryColor: 0x0f172a, accentColor: 0xef4444, capeColor: 0x0f172a, auraColor: 0x38bdf8, metallic: true },
      { id: 'kakashi_war', name: '4ª Grande Guerra Shinobi', primaryColor: 0x14532d, secondaryColor: 0x0f172a, accentColor: 0x38bdf8, capeColor: 0x166534, auraColor: 0x38bdf8, metallic: false },
      { id: 'kakashi_hokage', name: 'Sexto Hokage (Manto Branco & Vermelho)', primaryColor: 0xf8fafc, secondaryColor: 0xdc2626, accentColor: 0x38bdf8, capeColor: 0xf8fafc, auraColor: 0x38bdf8, metallic: false }
    ],
    transformations: [
      { name: 'Sharingan do Ninja Copiador', multiplier: 1.3, auraColor: 0x38bdf8 },
      { name: 'Mangekyou Sharingan (Kamui)', multiplier: 1.52, auraColor: 0x0284c7 },
      { name: 'Susanoo Perfeito Duplo Mangekyou (Obito)', multiplier: 2.05, auraColor: 0x38bdf8, susanoo: true, susanooColor: 0x38bdf8 }
    ]
  },
  itachi: {
    transformations: [
      { name: 'Mangekyou Sharingan Tsukuyomi', multiplier: 1.4, auraColor: 0xef4444 },
      { name: 'Susanoo Carmesim (Espelho de Yata & Totsuka)', multiplier: 1.92, auraColor: 0xf97316, susanoo: true, susanooColor: 0xf97316 }
    ]
  },
  madara_playable: {
    customSkins: [
      { id: 'madara_rikudou', name: 'Sábio dos Seis Caminhos (Manto Branco Divino)', primaryColor: 0xf8fafc, secondaryColor: 0x111827, accentColor: 0xf43f5e, capeColor: 0xf8fafc, auraColor: 0xf43f5e, metallic: false },
      { id: 'madara_armor', name: 'Armadura Vermelha Clássica dos Reinos Combatentes', primaryColor: 0x991b1b, secondaryColor: 0x0f172a, accentColor: 0x38bdf8, capeColor: 0x7f1d1d, auraColor: 0x38bdf8, metallic: true },
      { id: 'madara_edo', name: 'Edo Tensei Rinnegan Renascido', primaryColor: 0x7f1d1d, secondaryColor: 0x1e293b, accentColor: 0xa855f7, capeColor: 0x450a0a, auraColor: 0xa855f7, metallic: true },
      { id: 'madara_rinnesharingan', name: 'Tsukuyomi Infinito (3º Olho Desperto)', primaryColor: 0xfef2f2, secondaryColor: 0x881337, accentColor: 0xef4444, capeColor: 0xf8fafc, auraColor: 0xef4444, metallic: false }
    ],
    transformations: [
      { name: 'Mangekyou Sharingan Eterno', multiplier: 1.38, auraColor: 0xef4444 },
      { name: 'Susanoo Perfeito Colossal Azul', multiplier: 1.76, auraColor: 0x38bdf8, susanoo: true, susanooColor: 0x2563eb },
      { name: 'Modo Sábio dos Seis Caminhos (9 Gudoudamas)', multiplier: 2.18, primaryColor: 0xf8fafc, hairColor: 0xf8fafc, auraColor: 0xf43f5e, gudoudama: true, hagoromo: true, hagoromoColor: 0xf8fafc }
    ],
    ultimateOverride: {
      name: 'Tsukuyomi Infinito & Tengai Shinsei Duplo',
      mechanic: 'domain_ultimate',
      domainType: 'infinite_tsukuyomi',
      damage: 155,
      color: 0xf43f5e
    }
  },
  obito: {
    transformations: [
      { name: 'Mangekyou Kamui Intangível', multiplier: 1.42, auraColor: 0xf97316 },
      { name: 'Jinchuuriki do Dez-Caudas (Gudoudamas)', multiplier: 1.96, primaryColor: 0xf8fafc, auraColor: 0xef4444, gudoudama: true }
    ]
  },
  might_guy: {
    transformations: [
      { name: '3º Portão da Vida & 5º Portão', multiplier: 1.32, skinGlow: 0xdc2626, auraColor: 0x22c55e },
      { name: '6º Portão da Visão (Pavão da Manhã)', multiplier: 1.55, auraColor: 0x22c55e },
      { name: '7º Portão da Maravilha (Vapor Azul)', multiplier: 1.78, auraColor: 0x38bdf8 },
      { name: '8º Portão da Morte (Besta Vermelha de Sangue)', multiplier: 2.22, primaryColor: 0x7f1d1d, hairColor: 0xef4444, skinGlow: 0xef4444, auraColor: 0xef4444 }
    ]
  },

  // --- DRAGON BALL UNIVERSE ---
  goku: {
    customSkins: [
      { id: 'goku_z', name: 'Gi Clássico Tartaruga (Saga Z)', primaryColor: 0xf97316, secondaryColor: 0x1d4ed8, accentColor: 0x38bdf8, auraColor: 0xfacc15, metallic: false },
      { id: 'goku_super', name: 'Gi Mestre Whis (Dragon Ball Super)', primaryColor: 0xea580c, secondaryColor: 0x334155, accentColor: 0x38bdf8, auraColor: 0x38bdf8, metallic: false },
      { id: 'goku_yardrat', name: 'Armadura Estelar de Yardrat', primaryColor: 0xf8fafc, secondaryColor: 0x991b1b, accentColor: 0xfacc15, auraColor: 0xfacc15, metallic: true },
      { id: 'goku_end_z', name: 'Gi Azul Mestre (Final do DBZ / GT)', primaryColor: 0x0284c7, secondaryColor: 0xf8fafc, accentColor: 0xfacc15, auraColor: 0xfacc15, metallic: false }
    ],
    transformations: [
      { name: 'Kaioken x20 Carmesim', multiplier: 1.28, skinGlow: 0xef4444, auraColor: 0xef4444 },
      { name: 'Super Saiyajin 1', multiplier: 1.45, hairColor: 0xfacc15, auraColor: 0xfacc15 },
      { name: 'Super Saiyajin 2 (Raios Bioelétricos)', multiplier: 1.6, hairColor: 0xfde047, auraColor: 0xfacc15 },
      { name: 'Super Saiyajin 3 (Juba Longa Dourada)', multiplier: 1.76, hairColor: 0xfacc15, auraColor: 0xfacc15, longHairMorph: true },
      { name: 'Super Saiyajin God (Divino Rubro)', multiplier: 1.9, hairColor: 0xe11d48, auraColor: 0xf43f5e },
      { name: 'Super Saiyajin Blue', multiplier: 2.04, hairColor: 0x38bdf8, auraColor: 0x06b6d4 },
      { name: 'Instinto Superior Presságio (Omen)', multiplier: 2.15, hairColor: 0x1e293b, auraColor: 0xe2e8f0 },
      { name: 'Instinto Superior Completo (Prateado)', multiplier: 2.3, hairColor: 0xf8fafc, auraColor: 0xffffff }
    ]
  },
  vegeta: {
    customSkins: [
      { id: 'veg_cell', name: 'Armadura Saiyajin Clássica (Saga Cell)', primaryColor: 0x1d4ed8, secondaryColor: 0xf8fafc, accentColor: 0xfacc15, auraColor: 0xfacc15, metallic: true },
      { id: 'veg_buu', name: 'Traje Sem Armadura (Saga Majin Boo)', primaryColor: 0x1e3a8a, secondaryColor: 0x1d4ed8, accentColor: 0xfacc15, auraColor: 0xfacc15, metallic: false },
      { id: 'veg_whis', name: 'Armadura Cinza Whis (Dragon Ball Super)', primaryColor: 0x334155, secondaryColor: 0xf8fafc, accentColor: 0x38bdf8, auraColor: 0x38bdf8, metallic: true },
      { id: 'veg_scouter', name: 'Armadura Imperial com Ombreiras (Saga Saiyajin)', primaryColor: 0x1e3a8a, secondaryColor: 0xd97706, accentColor: 0xef4444, auraColor: 0xa855f7, metallic: true }
    ],
    transformations: [
      { name: 'Super Saiyajin', multiplier: 1.44, hairColor: 0xfacc15, auraColor: 0xfacc15 },
      { name: 'Majin Vegeta SSJ2', multiplier: 1.62, hairColor: 0xfde047, auraColor: 0xf59e0b },
      { name: 'Super Saiyajin God', multiplier: 1.82, hairColor: 0xe11d48, auraColor: 0xf43f5e },
      { name: 'Super Saiyajin Blue Evolução', multiplier: 2.04, hairColor: 0x2563eb, auraColor: 0x38bdf8 },
      { name: 'Ultra Ego (Instinto Destruidor Hakai)', multiplier: 2.26, hairColor: 0x6b21a8, auraColor: 0xd946ef }
    ]
  },
  frieza: {
    transformations: [
      { name: 'Forma Final 100% Poder Total', multiplier: 1.38, auraColor: 0xef4444 },
      { name: 'Freeza Dourado', multiplier: 1.78, primaryColor: 0xfacc15, secondaryColor: 0x7e22ce, auraColor: 0xfacc15 },
      { name: 'Black Freeza (Imperador Supremo)', multiplier: 2.22, primaryColor: 0x090d16, secondaryColor: 0xe2e8f0, auraColor: 0xd946ef }
    ]
  },

  // --- ONE PIECE UNIVERSE ---
  luffy: {
    customSkins: [
      { id: 'luffy_classic', name: 'Colete Vermelho Clássico (East Blue / Marineford)', primaryColor: 0xdc2626, secondaryColor: 0x1d4ed8, accentColor: 0xf8fafc, auraColor: 0xef4444, metallic: false },
      { id: 'luffy_timeskip', name: 'Camisa Aberta & Faixa Amarela (Pós-Timeskip)', primaryColor: 0xb91c1c, secondaryColor: 0xfacc15, accentColor: 0xef4444, auraColor: 0xf97316, metallic: false },
      { id: 'luffy_onigashima', name: 'Capa Preta de Capitão Yonkou (Onigashima)', primaryColor: 0xdc2626, secondaryColor: 0x090d16, accentColor: 0xfacc15, capeColor: 0x090d16, auraColor: 0xfacc15, metallic: false },
      { id: 'luffy_egghead', name: 'Traje Futurista Ilha Egghead', primaryColor: 0xe11d48, secondaryColor: 0xf8fafc, accentColor: 0x38bdf8, auraColor: 0xf8fafc, metallic: false }
    ],
    transformations: [
      { name: 'Gear 2 (Vapor & Sangue Acelerado)', multiplier: 1.34, skinGlow: 0xf43f5e, auraColor: 0xf43f5e },
      { name: 'Gear 4: Boundman (Haki Armamento)', multiplier: 1.62, primaryColor: 0x111827, secondaryColor: 0x991b1b, auraColor: 0xef4444, hagoromo: true, hagoromoColor: 0xe2e8f0 },
      { name: 'Gear 4: Snakeman (Velocidade)', multiplier: 1.8, primaryColor: 0x7f1d1d, auraColor: 0xf43f5e, hagoromo: true, hagoromoColor: 0xf8fafc },
      { name: 'Gear 5: Deus do Sol Nika (Despertar)', multiplier: 2.22, primaryColor: 0xf8fafc, secondaryColor: 0xf8fafc, hairColor: 0xf8fafc, auraColor: 0xffffff, hagoromo: true, hagoromoColor: 0xffffff }
    ]
  },

  // --- JUJUTSU KAISEN UNIVERSE (DOMAIN EXPANSION ULTIMATES!) ---
  sukuna_playable: {
    customSkins: [
      { id: 'sukuna_yuji', name: 'Receptáculo Yuji (Quimono Claro & Tatuagens)', primaryColor: 0xf8fafc, secondaryColor: 0x111827, accentColor: 0xef4444, auraColor: 0xef4444, metallic: false },
      { id: 'sukuna_shibuya', name: 'Incidente de Shibuya (Uniforme Rasgado)', primaryColor: 0x0f172a, secondaryColor: 0x991b1b, accentColor: 0xef4444, auraColor: 0xdc2626, metallic: false },
      { id: 'sukuna_megumi', name: 'Receptáculo Megumi (Manto Negro Dez Sombras)', primaryColor: 0x090d16, secondaryColor: 0xf8fafc, accentColor: 0x38bdf8, auraColor: 0xef4444, metallic: false },
      { id: 'sukuna_heian', name: 'Era Heian Original (Rei das Maldições)', primaryColor: 0xe7e5e4, secondaryColor: 0x7f1d1d, accentColor: 0xef4444, auraColor: 0xef4444, metallic: false }
    ],
    transformations: [
      { name: 'Sukuna 15 Dedos (Despertar de Shibuya)', multiplier: 1.48, auraColor: 0xef4444 },
      { name: 'Sukuna 20 Dedos & Roda de Mahoraga', multiplier: 1.82, auraColor: 0xfacc15 },
      { name: 'Encarnação Original Era Heian (4 Braços)', multiplier: 2.22, skinGlow: 0x7f1d1d, auraColor: 0xdc2626, extraArms: true }
    ],
    ultimateOverride: {
      name: 'Expansão de Domínio: Santuário Malevolente',
      mechanic: 'domain_ultimate',
      domainType: 'malevolent_shrine',
      damage: 162,
      color: 0xdc2626
    }
  },
  gojo: {
    customSkins: [
      { id: 'gojo_jujutsu', name: 'Uniforme Jujutsu Clássico (Venda Negra)', primaryColor: 0x0f172a, secondaryColor: 0x1e293b, accentColor: 0x38bdf8, auraColor: 0x38bdf8, metallic: false },
      { id: 'gojo_shinjuku', name: 'Batalha de Shinjuku (Traje Toji Preto & Branco)', primaryColor: 0x111827, secondaryColor: 0xf8fafc, accentColor: 0xa855f7, auraColor: 0x38bdf8, metallic: false },
      { id: 'gojo_hidden_inv', name: 'Inventário Oculto (Jovem Seis Olhos)', primaryColor: 0x1e3a8a, secondaryColor: 0x0f172a, accentColor: 0x38bdf8, auraColor: 0x38bdf8, metallic: false },
      { id: 'gojo_haori', name: 'Haori Branco Cerimonial do Clã Gojo', primaryColor: 0xf8fafc, secondaryColor: 0x0284c7, accentColor: 0x38bdf8, auraColor: 0xa855f7, metallic: false }
    ],
    transformations: [
      { name: 'Seis Olhos Revelados (Mugen Máximo)', multiplier: 1.55, auraColor: 0x38bdf8 },
      { name: 'Despertar Euforia (Energia Reversa + Vazio Roxo)', multiplier: 2.1, auraColor: 0xa855f7, hagoromo: true, hagoromoColor: 0x38bdf8 }
    ],
    ultimateOverride: {
      name: 'Expansão de Domínio: Vazio Infinito (Muryokusho)',
      mechanic: 'domain_ultimate',
      domainType: 'infinite_void',
      damage: 158,
      color: 0x38bdf8
    }
  },

  // --- BLEACH, DEMON SLAYER, BOKU NO HERO & OPM ---
  ichigo: {
    customSkins: [
      { id: 'ichigo_shihakusho', name: 'Shihakusho Clássico Shinigami', primaryColor: 0x0f172a, secondaryColor: 0xf8fafc, accentColor: 0x38bdf8, capeColor: 0x0f172a, auraColor: 0x38bdf8, metallic: false },
      { id: 'ichigo_bankai_coat', name: 'Sobretudo Negro Tensa Zangetsu', primaryColor: 0x090d16, secondaryColor: 0x991b1b, accentColor: 0xef4444, capeColor: 0x090d16, auraColor: 0xef4444, metallic: false },
      { id: 'ichigo_tybw', name: 'Armadura Divisão Zero (Guerra Sangrenta)', primaryColor: 0x111827, secondaryColor: 0xf8fafc, accentColor: 0xfacc15, capeColor: 0xdc2626, auraColor: 0xfacc15, metallic: true },
      { id: 'ichigo_mugetsu', name: 'Manto Cinza Getsuga Final (Mugetsu)', primaryColor: 0x1e293b, secondaryColor: 0x090d16, accentColor: 0x090d16, capeColor: 0x090d16, auraColor: 0xef4444, metallic: false }
    ],
    transformations: [
      { name: 'Bankai: Tensa Zangetsu', multiplier: 1.44, primaryColor: 0x090d16, auraColor: 0xef4444 },
      { name: 'Máscara Hollow Vizard', multiplier: 1.66, auraColor: 0xdc2626 },
      { name: 'Vasto Lorde (Full Hollow)', multiplier: 1.9, primaryColor: 0xf8fafc, hairColor: 0xf97316, auraColor: 0xef4444, longHairMorph: true },
      { name: 'Mugetsu (Getsuga Tenshou Final)', multiplier: 2.08, hairColor: 0x090d16, primaryColor: 0x1e293b, auraColor: 0x64748b, longHairMorph: true },
      { name: 'Horn of Salvation + True Bankai', multiplier: 2.25, primaryColor: 0xf8fafc, hairColor: 0xf97316, auraColor: 0xfacc15 }
    ]
  },
  deku: {
    transformations: [
      { name: 'One For All 8% Shoot Style', multiplier: 1.28, auraColor: 0x22c55e },
      { name: 'One For All 45% + Chicote Negro', multiplier: 1.54, auraColor: 0x10b981 },
      { name: 'Dark Deku Vigilante (6 Individualidades)', multiplier: 1.8, primaryColor: 0x0f172a, auraColor: 0x14b8a6 },
      { name: 'One For All 100% Infinito + Gearshift Overdrive', multiplier: 2.16, hairColor: 0x38bdf8, auraColor: 0x38bdf8 }
    ]
  },

  // --- MARVEL & DC CANONICAL MOVIE / COMIC SKINS & FORMS ---
  doctor_doom: {
    customSkins: [
      { id: 'doom_classic_green', name: 'Clássico das HQs (Túnica Verde & Máscara de Titânio)', primaryColor: 0x15803d, secondaryColor: 0xcbd5e1, accentColor: 0x22c55e, capeColor: 0x166534, auraColor: 0x22c55e, metallic: true },
      { id: 'doom_god_white', name: 'Imperador Deus Destino (Túnica Branca & Ouro)', primaryColor: 0xf8fafc, secondaryColor: 0xd4af37, accentColor: 0x38bdf8, capeColor: 0xf8fafc, auraColor: 0xfacc15, metallic: true },
      { id: 'doom_cinema', name: 'Armadura Metálica Escura (Visual dos Filmes)', primaryColor: 0x1e293b, secondaryColor: 0x94a3b8, accentColor: 0x10b981, capeColor: 0x064e3b, auraColor: 0x10b981, metallic: true },
      { id: 'doom_future_found', name: 'Fundação Futuro (Traje Branco & Máscara Prata)', primaryColor: 0xe2e8f0, secondaryColor: 0x334155, accentColor: 0x38bdf8, capeColor: 0xf1f5f9, auraColor: 0x38bdf8, metallic: true }
    ],
    transformations: [
      { name: 'Sobrecarga Arcana de Latvéria', multiplier: 1.5, auraColor: 0x22c55e },
      { name: 'Armadura Destruidora Asgardiana', multiplier: 1.82, primaryColor: 0x334155, auraColor: 0x38bdf8 },
      { name: 'Imperador Deus Destino (Poder dos Beyonders)', multiplier: 2.22, primaryColor: 0xf8fafc, secondaryColor: 0xfacc15, auraColor: 0xfacc15, hagoromo: true, hagoromoColor: 0xfacc15 }
    ],
    ultimateOverride: {
      name: 'Domínio do Mundo Bélico: Julgamento de Doom',
      mechanic: 'domain_ultimate',
      domainType: 'battleworld_doom',
      damage: 156,
      color: 0x22c55e
    }
  },
  iron_man: {
    customSkins: [
      { id: 'im_mk85', name: 'Mark LXXXV Clássica (Vermelho & Ouro Cinema)', primaryColor: 0xb91c1c, secondaryColor: 0xf59e0b, accentColor: 0x38bdf8, auraColor: 0x38bdf8, metallic: true },
      { id: 'im_silver_centurion', name: 'Centurião Prateado (Vermelho & Prata HQs)', primaryColor: 0x991b1b, secondaryColor: 0xe2e8f0, accentColor: 0x38bdf8, auraColor: 0x38bdf8, metallic: true },
      { id: 'im_superior', name: 'Homem de Ferro Superior (Endo-Sym Branca)', primaryColor: 0xf8fafc, secondaryColor: 0xcbd5e1, accentColor: 0x38bdf8, auraColor: 0x38bdf8, metallic: true },
      { id: 'im_stealth', name: 'Armadura Furtiva Stealth (Preto & Ouro)', primaryColor: 0x0f172a, secondaryColor: 0xfacc15, accentColor: 0xef4444, auraColor: 0xfacc15, metallic: true }
    ],
    transformations: [
      { name: 'Modo Bleeding Edge Nano-Overdrive', multiplier: 1.45, auraColor: 0x38bdf8 },
      { name: 'Armadura Hulkbuster Mark XLIV', multiplier: 1.78, primaryColor: 0x991b1b, secondaryColor: 0xfacc15, auraColor: 0xf97316, scaleBoost: 1.32 },
      { name: 'Armadura Godbuster Cósmica', multiplier: 2.15, primaryColor: 0xf8fafc, secondaryColor: 0x38bdf8, auraColor: 0xfacc15 }
    ]
  },
  superman: {
    customSkins: [
      { id: 'sup_classic', name: 'Clássico Metrópolis (Azul, Vermelho & Ouro)', primaryColor: 0x1d4ed8, secondaryColor: 0xdc2626, accentColor: 0xfacc15, capeColor: 0xdc2626, auraColor: 0xfacc15, metallic: false },
      { id: 'sup_black_solar', name: 'Traje Solar de Regeneração (Preto & Prata)', primaryColor: 0x0f172a, secondaryColor: 0xe2e8f0, accentColor: 0xef4444, capeColor: 0x090d16, auraColor: 0xef4444, metallic: true },
      { id: 'sup_kingdom_come', name: 'Reino do Amanhã (Kingdom Come)', primaryColor: 0x1e3a8a, secondaryColor: 0x991b1b, accentColor: 0x090d16, capeColor: 0x991b1b, auraColor: 0xef4444, metallic: false },
      { id: 'sup_godfall', name: 'Armadura Kryptoniana Branca & Azul', primaryColor: 0xf8fafc, secondaryColor: 0x1d4ed8, accentColor: 0x38bdf8, capeColor: 0x1d4ed8, auraColor: 0x38bdf8, metallic: true }
    ],
    transformations: [
      { name: 'Mergulho no Sol Amarelo (Sobrecarga Solar)', multiplier: 1.55, auraColor: 0xfacc15 },
      { name: 'Radiação de Sol Azul Kryptoniana', multiplier: 1.85, auraColor: 0x38bdf8 },
      { name: 'Superman Prime One Million (Dourado Divino)', multiplier: 2.24, primaryColor: 0xfacc15, secondaryColor: 0xfef08a, hairColor: 0xfef08a, capeColor: 0xf8fafc, auraColor: 0xfef08a }
    ]
  }
};

// ============================================================================
// 10 PLAYABLE ERA VARIANTS (Classic vs Final War / Awakened Versions -> 175 Total Roster!)
// ============================================================================
export const ERA_VARIANT_BLUEPRINTS = [
  {
    id: 'naruto_classic_era',
    name: 'Naruto Uzumaki (Clássico • Vale do Fim)',
    universe: 'Naruto',
    archetype: 'shinobi_elemental',
    canFly: false,
    unlocked: true,
    stats: [580, 135, 93, 86, 80],
    vis: { primaryColor: 0xf97316, secondaryColor: 0x1d4ed8, accentColor: 0x38bdf8, hairStyle: 'spiky', hairColor: 0xfacc15, scale: 0.92 },
    forms: [
      { name: 'Chakra Vermelho da Raposa', multiplier: 1.35, auraColor: 0xef4444 },
      { name: 'Manto de 1 Cauda (Vale do Fim)', multiplier: 1.72, auraColor: 0xef4444, tails: 1, tailColor: 0xef4444 }
    ],
    sigs: ['Shuriken Fuma Gigante', 'Naruto Uzumaki Combo 2000', 'Rasengan Clássico', 'Mil Clones das Sombras', 'Salto Ninja', 'Invocação Gamabunta', 'Papel Bomba Tático', 'Garra Vermelha Kyuubi', 'Rasengan Vermelho de Uma Cauda!', 'Impacto do Vale do Fim']
  },
  {
    id: 'naruto_war_rikudou',
    name: 'Naruto (4ª Guerra • Sábio dos Seis Caminhos)',
    universe: 'Naruto',
    archetype: 'mystic_cosmic',
    canFly: true,
    unlocked: true,
    stats: [860, 195, 99, 99, 96],
    vis: { primaryColor: 0xfacc15, secondaryColor: 0x111827, accentColor: 0xf97316, cape: true, capeColor: 0xfacc15, hairStyle: 'spiky', hairColor: 0xfef08a, halo: true },
    forms: [
      { name: 'Avatar Asura Kurama de Três Cabeças (9 Caudas + Gudoudamas)', multiplier: 2.18, auraColor: 0xfacc15, tails: 9, tailColor: 0xfacc15, gudoudama: true }
    ],
    sigs: ['Bastão Gudoudama', 'Rasengan Magnético de Shukaku', 'Rasenshuriken de Lava', 'Feixe Bijuudama Contínuo', 'Voo dos Seis Caminhos', 'Escudo da Busca da Verdade', 'Clones Dourados Kurama', 'Selo Yang Curativo', 'Arte Sábia: Duplo Ultra Rasenshuriken Planetário', 'Bijuudama Rasenshuriken']
  },
  {
    id: 'sasuke_classic_era',
    name: 'Sasuke Uchiha (Clássico • Marca da Maldição)',
    universe: 'Naruto',
    archetype: 'shinobi_elemental',
    canFly: true,
    unlocked: true,
    stats: [570, 130, 95, 86, 79],
    vis: { primaryColor: 0x1e3a8a, secondaryColor: 0xf8fafc, accentColor: 0x38bdf8, hairStyle: 'spiky', hairColor: 0x0f172a, scale: 0.93 },
    forms: [
      { name: 'Marca da Maldição Nível 1', multiplier: 1.35, auraColor: 0x7e22ce },
      { name: 'Marca da Maldição Nível 2 (Asas do Vale do Fim)', multiplier: 1.75, hairColor: 0x312e81, skinGlow: 0x64748b, auraColor: 0x9333ea }
    ],
    sigs: ['Shuriken Fios de Aço', 'Chidori Original', 'Bola de Fogo Goukakyuu', 'Sharingan Previsão', 'Rajada de Leões (Shishi Rendan)', 'Dragão de Fogo Ryuka', 'Fuga Substituição', 'Combo Taijutsu Lee Copiado', 'Chidori Negro Lamentoso (Habataku Chidori)!', 'Perfuração Relâmpago']
  },
  {
    id: 'sasuke_rinnegan_war',
    name: 'Sasuke (Final da Guerra • Rinnegan Supremo)',
    universe: 'Naruto',
    archetype: 'swordsman',
    canFly: true,
    unlocked: true,
    stats: [850, 190, 99, 98, 94],
    vis: { primaryColor: 0x1e293b, secondaryColor: 0x312e81, accentColor: 0xa855f7, cape: true, capeColor: 0x0f172a, hairStyle: 'spiky', hairColor: 0x0f172a, weapon: 'katana', glowEyes: true },
    forms: [
      { name: 'Susanoo de Indra (Chakra das 9 Bijuus)', multiplier: 2.18, auraColor: 0x818cf8, susanoo: true, susanooColor: 0x6366f1 }
    ],
    sigs: ['Lâmina Kagutsuchi', 'Chidori Ônix Seis Caminhos', 'Kusanagi Relâmpago', 'Amenotejikara Instantâneo', 'Inferno Amaterasu', 'Flechas do Susanoo', 'Costelas Imperiais', '9 Chibaku Tensei Simultâneos', 'Flecha de Indra Cataclísmica!', 'Chidori Espada do Susanoo']
  },
  {
    id: 'goku_namek_z',
    name: 'Son Goku (Saga Namekusei • Lendário SSJ)',
    universe: 'Dragon Ball',
    archetype: 'martial_ki',
    canFly: true,
    unlocked: true,
    stats: [660, 145, 95, 95, 86],
    vis: { primaryColor: 0xf97316, secondaryColor: 0x1d4ed8, accentColor: 0xfacc15, hairStyle: 'saiyan', hairColor: 0x111827, bareArms: true },
    forms: [
      { name: 'Kaioken x20 Desesperado', multiplier: 1.42, skinGlow: 0xef4444, auraColor: 0xef4444 },
      { name: 'Primeiro Despertar Super Saiyajin Furioso!', multiplier: 1.92, hairColor: 0xfde047, auraColor: 0xfacc15 }
    ],
    sigs: ['Esfera Dupla Subaquática', 'Combo Fúria por Kuririn', 'Zanzoken Velocidade', 'Kamehameha Kaioken x20', 'Investida Meteoro', 'Onda Explosiva Dourada', 'Semente dos Deuses', 'Genki Dama de Namekusei', ' SEU TOLO! (Disparo Furioso Super Saiyajin)', 'Quebra-Costas Lendário']
  },
  {
    id: 'gohan_teen_ssj2',
    name: 'Gohan Jovem (Saga Cell • SSJ2)',
    universe: 'Dragon Ball',
    archetype: 'martial_ki',
    canFly: true,
    unlocked: true,
    stats: [690, 155, 96, 97, 88],
    vis: { primaryColor: 0x4c1d95, secondaryColor: 0xf8fafc, accentColor: 0xfacc15, cape: true, capeColor: 0xf8fafc, hairStyle: 'saiyan', hairColor: 0xfacc15, scale: 0.93 },
    forms: [
      { name: 'Super Saiyajin 2 Desperto (Lágrimas & Trovões)', multiplier: 2.02, hairColor: 0xfde047, auraColor: 0xfacc15 }
    ],
    sigs: ['Rajada Furiosa', 'Massacre dos Cell Juniors', 'Contra-Ataque Instantâneo', 'Kamehameha de Uma Mão', 'Voo Relâmpago', 'Explosão de Fúria Oculta', 'Espírito de Goku', 'Super Masenko', 'Kamehameha Pai e Filho Supremo!', 'Soco Destruidor no Estômago']
  },
  {
    id: 'sukuna_meguna',
    name: 'Sukuna (Megumi • Dez Sombras & Mahoraga)',
    universe: 'Jujutsu Kaisen',
    archetype: 'mystic_cosmic',
    canFly: false,
    unlocked: true,
    stats: [880, 195, 98, 99, 97],
    vis: { primaryColor: 0x090d16, secondaryColor: 0xf8fafc, accentColor: 0xef4444, hairStyle: 'spiky', hairColor: 0x0f172a, halo: true, glowEyes: true },
    forms: [
      { name: 'Roda da Adaptação de Mahoraga + Agito', multiplier: 1.75, auraColor: 0xfacc15 },
      { name: 'Reencarnação Completa Heian (Corte do Mundo)', multiplier: 2.22, primaryColor: 0xf8fafc, hairColor: 0xf472b6, auraColor: 0xdc2626, extraArms: true }
    ],
    sigs: ['Sangue Perfurante (Elefante Máximo)', 'Sombra do Touro Perfurante', 'Abismo das Dez Sombras', 'Corte que Corta o Mundo!', 'Deslizamento nas Sombras', 'Roda de Adaptação de Mahoraga', 'Invocação: Mahoraga & Quimera Agito', 'Cervo Circular (Cura Reversa)', 'Expansão de Domínio: Santuário Malevolente', 'Fuga: Flecha de Fogo Termobárica']
  },
  {
    id: 'luffy_gear5_nika',
    name: 'Monkey D. Luffy (Yonkou • Gear 5 Nika)',
    universe: 'One Piece',
    archetype: 'brawler_titan',
    canFly: true,
    unlocked: true,
    stats: [880, 185, 99, 100, 96],
    vis: { primaryColor: 0xf8fafc, secondaryColor: 0x7e22ce, accentColor: 0xfef08a, hairStyle: 'spiky', hairColor: 0xf8fafc, bareArms: true, glowEyes: true },
    forms: [
      { name: 'Tambores da Libertação: Gigante Nika Máximo', multiplier: 2.15, auraColor: 0xffffff, hagoromo: true, hagoromoColor: 0xffffff }
    ],
    sigs: ['Gomu Gomu no Kaminari (Segurando um Raio!)', 'Dawn Gatling', 'Gigant Pulo de Corda', 'Dawn Whip Elástico', 'Haki do Rei Libertador', 'Tambores do Coração', 'Mundo de Borracha Toon', 'Chão Refletor Elástico', 'Gomu Gomu no Bajrang Gun (Punho do Tamanho de Ilha)!', 'Dawn Cymbal Esmagamento']
  },
  {
    id: 'spider_man_symbiote',
    name: 'Homem-Aranha (Traje Negro Simbionte)',
    universe: 'Marvel',
    archetype: 'brawler_titan',
    canFly: false,
    unlocked: true,
    stats: [680, 135, 99, 92, 88],
    vis: { primaryColor: 0x090d16, secondaryColor: 0x1e293b, accentColor: 0xf8fafc, helmet: true, glowEyes: true, emblem: 'crest' },
    forms: [
      { name: 'Fúria Descontrolada do Simbionte', multiplier: 1.75, auraColor: 0xe2e8f0 }
    ],
    sigs: ['Investida de Tentáculos Negros', 'Combo Brutal Sem Contenção', 'Erupção de Teia Negra', 'Lança Simbionte', 'Onda Sombria', 'Regeneração Alienígena', 'Manto Vivo Protetor', 'Prisão de Biomassa', 'Tempestade Simbionte Implacável', 'Arremesso Devastador']
  },
  {
    id: 'ichigo_true_bankai',
    name: 'Ichigo Kurosaki (Guerra Sangrenta • Duas Zangetsu)',
    universe: 'Bleach',
    archetype: 'swordsman',
    canFly: true,
    unlocked: true,
    stats: [870, 185, 99, 100, 95],
    vis: { primaryColor: 0x090d16, secondaryColor: 0xf8fafc, accentColor: 0xfacc15, cape: true, capeColor: 0x991b1b, hairStyle: 'spiky', hairColor: 0xf97316, pauldrons: true, weapon: 'sword' },
    forms: [
      { name: 'Horn of Salvation (Fusão Hollow + Quincy + Shinigami)', multiplier: 1.85, auraColor: 0xf43f5e },
      { name: 'True Bankai: Tensa Zangetsu Quebra-Destino', multiplier: 2.24, primaryColor: 0xf8fafc, auraColor: 0xfacc15 }
    ],
    sigs: ['Getsuga Jujishou (Cruz Dupla!)', 'Shunpo Transcendente', 'Duas Lâminas Zangetsu', 'Sonído + Hirenkyaku', 'Explosão Reiatsu Híbrida', 'Gran Rey Cero Getsuga!', 'Blut Vene Máximo', 'Fenda Corta-Futuro', 'True Bankai: Getsuga Tenshou Quebrador do Destino', 'Golpe Final contra Yhwach']
  }
];
