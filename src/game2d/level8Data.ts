import {
  AcornRainZoneDef,
  CoinDef,
  HazardDef,
  MovingPlatformDef,
  MysteryBlockDef,
  ScenicPropDef,
  StaticPlatformDef,
  ThornyRootObstacleDef,
} from './levelTypes';

export const LEVEL8_WORLD_WIDTH = 7820;
export const LOGICAL_HEIGHT = 540;
export const GROUND_Y = 440;
export const LEVEL8_PIT_DEATH_Y = 560;
export const LEVEL8_PLAYER_START = { x: 70, y: 374 };

// Level 8: MUSIM GUGUR (AUTUMN) — FINAL REVISED SPEC
// - Background: Screen-fixed autumn mountains & trees + animated falling leaves
// - Enemies (Strictly 2): Tupai (throws acorns from range) & Rubah Merah (ground patrol)
// - Obstacles (Strictly 2): Akar Berduri (emerges from ground, sweeps, retracts) & Hujan Biji Ek (periodic acorn rain waves)
// - NPC (Strictly 1): Raja Orang-orangan Sawah (pumpkin head, straw body, farmer attire; NOT a boss)
export const LEVEL8_STATIC_PLATFORMS: StaticPlatformDef[] = [
  // Zona 1: Gerbang Hutan Senja (0..1360)
  { id: 'l8_g1', x: 0, y: GROUND_Y, w: 1360, h: 120, kind: 'autumn_ground' },
  { id: 'l8_p1', x: 295, y: 344, w: 125, h: 24, kind: 'autumn_stone' },
  { id: 'l8_p2', x: 515, y: 282, w: 135, h: 24, kind: 'autumn_stone' },
  { id: 'l8_p3', x: 750, y: 346, w: 140, h: 24, kind: 'autumn_stone' },
  { id: 'l8_p4', x: 1055, y: 338, w: 145, h: 24, kind: 'autumn_stone' },

  // Jurang Sungai Kabut 1 + Jembatan Kayu Musim Gugur (1360..1760)
  { id: 'l8_br1', x: 1435, y: 404, w: 250, h: 22, kind: 'autumn_bridge' },

  // Zona 2: Dataran Daun Merah & Kotak Misteri #1 (1760..3460)
  { id: 'l8_g2', x: 1760, y: GROUND_Y, w: 1700, h: 120, kind: 'autumn_ground' },
  { id: 'l8_p5', x: 1935, y: 344, w: 130, h: 24, kind: 'autumn_stone' },
  { id: 'l8_p6', x: 2150, y: 274, w: 135, h: 24, kind: 'autumn_stone' },
  { id: 'l8_p7', x: 2390, y: 344, w: 155, h: 24, kind: 'autumn_stone' },
  { id: 'l8_p8', x: 2745, y: 340, w: 150, h: 24, kind: 'autumn_stone' },
  { id: 'l8_p9', x: 3045, y: 332, w: 155, h: 24, kind: 'autumn_stone' },

  // Jurang Sungai Kabut 2 + Pijakan Batu (3460..4120)
  { id: 'l8_st1', x: 3530, y: 396, w: 135, h: 24, kind: 'autumn_stone' },
  { id: 'l8_st2', x: 3740, y: 348, w: 135, h: 24, kind: 'autumn_stone' },
  { id: 'l8_st3', x: 3935, y: 396, w: 120, h: 24, kind: 'autumn_stone' },

  // Zona 3: Lembah Akar Berduri & Hujan Biji Ek (4120..6260)
  { id: 'l8_g3', x: 4120, y: GROUND_Y, w: 2140, h: 120, kind: 'autumn_ground' },
  { id: 'l8_p10', x: 4320, y: 342, w: 145, h: 24, kind: 'autumn_stone' },
  { id: 'l8_p11', x: 4590, y: 278, w: 140, h: 24, kind: 'autumn_stone' },
  { id: 'l8_p12', x: 4860, y: 344, w: 150, h: 24, kind: 'autumn_stone' },
  { id: 'l8_p13', x: 5255, y: 338, w: 155, h: 24, kind: 'autumn_stone' },
  { id: 'l8_p13b', x: 5445, y: 312, w: 90, h: 22, kind: 'autumn_stone' },
  { id: 'l8_p14', x: 5560, y: 276, w: 145, h: 24, kind: 'autumn_stone' },
  { id: 'l8_p15', x: 5860, y: 346, w: 155, h: 24, kind: 'autumn_stone' },

  // Jurang Sungai Kabut 3 + Jembatan Kayu Menuju Raja Orang-orangan Sawah (6260..6660)
  { id: 'l8_br2', x: 6325, y: 404, w: 265, h: 22, kind: 'autumn_bridge' },

  // Zona 4: Pelataran Raja Orang-orangan Sawah & Bendera Finis (6660..7820)
  { id: 'l8_g4', x: 6660, y: GROUND_Y, w: 1160, h: 120, kind: 'autumn_ground' },
];

export const LEVEL8_MOVING_PLATFORMS: MovingPlatformDef[] = [
  { id: 'l8_mp1', x: 2560, y: 260, w: 112, h: 20, axis: 'x', range: 125, speed: 1.45, phase: 0.2, kind: 'sky' },
  { id: 'l8_mp2', x: 5060, y: 360, w: 110, h: 20, axis: 'y', range: -74, speed: 1.65, phase: 1.1, kind: 'sky' },
];

// Hewan Pengganggu Level 8 (STRICTLY 2 JENIS SAJA: Tupai & Rubah Merah)
export const LEVEL8_HAZARDS: HazardDef[] = [
  // Zona 1: Rubah Merah #1 & Tupai #1 (berjarak aman agar tidak menumpuk)
  {
    id: 'l8_fox1',
    kind: 'rubah_merah',
    x: 470,
    y: GROUND_Y - 34,
    w: 46,
    h: 34,
    patrolMinX: 370,
    patrolMaxX: 730,
    speed: 76,
  },
  {
    id: 'l8_tupai1',
    kind: 'tupai',
    x: 1105,
    y: 338 - 36,
    w: 36,
    h: 36,
    patrolMinX: 1065,
    patrolMaxX: 1190,
    speed: 44,
    attackRange: 205,
  },

  // Zona 2: Tupai #2 & Rubah Merah #2
  {
    id: 'l8_tupai2',
    kind: 'tupai',
    x: 2475,
    y: GROUND_Y - 36,
    w: 36,
    h: 36,
    patrolMinX: 2420,
    patrolMaxX: 2595,
    speed: 45,
    attackRange: 190,
  },
  {
    id: 'l8_fox2',
    kind: 'rubah_merah',
    x: 3020,
    y: GROUND_Y - 34,
    w: 46,
    h: 34,
    patrolMinX: 2880,
    patrolMaxX: 3360,
    speed: 82,
  },

  // Zona 3: Rubah Merah #3 & Tupai #3 (dipisah dari zona akar & hujan biji ek)
  {
    id: 'l8_fox3',
    kind: 'rubah_merah',
    x: 4720,
    y: GROUND_Y - 34,
    w: 46,
    h: 34,
    patrolMinX: 4580,
    patrolMaxX: 4980,
    speed: 84,
  },
  {
    id: 'l8_tupai3',
    kind: 'tupai',
    x: 5935,
    y: 346 - 36,
    w: 36,
    h: 36,
    patrolMinX: 5870,
    patrolMaxX: 6005,
    speed: 44,
    attackRange: 190,
  },
];

// Obstacle A (Level 8): Akar Berduri — ritme tenang-muncul yang ramah pemain
export const LEVEL8_THORNY_ROOTS: ThornyRootObstacleDef[] = [
  {
    id: 'l8_root1',
    x: 840,
    y: GROUND_Y,
    w: 56,
    h: 58,
    sweepRangeX: 65,
    calmDuration: 3.4,
    warningDuration: 1.4,
    emergeDuration: 0.35,
    activeDuration: 1.8,
    retractDuration: 0.35,
    phase: 0.4,
  },
  {
    id: 'l8_root2',
    x: 2040,
    y: GROUND_Y,
    w: 58,
    h: 62,
    sweepRangeX: 70,
    calmDuration: 3.4,
    warningDuration: 1.4,
    emergeDuration: 0.35,
    activeDuration: 1.8,
    retractDuration: 0.35,
    phase: 1.6,
  },
  {
    id: 'l8_root3',
    x: 4260,
    y: GROUND_Y,
    w: 60,
    h: 64,
    sweepRangeX: 75,
    calmDuration: 3.4,
    warningDuration: 1.4,
    emergeDuration: 0.35,
    activeDuration: 1.8,
    retractDuration: 0.35,
    phase: 0.8,
  },
  {
    id: 'l8_root4',
    x: 5910,
    y: GROUND_Y,
    w: 58,
    h: 62,
    sweepRangeX: 70,
    calmDuration: 3.4,
    warningDuration: 1.4,
    emergeDuration: 0.35,
    activeDuration: 1.8,
    retractDuration: 0.35,
    phase: 2.1,
  },
];

// Obstacle B (Level 8): Hujan Biji Ek — gelombang ringan dengan jeda aman panjang
export const LEVEL8_ACORN_RAIN_ZONES: AcornRainZoneDef[] = [
  {
    id: 'l8_rain1',
    zoneMinX: 2590,
    zoneMaxX: 2940,
    calmDuration: 4.4,
    warningDuration: 1.3,
    activeDuration: 2.2,
    acornCount: 4,
    fallSpeed: 225,
    phase: 0.5,
  },
  {
    id: 'l8_rain2',
    zoneMinX: 5160,
    zoneMaxX: 5520,
    calmDuration: 4.4,
    warningDuration: 1.3,
    activeDuration: 2.2,
    acornCount: 4,
    fallSpeed: 235,
    phase: 1.2,
  },
];

// STRICTLY 3 KOTAK MISTERI
export const LEVEL8_MYSTERY_BLOCKS: MysteryBlockDef[] = [
  { id: 'mb_1', order: 1, x: 560, y: 204, size: 42 },
  { id: 'mb_2', order: 2, x: 2195, y: 196, size: 42 },
  { id: 'mb_3', order: 3, x: 5610, y: 196, size: 42 },
];

export const LEVEL8_COINS: CoinDef[] = [
  { id: 'l8_c1', x: 340, y: 306 },
  { id: 'l8_c2', x: 375, y: 306 },
  { id: 'l8_c3', x: 805, y: 308 },
  { id: 'l8_c4', x: 1520, y: 364 },
  { id: 'l8_c5', x: 1565, y: 364 },
  { id: 'l8_c6', x: 1995, y: 304 },
  { id: 'l8_c7', x: 2610, y: 218, attachedPlatformId: 'l8_mp1', offsetX: 56, offsetY: -38 },
  { id: 'l8_c8', x: 2810, y: 300 },
  { id: 'l8_c9', x: 3110, y: 292 },
  { id: 'l8_c10', x: 3595, y: 356 },
  { id: 'l8_c11', x: 3805, y: 308 },
  { id: 'l8_c12', x: 4390, y: 302 },
  { id: 'l8_c13', x: 4655, y: 238 },
  { id: 'l8_c14', x: 4930, y: 304 },
  { id: 'l8_c15', x: 5330, y: 298 },
  { id: 'l8_c16', x: 5930, y: 306 },
  { id: 'l8_c17', x: 6435, y: 364 },
  { id: 'l8_c18', x: 6480, y: 364 },
];

// Non-blocking foreground ground accents ONLY (mountains & distant trees stay screen-fixed!)
export const LEVEL8_SCENIC_PROPS: ScenicPropDef[] = [
  { x: 155, y: GROUND_Y, kind: 'autumn_sign', text: 'MULAI' },
  { x: 225, y: GROUND_Y, kind: 'autumn_house', scale: 0.92, variant: 0 },
  { x: 295, y: GROUND_Y, kind: 'autumn_fence', scale: 0.95 },
  { x: 385, y: GROUND_Y, kind: 'autumn_haystack', scale: 0.95 },
  { x: 445, y: GROUND_Y, kind: 'autumn_house', scale: 0.88, variant: 1 },
  { x: 525, y: GROUND_Y, kind: 'autumn_lantern' },
  { x: 690, y: GROUND_Y, kind: 'autumn_pumpkin_patch' },
  { x: 1295, y: GROUND_Y, kind: 'autumn_lantern' },
  { x: 1850, y: GROUND_Y, kind: 'autumn_fence', scale: 1.0 },
  { x: 2310, y: GROUND_Y, kind: 'autumn_lantern' },
  { x: 2700, y: GROUND_Y, kind: 'autumn_sign', text: 'AWAS BIJI EK' },
  { x: 3395, y: GROUND_Y, kind: 'autumn_lantern' },
  { x: 4185, y: GROUND_Y, kind: 'autumn_fence', scale: 1.05 },
  { x: 4530, y: GROUND_Y, kind: 'autumn_lantern' },
  { x: 5115, y: GROUND_Y, kind: 'autumn_sign', text: 'WASPADA AKAR!' },
  { x: 6190, y: GROUND_Y, kind: 'autumn_lantern' },
  { x: 6780, y: GROUND_Y, kind: 'autumn_pumpkin_patch' },
  { x: 6865, y: GROUND_Y, kind: 'autumn_house', scale: 0.96, variant: 2 },
  { x: 6945, y: GROUND_Y, kind: 'autumn_haystack', scale: 1.0 },
  { x: 6985, y: GROUND_Y, kind: 'autumn_fence', scale: 1.0 },
  { x: 7045, y: GROUND_Y, kind: 'autumn_lantern' },
  { x: 7295, y: GROUND_Y, kind: 'autumn_house', scale: 0.9, variant: 0 },
  { x: 7375, y: GROUND_Y, kind: 'autumn_haystack', scale: 0.92 },
  { x: 7420, y: GROUND_Y, kind: 'autumn_pumpkin_patch' },
  { x: 7565, y: GROUND_Y, kind: 'autumn_fence', scale: 0.95 },
  { x: 7650, y: GROUND_Y, kind: 'autumn_house', scale: 0.9, variant: 1 },
];

// NPC Tunggal Level 8: Raja Orang-orangan Sawah (bukan boss!) & Bendera Finis
export const LEVEL8_NPC_POSITION = { x: 7180, y: GROUND_Y };
export const LEVEL8_NPC_INTERACT_TRIGGER_X = 7060;
export const LEVEL8_NPC_BARRIER_X = 7150;
export const LEVEL8_FINISH_FLAG = { x: 7490, y: GROUND_Y, poleHeight: 168 };
