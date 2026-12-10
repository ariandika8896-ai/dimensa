import {
  CoinDef,
  CrystalRainZoneDef,
  DragonEnergyHeadDef,
  HazardDef,
  MovingPlatformDef,
  MysteryBlockDef,
  ScenicPropDef,
  StaticPlatformDef,
} from './levelTypes';

export const LEVEL10_WORLD_WIDTH = 8420;
export const LOGICAL_HEIGHT = 540;
export const GROUND_Y = 440;
export const LEVEL10_PIT_DEATH_Y = 560;
export const LEVEL10_PLAYER_START = { x: 70, y: 374 };

// Level 10: DRAGON REALM (KERAJAAN NAGA) — Grand Finale
// - Screen-fixed Background: Purple/dark-blue night sky, large glowing moon, fantasy aurora,
//   distant high mountains, floating islands with cascading waterfalls, grand multi-tiered Chinese palace,
//   distant flying dragons, drifting clouds & mist.
// - Main Path: Chinese Stone Dragon Bridge (`dragon_bridge`) is a primary walkable/jumpable gameplay path,
//   interspersed with royal Chinese courtyards (`dragon_ground`) and stepped pagoda platforms (`dragon_stone`).
// - Buildings & Props near path: MULAI signpost, Chinese houses, royal halls, guard watchtowers,
//   palace Paifang gate, stone dragon statues, Chinese lanterns, dragon flags, glowing crystals.
// - Creatures (Strictly 2): Phoenix Emas (`golden_phoenix`) & Naga Api (`fire_dragon`).
// - Obstacles (Strictly 2): Hujan Kristal (`crystalRainZones`) & Bola Energi Naga (`dragonEnergyHeads`).
// - NPC (Strictly 1): Dragon Knight.
export const LEVEL10_STATIC_PLATFORMS: StaticPlatformDef[] = [
  // Zona 1: Pelataran Gerbang Kerajaan Naga & Jembatan Naga Utama 1 (0..2160)
  { id: 'l10_g1', x: 0, y: GROUND_Y, w: 620, h: 120, kind: 'dragon_ground' },
  { id: 'l10_p1', x: 300, y: 344, w: 130, h: 24, kind: 'dragon_stone' },

  // Main Walkable Chinese Dragon Bridge Span 1 (700..2160)
  { id: 'l10_br1', x: 700, y: 422, w: 1460, h: 24, kind: 'dragon_bridge' },
  { id: 'l10_p2', x: 850, y: 330, w: 130, h: 24, kind: 'dragon_stone' },
  { id: 'l10_p3', x: 1430, y: 326, w: 140, h: 24, kind: 'dragon_stone' },
  { id: 'l10_p4', x: 1750, y: 274, w: 145, h: 24, kind: 'dragon_stone' },

  // Zona 2: Pelataran Istana Dalam, Kotak Misteri #1 & Naga Api 1 (2250..3190)
  { id: 'l10_g2', x: 2250, y: GROUND_Y, w: 940, h: 120, kind: 'dragon_ground' },
  { id: 'l10_p5', x: 2330, y: 342, w: 130, h: 24, kind: 'dragon_stone' },
  { id: 'l10_p6', x: 2810, y: 334, w: 140, h: 24, kind: 'dragon_stone' },

  // Main Walkable Chinese Dragon Bridge Span 2 (3280..4520)
  { id: 'l10_br2', x: 3280, y: 416, w: 1240, h: 24, kind: 'dragon_bridge' },
  { id: 'l10_p7', x: 3420, y: 324, w: 130, h: 24, kind: 'dragon_stone' },
  { id: 'l10_p8', x: 4240, y: 320, w: 140, h: 24, kind: 'dragon_stone' },

  // Zona 3: Benteng Menara Naga, Kotak Misteri #2 & Naga Api 2 (4610..5630)
  { id: 'l10_g3', x: 4610, y: GROUND_Y, w: 1020, h: 120, kind: 'dragon_ground' },
  { id: 'l10_p9', x: 4720, y: 342, w: 130, h: 24, kind: 'dragon_stone' },
  { id: 'l10_p10', x: 5210, y: 334, w: 150, h: 24, kind: 'dragon_stone' },

  // Main Walkable Chinese Dragon Bridge Span 3 + Kotak Misteri #3 (5720..6940)
  { id: 'l10_br3', x: 5720, y: 418, w: 1220, h: 24, kind: 'dragon_bridge' },
  { id: 'l10_p11', x: 6080, y: 332, w: 170, h: 24, kind: 'dragon_stone' },
  { id: 'l10_p12', x: 6480, y: 320, w: 140, h: 24, kind: 'dragon_stone' },

  // Zona 4: Pelataran Agung Dragon Knight & Bendera Finis (7030..8420)
  { id: 'l10_g4', x: 7030, y: GROUND_Y, w: 1390, h: 120, kind: 'dragon_ground' },
];

export const LEVEL10_MOVING_PLATFORMS: MovingPlatformDef[] = [
  { id: 'l10_mp1', x: 3630, y: 280, w: 115, h: 20, axis: 'x', range: 135, speed: 1.45, phase: 0.2, kind: 'sky' },
  { id: 'l10_mp2', x: 5830, y: 348, w: 112, h: 20, axis: 'y', range: -68, speed: 1.6, phase: 0.9, kind: 'sky' },
];

// Strictly 2 Fantasy Creatures: Golden Phoenix (`golden_phoenix`) & Fire Dragon (`fire_dragon`)
// Keduanya hanya bergerak ke kiri dan kanan secara berulang tanpa kemampuan menyerang
export const LEVEL10_HAZARDS: HazardDef[] = [
  // AREA 2 – PHOENIX (1): Pelataran Istana Dalam sisi kanan
  {
    id: 'l10_phoenix1',
    kind: 'golden_phoenix',
    x: 2990,
    y: 252,
    w: 58,
    h: 42,
    patrolMinX: 2875,
    patrolMaxX: 3155,
    speed: 78,
    flyAmpY: 0,
    flySpeed: 0,
    attackRange: 0,
  },
  // AREA 2 – PHOENIX (2): Jembatan Naga Tengah sisi kanan
  {
    id: 'l10_phoenix2',
    kind: 'golden_phoenix',
    x: 4080,
    y: 244,
    w: 58,
    h: 42,
    patrolMinX: 3920,
    patrolMaxX: 4320,
    speed: 82,
    flyAmpY: 0,
    flySpeed: 0,
    attackRange: 0,
  },
  // AREA 4 – NAGA (1): Jembatan Naga Akhir sisi kanan
  {
    id: 'l10_dragon1',
    kind: 'fire_dragon',
    x: 6760,
    y: 418 - 64,
    w: 96,
    h: 58,
    patrolMinX: 6630,
    patrolMaxX: 6910,
    speed: 74,
    flyAmpY: 0,
    flySpeed: 0,
    attackRange: 0,
  },
  // AREA 4 – NAGA (2): Pelataran Gerbang Kerajaan sebelum area NPC Kesatria Naga
  {
    id: 'l10_dragon2',
    kind: 'fire_dragon',
    x: 7220,
    y: GROUND_Y - 62,
    w: 96,
    h: 58,
    patrolMinX: 7075,
    patrolMaxX: 7370,
    speed: 78,
    flyAmpY: 0,
    flySpeed: 0,
    attackRange: 0,
  },
];

// AREA 1 – HUJAN KRISTAL (ritme ringan dan ramah pemain)
export const LEVEL10_CRYSTAL_RAIN_ZONES: CrystalRainZoneDef[] = [
  {
    id: 'l10_cr1',
    zoneMinX: 900,
    zoneMaxX: 1240,
    groundY: 422,
    calmDuration: 3.4,
    warningDuration: 1.5,
    activeDuration: 2.2,
    crystalCount: 3,
    fallSpeed: 230,
    phase: 0.1,
  },
  {
    id: 'l10_cr2',
    zoneMinX: 1600,
    zoneMaxX: 1940,
    groundY: 422,
    calmDuration: 3.6,
    warningDuration: 1.5,
    activeDuration: 2.2,
    crystalCount: 3,
    fallSpeed: 240,
    phase: 0.9,
  },
];

// AREA 3 – BOLA ENERGI NAGA (jeda kemunculan & laju bola energi yang mudah dihindari)
export const LEVEL10_DRAGON_ENERGY_HEADS: DragonEnergyHeadDef[] = [
  {
    id: 'l10_dh1',
    x: 5310,
    baseY: 590,
    emergeY: 430,
    hiddenDuration: 2.8,
    emergeDuration: 0.75,
    chargeDuration: 1.25,
    submergeDuration: 0.65,
    orbSpeed: 215,
    maxRange: 270,
    phase: 0.25,
  },
  {
    id: 'l10_dh2',
    x: 6445,
    baseY: 590,
    emergeY: 408,
    hiddenDuration: 3.0,
    emergeDuration: 0.75,
    chargeDuration: 1.25,
    submergeDuration: 0.65,
    orbSpeed: 220,
    maxRange: 190,
    phase: 1.2,
  },
];

export const LEVEL10_MYSTERY_BLOCKS: MysteryBlockDef[] = [
  { id: 'mb10_1', order: 1, x: 894, y: 214, size: 42 },
  { id: 'mb10_2', order: 2, x: 2375, y: 214, size: 42 },
  { id: 'mb10_3', order: 3, x: 6144, y: 208, size: 42 },
];

export const LEVEL10_COINS: CoinDef[] = [
  { id: 'l10_c1', x: 220, y: GROUND_Y - 38 },
  { id: 'l10_c2', x: 365, y: 304 },
  { id: 'l10_c3', x: 660, y: 356 },
  { id: 'l10_c4', x: 915, y: 290 },
  { id: 'l10_c5', x: 1120, y: 380 },
  { id: 'l10_c6', x: 1280, y: 380 },
  { id: 'l10_c7', x: 1495, y: 286 },
  { id: 'l10_c8', x: 1820, y: 234 },
  { id: 'l10_c9', x: 2100, y: 382 },
  { id: 'l10_c10', x: 2395, y: 302 },
  { id: 'l10_c11', x: 2880, y: 294 },
  { id: 'l10_c12', x: 3235, y: 354 },
  { id: 'l10_c13', x: 3485, y: 284 },
  { id: 'l10_c14', x: 3685, y: 236, attachedPlatformId: 'l10_mp1', offsetX: 55, offsetY: -44 },
  { id: 'l10_c15', x: 4310, y: 280 },
  { id: 'l10_c16', x: 4565, y: 354 },
  { id: 'l10_c17', x: 4785, y: 302 },
  { id: 'l10_c18', x: 5285, y: 294 },
  { id: 'l10_c19', x: 5675, y: 354 },
  { id: 'l10_c20', x: 5886, y: 256, attachedPlatformId: 'l10_mp2', offsetX: 56, offsetY: -42 },
  { id: 'l10_c21', x: 6550, y: 280 },
  { id: 'l10_c22', x: 6985, y: 356 },
];

export const LEVEL10_SCENIC_PROPS: ScenicPropDef[] = [
  // Zona 1 Start Courtyard (MULAI signpost + Chinese house + lanterns + dragon statue + crystal)
  { x: 135, y: GROUND_Y, kind: 'dragon_sign', text: 'MULAI' },
  { x: 265, y: GROUND_Y, kind: 'dragon_lantern', scale: 1 },
  { x: 410, y: GROUND_Y, kind: 'dragon_house', scale: 1 },
  { x: 530, y: GROUND_Y, kind: 'dragon_statue', scale: 1 },
  { x: 585, y: GROUND_Y, kind: 'dragon_crystal', scale: 0.95 },

  // Bridge 1 ornamental props on stone deck
  { x: 750, y: 422, kind: 'dragon_banner', scale: 0.92 },
  { x: 1390, y: 422, kind: 'dragon_lantern', scale: 0.95 },
  { x: 2090, y: 422, kind: 'dragon_banner', scale: 0.92 },

  // Zona 2 Royal Courtyard (Hall + Watchtower + Statues + Lanterns)
  { x: 2345, y: GROUND_Y, kind: 'dragon_hall', scale: 0.96 },
  { x: 2630, y: GROUND_Y, kind: 'dragon_crystal', scale: 1.05 },
  { x: 3050, y: GROUND_Y, kind: 'dragon_tower', scale: 0.95 },
  { x: 3140, y: GROUND_Y, kind: 'dragon_lantern', scale: 1 },

  // Bridge 2 ornamental props
  { x: 3340, y: 416, kind: 'dragon_banner', scale: 0.92 },
  { x: 4460, y: 416, kind: 'dragon_statue', scale: 0.9 },

  // Zona 3 Citadel Courtyard (Chinese house + Watchtower + Crystals + Lanterns)
  { x: 4680, y: GROUND_Y, kind: 'dragon_tower', scale: 0.98 },
  { x: 4840, y: GROUND_Y, kind: 'dragon_lantern', scale: 1 },
  { x: 5050, y: GROUND_Y, kind: 'dragon_house', scale: 1 },
  { x: 5470, y: GROUND_Y, kind: 'dragon_banner', scale: 1 },
  { x: 5575, y: GROUND_Y, kind: 'dragon_crystal', scale: 1 },

  // Bridge 3 ornamental props
  { x: 6390, y: 418, kind: 'dragon_lantern', scale: 0.95 },
  { x: 6880, y: 418, kind: 'dragon_banner', scale: 0.92 },

  // Zona 4 Royal Plaza around Dragon Knight NPC & Palace Gate
  { x: 7110, y: GROUND_Y, kind: 'dragon_lantern', scale: 1 },
  { x: 7310, y: GROUND_Y, kind: 'dragon_hall', scale: 1 },
  { x: 7505, y: GROUND_Y, kind: 'dragon_statue', scale: 1 },
  { x: 7635, y: GROUND_Y, kind: 'dragon_gate', scale: 1.04 },
  { x: 7780, y: GROUND_Y, kind: 'dragon_banner', scale: 1.02 },
  { x: 7855, y: GROUND_Y, kind: 'dragon_crystal', scale: 1 },
  { x: 8040, y: GROUND_Y, kind: 'dragon_lantern', scale: 1 },
];

export const LEVEL10_NPC_POSITION = { x: 7660, y: GROUND_Y };
export const LEVEL10_NPC_INTERACT_TRIGGER_X = 7530;
export const LEVEL10_NPC_BARRIER_X = 7600;
export const LEVEL10_FINISH_FLAG = { x: 7940, y: GROUND_Y, poleHeight: 155 };
