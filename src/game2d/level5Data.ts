import {
  CoinDef,
  HazardDef,
  MovingPlatformDef,
  MysteryBlockDef,
  SandstormObstacleDef,
  ScenicPropDef,
  StaticPlatformDef,
} from './levelTypes';
import { GROUND_Y, LOGICAL_HEIGHT } from './levelData';

export const LEVEL5_WORLD_WIDTH = 7960;
export const LEVEL5_PIT_DEATH_Y = GROUND_Y + 36; // 476 — jatuh ke kolam oasis dalam
export const LEVEL5_PLAYER_START = { x: 88, y: GROUND_Y - 64 };

export const LEVEL5_STATIC_PLATFORMS: StaticPlatformDef[] = [
  // ZONA 1: Gerbang Gurun Mesir & Oasis Pertama (0..1240)
  { id: 'l5_g_start', x: 0, y: GROUND_Y, w: 1240, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'desert_ground' },
  { id: 'l5_plat_1', x: 425, y: 344, w: 135, h: 22, kind: 'sandstone_platform' },

  // ZONA 1B: Celah Oasis #1 dengan Batu Pijakan Batu Pasir (1240..1920)
  { id: 'l5_oasis1_a', x: 1315, y: 416, w: 125, h: 24, kind: 'sandstone_platform' },
  { id: 'l5_oasis1_b', x: 1525, y: 396, w: 130, h: 24, kind: 'sandstone_platform' },
  { id: 'l5_oasis1_c', x: 1740, y: 414, w: 112, h: 24, kind: 'sandstone_platform' },

  // ZONA 2: Lembah Sphinx, Piramida & Burung Bangkai (1920..3660)
  { id: 'l5_g_mid1', x: 1920, y: GROUND_Y, w: 1740, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'desert_ground' },
  { id: 'l5_plat_2', x: 2630, y: 342, w: 145, h: 22, kind: 'sandstone_platform' },
  { id: 'l5_plat_3', x: 2860, y: 292, w: 140, h: 22, kind: 'sandstone_platform' },

  // ZONA 2B: Celah Oasis #2 dengan Jembatan Gurun & Pijakan Batu (3660..4280)
  { id: 'l5_bridge_1', x: 3735, y: 422, w: 200, h: 22, kind: 'desert_bridge' },
  { id: 'l5_oasis2_step', x: 4015, y: 408, w: 190, h: 24, kind: 'sandstone_platform' },

  // ZONA 3: Reruntuhan Kuil Kuno & Area Mumi (4280..5320)
  { id: 'l5_g_mid2', x: 4280, y: GROUND_Y, w: 1040, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'desert_ground' },
  { id: 'l5_plat_4', x: 4750, y: 340, w: 155, h: 22, kind: 'tomb_stone' },

  // ZONA 4: Area Persiapan & Badai Pasir Menerjang (5430..6260) — 3 Tingkat Ketinggian
  { id: 'l5_g_storm', x: 5430, y: GROUND_Y, w: 830, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'desert_ground' },
  // Tingkat Menengah (Kiri & Kanan tangga batu menuju puncak perlindungan)
  { id: 'l5_storm_mid_left', x: 5625, y: 356, w: 120, h: 22, kind: 'sandstone_platform' },
  { id: 'l5_storm_mid_right', x: 5985, y: 356, w: 120, h: 22, kind: 'sandstone_platform' },
  // Tingkat Paling Tinggi (Tempat Berlindung Aman dari Badai Pasir)
  { id: 'l5_storm_top', x: 5720, y: 264, w: 280, h: 24, kind: 'tomb_stone' },

  // ZONA 5: Pelataran Makam Firaun & Bendera Finis (6260..7960)
  { id: 'l5_g_final', x: 6260, y: GROUND_Y, w: 1700, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'desert_ground' },
  { id: 'l5_plat_5', x: 6305, y: 346, w: 115, h: 22, kind: 'tomb_stone' },
];

export const LEVEL5_MOVING_PLATFORMS: MovingPlatformDef[] = [];

export const LEVEL5_SANDSTORM: SandstormObstacleDef = {
  id: 'l5_sandstorm_main',
  triggerX: 5580,
  zoneMinX: 5430,
  zoneMaxX: 6260,
  shelterMinX: 5712,
  shelterMaxX: 6008,
  safeCeilingY: 270,
  warningDuration: 5.0,
  activeDuration: 2.2,
  fadeDuration: 1.0,
};

export const LEVEL5_HAZARDS: HazardDef[] = [
  // Musuh 1: Ular Gurun #1 (Dapat bersembunyi di pasir, muncul saat pemain mendekat)
  {
    id: 'l5_snake_1',
    kind: 'desert_snake',
    x: 920,
    y: GROUND_Y - 36,
    w: 58,
    h: 36,
    patrolMinX: 780,
    patrolMaxX: 1140,
    speed: 76,
    chargeSpeed: 160,
    attackRange: 145,
    canBurrow: true,
  },

  // Musuh 1: Ular Gurun #2 (Zona 2 awal)
  {
    id: 'l5_snake_2',
    kind: 'desert_snake',
    x: 2290,
    y: GROUND_Y - 36,
    w: 58,
    h: 36,
    patrolMinX: 2140,
    patrolMaxX: 2560,
    speed: 80,
    chargeSpeed: 165,
    attackRange: 150,
    canBurrow: true,
  },

  // Musuh 2: Burung Bangkai #1 (Zona 2, terbang naik-turun & menukik ringan)
  {
    id: 'l5_vulture_1',
    kind: 'vulture',
    x: 2740,
    y: 196,
    w: 64,
    h: 42,
    patrolMinX: 2550,
    patrolMaxX: 2990,
    speed: 82,
    flyAmpY: 18,
    flySpeed: 2.1,
    swoopSpeed: 175,
  },

  // Musuh 3: Mumi #1 (Lambat & mudah dilewati)
  {
    id: 'l5_mummy_1',
    kind: 'mummy',
    x: 3465,
    y: GROUND_Y - 64,
    w: 42,
    h: 64,
    patrolMinX: 3340,
    patrolMaxX: 3625,
    speed: 38,
    chargeSpeed: 70,
    attackRange: 125,
  },

  // Musuh 2: Burung Bangkai #2 (Mengitari Jembatan Oasis #2)
  {
    id: 'l5_vulture_2',
    kind: 'vulture',
    x: 3930,
    y: 198,
    w: 64,
    h: 42,
    patrolMinX: 3730,
    patrolMaxX: 4195,
    speed: 86,
    flyAmpY: 18,
    flySpeed: 2.2,
    swoopSpeed: 180,
  },

  // Musuh 1: Ular Gurun #3 (Zona 3 Kuil Kuno)
  {
    id: 'l5_snake_3',
    kind: 'desert_snake',
    x: 4540,
    y: GROUND_Y - 36,
    w: 58,
    h: 36,
    patrolMinX: 4380,
    patrolMaxX: 4725,
    speed: 82,
    chargeSpeed: 168,
    attackRange: 150,
    canBurrow: true,
  },

  // Musuh 3: Mumi #2 (Berjalan lambat menjaga area makam sebelum oasis akhir)
  {
    id: 'l5_mummy_2',
    kind: 'mummy',
    x: 5045,
    y: GROUND_Y - 64,
    w: 42,
    h: 64,
    patrolMinX: 4880,
    patrolMaxX: 5265,
    speed: 40,
    chargeSpeed: 72,
    attackRange: 125,
  },
];

// Tepat 3 Kotak Misteri yang memetakan 3 soal unik Level 5 — Misteri Gurun Mesir
export const LEVEL5_MYSTERY_BLOCKS: MysteryBlockDef[] = [
  { id: 'mb_1', order: 1, x: 615, y: 274, size: 48 },
  { id: 'mb_2', order: 2, x: 3175, y: 276, size: 48 },
  { id: 'mb_3', order: 3, x: 6465, y: 276, size: 48 },
];

export const LEVEL5_COINS: CoinDef[] = [
  { id: 'l5_c1', x: 220, y: 392 },
  { id: 'l5_c2', x: 265, y: 392 },
  { id: 'l5_c3', x: 468, y: 294 },
  { id: 'l5_c4', x: 515, y: 294 },
  { id: 'l5_c5', x: 639, y: 224 },
  { id: 'l5_c6', x: 1375, y: 366 },
  { id: 'l5_c7', x: 1590, y: 346 },
  { id: 'l5_c8', x: 1795, y: 364 },
  { id: 'l5_c9', x: 2040, y: 392 },
  { id: 'l5_c10', x: 2680, y: 292 },
  { id: 'l5_c11', x: 2725, y: 292 },
  { id: 'l5_c12', x: 2910, y: 242 },
  { id: 'l5_c13', x: 2955, y: 242 },
  { id: 'l5_c14', x: 3199, y: 226 },
  { id: 'l5_c15', x: 3450, y: 392 },
  { id: 'l5_c16', x: 3800, y: 372 },
  { id: 'l5_c17', x: 3865, y: 372 },
  { id: 'l5_c18', x: 4085, y: 358 },
  { id: 'l5_c19', x: 4135, y: 358 },
  { id: 'l5_c20', x: 4540, y: 392 },
  { id: 'l5_c21', x: 4800, y: 290 },
  { id: 'l5_c22', x: 4850, y: 290 },
  { id: 'l5_c23', x: 5060, y: 392 },
  { id: 'l5_c24', x: 5685, y: 306 },
  { id: 'l5_c25', x: 5800, y: 214 },
  { id: 'l5_c26', x: 5860, y: 214 },
  { id: 'l5_c27', x: 5920, y: 214 },
  { id: 'l5_c28', x: 6045, y: 306 },
  { id: 'l5_c29', x: 6360, y: 296 },
  { id: 'l5_c30', x: 6489, y: 226 },
  { id: 'l5_c31', x: 6575, y: 392 },
  { id: 'l5_c32', x: 6620, y: 392 },
];

// Urutan Akhir Level 5: Kotak #3 (6465) -> Interaksi Firaun (6685) -> Batas Fisik (6760) -> Firaun (6820) -> Bendera Finis (7070) -> Runway keluar layar (7960)
export const LEVEL5_NPC_POSITION = { x: 6820, y: GROUND_Y };
export const LEVEL5_NPC_INTERACT_TRIGGER_X = 6685;
export const LEVEL5_NPC_BARRIER_X = 6760;
export const LEVEL5_FINISH_FLAG = { x: 7070, y: GROUND_Y, poleHeight: 220 };

export const LEVEL5_SCENIC_PROPS: ScenicPropDef[] = [
  // Zona 1: Gurun Awal, Kaktus, & Oasis Pertama
  { x: 148, y: GROUND_Y, kind: 'sign', text: 'MULAI' },
  { x: 255, y: GROUND_Y, kind: 'cactus', scale: 1.05, variant: 0 },
  { x: 350, y: GROUND_Y, kind: 'desert_rock', scale: 1.0, variant: 0 },
  { x: 520, y: GROUND_Y, kind: 'pyramid', scale: 0.95 },
  { x: 700, y: GROUND_Y, kind: 'cactus', scale: 0.92, variant: 1 },
  { x: 1170, y: GROUND_Y, kind: 'palm_tree', scale: 1.12, variant: 0 },
  { x: 1215, y: GROUND_Y, kind: 'oasis_bank', scale: 1.1 },

  // Zona 2: Oasis, Sphinx, Kuil Mesir & Piramida
  { x: 1945, y: GROUND_Y, kind: 'oasis_bank', scale: 1.15 },
  { x: 1985, y: GROUND_Y, kind: 'palm_tree', scale: 1.08, variant: 1 },
  { x: 2095, y: GROUND_Y, kind: 'egyptian_temple', scale: 0.95 },
  { x: 2420, y: GROUND_Y, kind: 'sphinx', scale: 1.08 },
  { x: 2610, y: GROUND_Y, kind: 'cactus', scale: 1.0, variant: 0 },
  { x: 2985, y: GROUND_Y, kind: 'pyramid', scale: 1.12 },
  { x: 3260, y: GROUND_Y, kind: 'obelisk', scale: 1.0 },
  { x: 3590, y: GROUND_Y, kind: 'palm_tree', scale: 1.1, variant: 0 },
  { x: 3635, y: GROUND_Y, kind: 'oasis_bank', scale: 1.05 },

  // Zona 3: Oasis #2 & Reruntuhan Makam Kuno
  { x: 4305, y: GROUND_Y, kind: 'oasis_bank', scale: 1.05 },
  { x: 4355, y: GROUND_Y, kind: 'palm_tree', scale: 1.05, variant: 1 },
  { x: 4465, y: GROUND_Y, kind: 'cactus', scale: 1.05, variant: 1 },
  { x: 4680, y: GROUND_Y, kind: 'egyptian_temple', scale: 1.0 },
  { x: 4950, y: GROUND_Y, kind: 'desert_rock', scale: 1.05, variant: 1 },
  { x: 5255, y: GROUND_Y, kind: 'palm_tree', scale: 1.0, variant: 0 },

  // Zona 4: Persiapan Badai Pasir Menerjang
  { x: 5510, y: GROUND_Y, kind: 'storm_sign', text: 'BADAI! NAIK KE ATAS' },
  { x: 5580, y: GROUND_Y, kind: 'cactus', scale: 0.9, variant: 0 },
  { x: 6165, y: GROUND_Y, kind: 'desert_rock', scale: 1.0, variant: 0 },

  // Zona 5: Pelataran Agung Firaun & Bendera Finis
  { x: 6415, y: GROUND_Y, kind: 'obelisk', scale: 1.08 },
  { x: 6600, y: GROUND_Y, kind: 'sphinx', scale: 0.92 },
  { x: 6965, y: GROUND_Y, kind: 'obelisk', scale: 1.12 },
  { x: 7215, y: GROUND_Y, kind: 'pyramid', scale: 1.05 },
  { x: 7370, y: GROUND_Y, kind: 'palm_tree', scale: 1.05, variant: 1 },
];

export { LOGICAL_HEIGHT, GROUND_Y };
