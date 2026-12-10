import {
  CoinDef,
  HazardDef,
  MovingPlatformDef,
  MysteryBlockDef,
  ScenicPropDef,
  StaticPlatformDef,
  VolcanoObstacleDef,
} from './levelTypes';
import { GROUND_Y, LOGICAL_HEIGHT } from './levelData';

export const LEVEL4_WORLD_WIDTH = 7400;
export const LEVEL4_PIT_DEATH_Y = GROUND_Y + 36; // 476 — jatuh ke kolam lava pijar
export const LEVEL4_PLAYER_START = { x: 88, y: GROUND_Y - 64 };

export const LEVEL4_STATIC_PLATFORMS: StaticPlatformDef[] = [
  // ZONA 1: Dataran Kawah Meteor Awal (0..1080)
  { id: 'l4_g_start', x: 0, y: GROUND_Y, w: 1080, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'volcanic_ground' },
  { id: 'l4_plat_1', x: 400, y: 344, w: 120, h: 20, kind: 'basalt_stone' },

  // ZONA 2: Kawah Semburan Lava Bergantian #1 (1080..2120)
  // Pijakan batu vulkanik terpisah dengan jarak lompatan nyaman (~85px antar batu)
  { id: 'l4_stone_1a', x: 1165, y: 422, w: 112, h: 24, kind: 'basalt_stone' },
  { id: 'l4_stone_1b', x: 1365, y: 406, w: 112, h: 24, kind: 'basalt_stone' },
  { id: 'l4_stone_1c', x: 1565, y: 416, w: 112, h: 24, kind: 'basalt_stone' },
  { id: 'l4_stone_1d', x: 1765, y: 406, w: 112, h: 24, kind: 'basalt_stone' },
  { id: 'l4_stone_1e', x: 1955, y: 420, w: 105, h: 24, kind: 'basalt_stone' },

  // ZONA 3: Dataran Kalajengking Meteor & Gunung Meletus #1 (2120..3680)
  { id: 'l4_g_mid1', x: 2120, y: GROUND_Y, w: 1560, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'volcanic_ground' },
  { id: 'l4_plat_2', x: 2295, y: 332, w: 145, h: 20, kind: 'basalt_stone' },
  { id: 'l4_plat_3', x: 3005, y: 336, w: 135, h: 20, kind: 'basalt_stone' },

  // ZONA 4A: Kawah Semburan Lava Bergantian #2 & Kelelawar Alien (3680..4520)
  { id: 'l4_stone_2a', x: 3765, y: 420, w: 110, h: 24, kind: 'basalt_stone' },
  { id: 'l4_stone_2b', x: 3960, y: 402, w: 110, h: 24, kind: 'basalt_stone' },
  { id: 'l4_stone_2c', x: 4155, y: 412, w: 110, h: 24, kind: 'basalt_stone' },
  { id: 'l4_stone_2d', x: 4345, y: 422, w: 105, h: 24, kind: 'basalt_stone' },

  // ZONA 4B: Gunung Meletus #2, Kelelawar Alien #3 & Kalajengking Meteor #3 (4520..5680)
  { id: 'l4_g_mid2', x: 4520, y: GROUND_Y, w: 1160, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'volcanic_ground' },
  { id: 'l4_plat_4', x: 5065, y: 338, w: 130, h: 20, kind: 'basalt_stone' },

  // ZONA 5: Celah Akhir (5680..5775) -> Benteng Akhir Meteor Titan & Bendera Finis (5775..7400)
  { id: 'l4_g_final', x: 5775, y: GROUND_Y, w: 1625, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'volcanic_ground' },
  { id: 'l4_plat_5', x: 5810, y: 344, w: 105, h: 20, kind: 'basalt_stone' },
];

export const LEVEL4_MOVING_PLATFORMS: MovingPlatformDef[] = [];

export const LEVEL4_VOLCANOES: VolcanoObstacleDef[] = [
  // Gunung Meletus #1: siklus tenang-erupsi yang ramah pemain
  {
    id: 'l4_volc_1',
    x: 2665,
    y: GROUND_Y,
    w: 196,
    h: 166,
    cyclePeriod: 8.0,
    phase: 0.4,
    targetZoneMinX: 2875,
    targetZoneMaxX: 3100,
    rockCount: 2,
  },
  // Gunung Meletus #2: tetap mempertahankan erupsi ikonik dengan ritme mudah
  {
    id: 'l4_volc_2',
    x: 4635,
    y: GROUND_Y,
    w: 204,
    h: 174,
    cyclePeriod: 8.2,
    phase: 2.1,
    targetZoneMinX: 4860,
    targetZoneMaxX: 5280,
    rockCount: 3,
  },
];

export const LEVEL4_HAZARDS: HazardDef[] = [
  // Rintangan 2: Semburan Lava Bergantian #1 (jeda aman lebih panjang & bersahabat)
  {
    id: 'l4_geyser_1a',
    kind: 'lava_geyser',
    x: 1094,
    y: 274,
    w: 56,
    h: 192,
    timed: true,
    period: 4.4,
    phase: 0.0,
  },
  {
    id: 'l4_geyser_1b',
    kind: 'lava_geyser',
    x: 1292,
    y: 274,
    w: 56,
    h: 192,
    timed: true,
    period: 4.4,
    phase: 2.2,
  },
  {
    id: 'l4_geyser_1c',
    kind: 'lava_geyser',
    x: 1492,
    y: 274,
    w: 56,
    h: 192,
    timed: true,
    period: 4.4,
    phase: 0.0,
  },
  {
    id: 'l4_geyser_1d',
    kind: 'lava_geyser',
    x: 1692,
    y: 274,
    w: 56,
    h: 192,
    timed: true,
    period: 4.4,
    phase: 2.2,
  },
  {
    id: 'l4_geyser_1e',
    kind: 'lava_geyser',
    x: 1888,
    y: 274,
    w: 52,
    h: 192,
    timed: true,
    period: 4.4,
    phase: 0.0,
  },

  // Musuh 1: Kalajengking Meteor #1 (Zona 3 awal)
  {
    id: 'l4_scorp_1',
    kind: 'meteor_scorpion',
    x: 2380,
    y: GROUND_Y - 46,
    w: 68,
    h: 46,
    patrolMinX: 2195,
    patrolMaxX: 2610,
    speed: 78,
    chargeSpeed: 165,
    attackRange: 145,
  },
  // Musuh 1: Kalajengking Meteor #2 (Setelah Gunung Meletus #1)
  {
    id: 'l4_scorp_2',
    kind: 'meteor_scorpion',
    x: 3440,
    y: GROUND_Y - 46,
    w: 68,
    h: 46,
    patrolMinX: 3340,
    patrolMaxX: 3645,
    speed: 82,
    chargeSpeed: 170,
    attackRange: 150,
  },

  // Rintangan 2: Semburan Lava Bergantian #2 (Zona 4A)
  {
    id: 'l4_geyser_2a',
    kind: 'lava_geyser',
    x: 3695,
    y: 274,
    w: 56,
    h: 192,
    timed: true,
    period: 4.4,
    phase: 0.2,
  },
  {
    id: 'l4_geyser_2b',
    kind: 'lava_geyser',
    x: 3890,
    y: 274,
    w: 56,
    h: 192,
    timed: true,
    period: 4.4,
    phase: 2.4,
  },
  {
    id: 'l4_geyser_2c',
    kind: 'lava_geyser',
    x: 4085,
    y: 274,
    w: 56,
    h: 192,
    timed: true,
    period: 4.4,
    phase: 0.2,
  },
  {
    id: 'l4_geyser_2d',
    kind: 'lava_geyser',
    x: 4278,
    y: 274,
    w: 54,
    h: 192,
    timed: true,
    period: 4.4,
    phase: 2.4,
  },

  // Zona 4B: Kalajengking Meteor #3 (seluruh kelelawar telah dihapus)
  {
    id: 'l4_scorp_3',
    kind: 'meteor_scorpion',
    x: 5440,
    y: GROUND_Y - 46,
    w: 68,
    h: 46,
    patrolMinX: 5330,
    patrolMaxX: 5645,
    speed: 84,
    chargeSpeed: 175,
    attackRange: 155,
  },

  // Semburan Lava penjaga celah akhir sebelum area Meteor Titan
  {
    id: 'l4_geyser_final',
    kind: 'lava_geyser',
    x: 5698,
    y: 282,
    w: 58,
    h: 184,
    timed: true,
    period: 4.2,
    phase: 0.8,
  },
];

// Tepat 3 Kotak Misteri yang memetakan 3 soal unik Level 4 — Hujan Meteor
export const LEVEL4_MYSTERY_BLOCKS: MysteryBlockDef[] = [
  { id: 'mb_1', order: 1, x: 560, y: 278, size: 48 },
  { id: 'mb_2', order: 2, x: 3190, y: 274, size: 48 },
  { id: 'mb_3', order: 3, x: 5945, y: 278, size: 48 },
];

export const LEVEL4_COINS: CoinDef[] = [
  { id: 'l4_c1', x: 220, y: 392 },
  { id: 'l4_c2', x: 265, y: 392 },
  { id: 'l4_c3', x: 440, y: 294 },
  { id: 'l4_c4', x: 485, y: 294 },
  { id: 'l4_c5', x: 584, y: 228 },
  { id: 'l4_c6', x: 840, y: 392 },
  { id: 'l4_c7', x: 1221, y: 372 },
  { id: 'l4_c8', x: 1421, y: 356 },
  { id: 'l4_c9', x: 1621, y: 366 },
  { id: 'l4_c10', x: 1821, y: 356 },
  { id: 'l4_c11', x: 2008, y: 370 },
  { id: 'l4_c12', x: 2345, y: 282 },
  { id: 'l4_c13', x: 2390, y: 282 },
  { id: 'l4_c14', x: 2530, y: 392 },
  { id: 'l4_c15', x: 2935, y: 392 },
  { id: 'l4_c16', x: 3050, y: 286 },
  { id: 'l4_c17', x: 3095, y: 286 },
  { id: 'l4_c18', x: 3214, y: 224 },
  { id: 'l4_c19', x: 3485, y: 392 },
  { id: 'l4_c20', x: 3530, y: 392 },
  { id: 'l4_c21', x: 3820, y: 370 },
  { id: 'l4_c22', x: 4015, y: 352 },
  { id: 'l4_c23', x: 4210, y: 362 },
  { id: 'l4_c24', x: 4397, y: 372 },
  { id: 'l4_c25', x: 4590, y: 392 },
  { id: 'l4_c26', x: 4935, y: 392 },
  { id: 'l4_c27', x: 5110, y: 288 },
  { id: 'l4_c28', x: 5155, y: 288 },
  { id: 'l4_c29', x: 5420, y: 392 },
  { id: 'l4_c30', x: 5470, y: 392 },
  { id: 'l4_c31', x: 5520, y: 392 },
  { id: 'l4_c32', x: 5862, y: 294 },
  { id: 'l4_c33', x: 5969, y: 228 },
  { id: 'l4_c34', x: 6040, y: 392 },
  { id: 'l4_c35', x: 6085, y: 392 },
];

// Urutan Akhir Level 4: Kotak #3 (5945) -> Interaksi Meteor Titan (6120) -> Batas Fisik (6200) -> Meteor Titan (6258) -> Bendera Finis (6510) -> Jalan keluar layar (7400)
export const LEVEL4_NPC_POSITION = { x: 6258, y: GROUND_Y };
export const LEVEL4_NPC_INTERACT_TRIGGER_X = 6120;
export const LEVEL4_NPC_BARRIER_X = 6200;
export const LEVEL4_FINISH_FLAG = { x: 6510, y: GROUND_Y, poleHeight: 220 };

export const LEVEL4_SCENIC_PROPS: ScenicPropDef[] = [
  // Zona 1: Papan Mulai, Kawah Meteorit, Kristal Lava
  { x: 145, y: GROUND_Y, kind: 'sign', text: 'MULAI' },
  { x: 295, y: GROUND_Y, kind: 'meteor_crater', scale: 1.05 },
  { x: 650, y: GROUND_Y, kind: 'lava_crystal', scale: 1.05 },
  { x: 960, y: GROUND_Y, kind: 'obsidian_spire', scale: 1.0, variant: 0 },
  { x: 1030, y: GROUND_Y, kind: 'sign', text: 'AWAS LAVA!' },

  // Zona 3: Lanskap Vulkanik & Pilar Hangus
  { x: 2175, y: GROUND_Y, kind: 'obsidian_spire', scale: 1.08, variant: 1 },
  { x: 2560, y: GROUND_Y, kind: 'charred_pillar', scale: 1.0 },
  { x: 2920, y: GROUND_Y, kind: 'meteor_crater', scale: 1.1 },
  { x: 3310, y: GROUND_Y, kind: 'lava_crystal', scale: 1.0 },
  { x: 3625, y: GROUND_Y, kind: 'sign', text: 'LOMPAT BATU' },

  // Zona 4: Zona Erupsi & Kawah Gelap
  { x: 4570, y: GROUND_Y, kind: 'charred_pillar', scale: 1.05 },
  { x: 4950, y: GROUND_Y, kind: 'lava_crystal', scale: 1.1 },
  { x: 5295, y: GROUND_Y, kind: 'meteor_crater', scale: 1.0 },
  { x: 5620, y: GROUND_Y, kind: 'obsidian_spire', scale: 1.05, variant: 0 },

  // Zona 5: Altar Meteor Titan & Bendera Finis
  { x: 6045, y: GROUND_Y, kind: 'lava_crystal', scale: 1.15 },
  { x: 6395, y: GROUND_Y, kind: 'obsidian_spire', scale: 1.15, variant: 1 },
  { x: 6680, y: GROUND_Y, kind: 'charred_pillar', scale: 1.1 },
  { x: 6820, y: GROUND_Y, kind: 'meteor_crater', scale: 1.1 },
];

export { LOGICAL_HEIGHT, GROUND_Y };
