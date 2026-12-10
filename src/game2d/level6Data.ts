import {
  CoinDef,
  HazardDef,
  MovingPlatformDef,
  MysteryBlockDef,
  ScenicPropDef,
  StaticPlatformDef,
  SwingingAxeObstacleDef,
} from './levelTypes';
import { GROUND_Y, LOGICAL_HEIGHT } from './levelData';

export const LEVEL6_WORLD_WIDTH = 7920;
export const LEVEL6_PIT_DEATH_Y = GROUND_Y + 36; // 476 — jatuh ke jurang kabut kutukan
export const LEVEL6_PLAYER_START = { x: 88, y: GROUND_Y - 64 };

export const LEVEL6_STATIC_PLATFORMS: StaticPlatformDef[] = [
  // ZONA 1: Gerbang Desa Kutukan & Rumah Vampir Pertama (0..1360)
  { id: 'l6_g_start', x: 0, y: GROUND_Y, w: 1360, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'gothic_ground' },
  { id: 'l6_plat_1', x: 360, y: 344, w: 145, h: 22, kind: 'gothic_stone' },
  { id: 'l6_plat_2', x: 920, y: 338, w: 150, h: 22, kind: 'gothic_stone' },

  // ZONA 1B: Jurang Kabut #1 dengan Jembatan Besi & Batu Gothic (1360..1920)
  { id: 'l6_bridge_1', x: 1425, y: 422, w: 205, h: 22, kind: 'gothic_bridge' },
  { id: 'l6_step_1', x: 1705, y: 406, w: 145, h: 24, kind: 'gothic_stone' },

  // ZONA 2: Hutan Angker, Tengkorak Kutukan & Kampak Ayun (1920..3660)
  { id: 'l6_g_mid1', x: 1920, y: GROUND_Y, w: 1740, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'gothic_ground' },
  { id: 'l6_plat_3', x: 2460, y: 342, w: 150, h: 22, kind: 'gothic_stone' },
  { id: 'l6_plat_4', x: 2660, y: 292, w: 140, h: 22, kind: 'gothic_stone' },
  { id: 'l6_plat_5', x: 3240, y: 344, w: 140, h: 22, kind: 'gothic_stone' },

  // ZONA 2B: Jurang Kabut #2 dengan Kampak Ayun di Atas Jembatan (3660..4280)
  { id: 'l6_bridge_2', x: 3730, y: 420, w: 215, h: 22, kind: 'gothic_bridge' },
  { id: 'l6_step_2', x: 4020, y: 404, w: 190, h: 24, kind: 'gothic_stone' },

  // ZONA 3: Pemukiman Vampir & Pengantin Arwah (4280..5480)
  { id: 'l6_g_mid2', x: 4280, y: GROUND_Y, w: 1200, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'gothic_ground' },
  { id: 'l6_plat_6', x: 4680, y: 340, w: 155, h: 22, kind: 'gothic_stone' },
  { id: 'l6_plat_7', x: 5030, y: 336, w: 160, h: 22, kind: 'gothic_stone' },

  // ZONA 3B: Jembatan Gerbang Kastil di Atas Jurang Kutukan (5480..5920)
  { id: 'l6_bridge_3', x: 5560, y: 422, w: 280, h: 22, kind: 'gothic_bridge' },

  // ZONA 4: Pelataran Kastil Agung & Raja Vampir (5920..7920)
  { id: 'l6_g_final', x: 5920, y: GROUND_Y, w: 2000, h: LOGICAL_HEIGHT - GROUND_Y, kind: 'gothic_ground' },
  { id: 'l6_plat_8', x: 6180, y: 342, w: 145, h: 22, kind: 'gothic_stone' },
];

export const LEVEL6_MOVING_PLATFORMS: MovingPlatformDef[] = [];

// Kampak Ayun (Swinging Axes) dihapus sesuai revisi Map Blood Moon
export const LEVEL6_SWINGING_AXES: SwingingAxeObstacleDef[] = [];

export const LEVEL6_HAZARDS: HazardDef[] = [
  // Musuh 1: Pengantin Arwah #1 (Berlengan 4 jelas, melayang & mudah dihindari)
  {
    id: 'l6_bride_1',
    kind: 'ghost_bride',
    x: 1090,
    y: GROUND_Y - 78,
    w: 54,
    h: 78,
    patrolMinX: 980,
    patrolMaxX: 1310,
    speed: 74,
    chargeSpeed: 155,
    attackRange: 145,
  },

  // Musuh 2: Tengkorak Kutukan #1
  {
    id: 'l6_skull_1',
    kind: 'cursed_skull',
    x: 2180,
    y: GROUND_Y - 56,
    w: 46,
    h: 48,
    patrolMinX: 2040,
    patrolMaxX: 2420,
    speed: 78,
    chargeSpeed: 165,
    attackRange: 145,
  },

  // Musuh 1: Pengantin Arwah #2 (Zona 2 akhir)
  {
    id: 'l6_bride_2',
    kind: 'ghost_bride',
    x: 3360,
    y: GROUND_Y - 78,
    w: 54,
    h: 78,
    patrolMinX: 3220,
    patrolMaxX: 3590,
    speed: 78,
    chargeSpeed: 160,
    attackRange: 150,
  },

  // Musuh 2: Tengkorak Kutukan #2 (Zona 3 desa vampir)
  {
    id: 'l6_skull_2',
    kind: 'cursed_skull',
    x: 4520,
    y: GROUND_Y - 56,
    w: 46,
    h: 48,
    patrolMinX: 4380,
    patrolMaxX: 4780,
    speed: 82,
    chargeSpeed: 170,
    attackRange: 150,
  },

  // Musuh 1: Pengantin Arwah #3 (Menjaga jalan ke Jembatan Kastil)
  {
    id: 'l6_bride_3',
    kind: 'ghost_bride',
    x: 5160,
    y: GROUND_Y - 78,
    w: 54,
    h: 78,
    patrolMinX: 4960,
    patrolMaxX: 5410,
    speed: 80,
    chargeSpeed: 165,
    attackRange: 155,
  },

  // Musuh 2: Tengkorak Kutukan #3 (Pelataran depan Kastil Raja Vampir)
  {
    id: 'l6_skull_3',
    kind: 'cursed_skull',
    x: 6145,
    y: GROUND_Y - 56,
    w: 46,
    h: 48,
    patrolMinX: 6000,
    patrolMaxX: 6330,
    speed: 84,
    chargeSpeed: 175,
    attackRange: 155,
  },
];

// Tepat 3 Kotak Misteri yang memetakan 3 soal unik Level 6 — Blue Moon
export const LEVEL6_MYSTERY_BLOCKS: MysteryBlockDef[] = [
  { id: 'mb_1', order: 1, x: 545, y: 276, size: 48 },
  { id: 'mb_2', order: 2, x: 3095, y: 276, size: 48 },
  { id: 'mb_3', order: 3, x: 6435, y: 276, size: 48 },
];

export const LEVEL6_COINS: CoinDef[] = [
  { id: 'l6_c1', x: 225, y: 392 },
  { id: 'l6_c2', x: 270, y: 392 },
  { id: 'l6_c3', x: 405, y: 294 },
  { id: 'l6_c4', x: 455, y: 294 },
  { id: 'l6_c5', x: 569, y: 226 },
  { id: 'l6_c6', x: 965, y: 288 },
  { id: 'l6_c7', x: 1015, y: 288 },
  { id: 'l6_c8', x: 1475, y: 372 },
  { id: 'l6_c9', x: 1580, y: 372 },
  { id: 'l6_c10', x: 1775, y: 356 },
  { id: 'l6_c11', x: 2040, y: 392 },
  { id: 'l6_c12', x: 2510, y: 292 },
  { id: 'l6_c13', x: 2560, y: 292 },
  { id: 'l6_c14', x: 2710, y: 242 },
  { id: 'l6_c15', x: 2755, y: 242 },
  { id: 'l6_c16', x: 3119, y: 226 },
  { id: 'l6_c17', x: 3290, y: 294 },
  { id: 'l6_c18', x: 3790, y: 370 },
  { id: 'l6_c19', x: 3890, y: 370 },
  { id: 'l6_c20', x: 4090, y: 354 },
  { id: 'l6_c21', x: 4140, y: 354 },
  { id: 'l6_c22', x: 4520, y: 392 },
  { id: 'l6_c23', x: 4730, y: 290 },
  { id: 'l6_c24', x: 4780, y: 290 },
  { id: 'l6_c25', x: 5085, y: 286 },
  { id: 'l6_c26', x: 5135, y: 286 },
  { id: 'l6_c27', x: 5640, y: 372 },
  { id: 'l6_c28', x: 5760, y: 372 },
  { id: 'l6_c29', x: 6225, y: 292 },
  { id: 'l6_c30', x: 6459, y: 226 },
  { id: 'l6_c31', x: 6560, y: 392 },
  { id: 'l6_c32', x: 6605, y: 392 },
];

// Urutan Akhir Level 6: Kotak #3 (6435) -> Interaksi Raja Vampir (6685) -> Batas Fisik (6760) -> Raja Vampir (6820) + Kastil Vampir (6860) -> Bendera Finis (7090)
export const LEVEL6_NPC_POSITION = { x: 6820, y: GROUND_Y };
export const LEVEL6_NPC_INTERACT_TRIGGER_X = 6685;
export const LEVEL6_NPC_BARRIER_X = 6760;
export const LEVEL6_FINISH_FLAG = { x: 7090, y: GROUND_Y, poleHeight: 220 };

// Dekorasi Visual Gothic Level 6 (Hanya pohon angker tanpa daun, rumah vampir, pagar besi, & Kastil Vampir megah; NOL kaktus / pohon kelapa!)
export const LEVEL6_SCENIC_PROPS: ScenicPropDef[] = [
  // Zona 1: Gerbang Desa Kutukan Bulan Merah
  { x: 145, y: GROUND_Y, kind: 'sign', text: 'MULAI' },
  { x: 225, y: GROUND_Y, kind: 'haunted_tree', scale: 1.05, variant: 0 },
  { x: 430, y: GROUND_Y, kind: 'vampire_house', scale: 0.96, variant: 0 },
  { x: 560, y: GROUND_Y, kind: 'iron_fence', scale: 1.0 },
  { x: 710, y: GROUND_Y, kind: 'haunted_tree', scale: 0.95, variant: 1 },
  { x: 1185, y: GROUND_Y, kind: 'vampire_house', scale: 0.92, variant: 1 },
  { x: 1300, y: GROUND_Y, kind: 'haunted_tree', scale: 0.9, variant: 0 },

  // Zona 2: Hutan Angker & Desa Gothic
  { x: 1995, y: GROUND_Y, kind: 'haunted_tree', scale: 1.08, variant: 1 },
  { x: 2150, y: GROUND_Y, kind: 'iron_fence', scale: 1.05 },
  { x: 2345, y: GROUND_Y, kind: 'vampire_house', scale: 1.02, variant: 1 },
  { x: 2610, y: GROUND_Y, kind: 'haunted_tree', scale: 0.98, variant: 0 },
  { x: 2945, y: GROUND_Y, kind: 'iron_fence', scale: 1.0 },
  { x: 3255, y: GROUND_Y, kind: 'vampire_house', scale: 0.96, variant: 0 },
  { x: 3560, y: GROUND_Y, kind: 'haunted_tree', scale: 1.05, variant: 1 },

  // Zona 3: Pemukiman Vampir & Pekarangan Berpagar Besi
  { x: 4365, y: GROUND_Y, kind: 'haunted_tree', scale: 1.0, variant: 0 },
  { x: 4590, y: GROUND_Y, kind: 'vampire_house', scale: 1.04, variant: 0 },
  { x: 4845, y: GROUND_Y, kind: 'iron_fence', scale: 1.05 },
  { x: 5110, y: GROUND_Y, kind: 'vampire_house', scale: 0.98, variant: 1 },
  { x: 5385, y: GROUND_Y, kind: 'haunted_tree', scale: 1.06, variant: 1 },

  // Zona 4: Pelataran Agung & KASTIL RAJA VAMPIR (Paling Besar di belakang NPC terakhir)
  { x: 6010, y: GROUND_Y, kind: 'haunted_tree', scale: 1.05, variant: 0 },
  { x: 6300, y: GROUND_Y, kind: 'iron_fence', scale: 1.1 },
  { x: 6560, y: GROUND_Y, kind: 'haunted_tree', scale: 0.96, variant: 1 },
  { x: 6860, y: GROUND_Y, kind: 'vampire_castle', scale: 1.12 },
  { x: 7265, y: GROUND_Y, kind: 'haunted_tree', scale: 1.02, variant: 0 },
];

export { LOGICAL_HEIGHT, GROUND_Y };
