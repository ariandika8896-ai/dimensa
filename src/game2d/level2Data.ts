import {
  CoinDef,
  HazardDef,
  MovingPlatformDef,
  MysteryBlockDef,
  ScenicPropDef,
  StaticPlatformDef,
} from './levelTypes';
import { GROUND_Y, LOGICAL_HEIGHT, PIT_DEATH_Y } from './levelData';

export const LEVEL2_WORLD_WIDTH = 6600;
export const LEVEL2_PLAYER_START = { x: 88, y: GROUND_Y - 64 };

export const LEVEL2_STATIC_PLATFORMS: StaticPlatformDef[] = [
  // ZONA 1: Gerbang Kebun & Tumpukan Jerami (x: 0..1150) -> Lubang Irigasi #1 (1150..1760)
  { id: 'l2_g1', x: 0, y: GROUND_Y, w: 1150, h: 140, kind: 'ground' },
  { id: 'l2_hay_1', x: 420, y: GROUND_Y - 48, w: 74, h: 48, kind: 'haystack' },
  { id: 'l2_hay_2', x: 520, y: GROUND_Y - 92, w: 74, h: 92, kind: 'haystack' },
  { id: 'l2_plat_high1', x: 855, y: 342, w: 126, h: 24, kind: 'floating' },

  // ZONA 2: Lubang Irigasi #1 + Platform Kayu Rapuh + Pulau Penengah (1150..1760)
  { id: 'l2_frag_1', x: 1220, y: 400, w: 112, h: 24, kind: 'fragile' },
  { id: 'l2_frag_2', x: 1405, y: 368, w: 112, h: 24, kind: 'fragile' },
  { id: 'l2_pier_mid', x: 1580, y: 388, w: 110, h: 152, kind: 'stone' },

  // Daratan Perkebunan Tengah (1760..2340) -> Sungai Kebun (2340..3180)
  { id: 'l2_g2', x: 1760, y: GROUND_Y, w: 580, h: 140, kind: 'ground' },
  { id: 'l2_tier_1', x: 1885, y: 348, w: 118, h: 24, kind: 'floating' },
  { id: 'l2_hay_mid', x: 2225, y: GROUND_Y - 48, w: 72, h: 48, kind: 'haystack' },

  // ZONA 3: Jembatan Kayu di Atas Sungai (2340..2720) -> Gerobak Panen Bergerak #1 (2770..3118)
  { id: 'l2_bridge_1', x: 2340, y: 422, w: 380, h: 22, kind: 'bridge' },
  { id: 'l2_bridge_canopy', x: 2475, y: 318, w: 124, h: 24, kind: 'floating' },

  // Daratan Bukit Jerami & Kincir (3180..3760) -> Lubang Irigasi #2 (3760..4640)
  { id: 'l2_g3', x: 3180, y: GROUND_Y, w: 580, h: 140, kind: 'ground' },
  { id: 'l2_hay_3', x: 3320, y: GROUND_Y - 48, w: 72, h: 48, kind: 'haystack' },
  { id: 'l2_hay_4', x: 3425, y: GROUND_Y - 96, w: 76, h: 96, kind: 'haystack' },
  { id: 'l2_hay_5', x: 3545, y: GROUND_Y - 48, w: 72, h: 48, kind: 'haystack' },

  // ZONA 4: Kombinasi Platform Kayu Rapuh + Pulau Batu + Gerobak Panen Bergerak #2 (3760..4640)
  { id: 'l2_frag_3', x: 3825, y: 404, w: 108, h: 24, kind: 'fragile' },
  { id: 'l2_pier_2', x: 4000, y: 378, w: 116, h: 162, kind: 'stone' },
  { id: 'l2_frag_4', x: 4480, y: 396, w: 104, h: 24, kind: 'fragile' },

  // ZONA 5: Daratan Panen Akhir -> Kotak #3 -> Orang-orangan Sawah -> Bendera Finis (4640..6600)
  { id: 'l2_g4', x: 4640, y: GROUND_Y, w: 1960, h: 140, kind: 'ground' },
  { id: 'l2_hay_6', x: 4870, y: GROUND_Y - 64, w: 76, h: 64, kind: 'haystack' },
  { id: 'l2_plat_high2', x: 4985, y: 348, w: 120, h: 24, kind: 'floating' },
];

export const LEVEL2_MOVING_PLATFORMS: MovingPlatformDef[] = [
  {
    id: 'l2_mcart_1',
    x: 2770,
    y: 392,
    w: 118,
    h: 30,
    axis: 'x',
    range: 230,
    speed: 1.5,
    phase: 0,
    kind: 'harvest_cart',
  },
  {
    id: 'l2_mcart_2',
    x: 4165,
    y: 372,
    w: 118,
    h: 30,
    axis: 'x',
    range: 135,
    speed: 1.7,
    phase: 0.6,
    kind: 'harvest_cart',
  },
];

export const LEVEL2_HAZARDS: HazardDef[] = [
  {
    id: 'l2_boar_1',
    kind: 'wild_boar',
    x: 885,
    y: GROUND_Y - 40,
    w: 52,
    h: 40,
    patrolMinX: 815,
    patrolMaxX: 1095,
    speed: 88,
    chargeSpeed: 215,
  },
  {
    id: 'l2_boar_2',
    kind: 'wild_boar',
    x: 1915,
    y: GROUND_Y - 40,
    w: 52,
    h: 40,
    patrolMinX: 1835,
    patrolMaxX: 2035,
    speed: 96,
    chargeSpeed: 225,
  },
  {
    id: 'l2_boar_3',
    kind: 'wild_boar',
    x: 2495,
    y: 422 - 40,
    w: 52,
    h: 40,
    patrolMinX: 2405,
    patrolMaxX: 2675,
    speed: 92,
    chargeSpeed: 210,
  },
  {
    id: 'l2_boar_4',
    kind: 'wild_boar',
    x: 5005,
    y: GROUND_Y - 40,
    w: 52,
    h: 40,
    patrolMinX: 4960,
    patrolMaxX: 5090,
    speed: 102,
    chargeSpeed: 235,
  },
];

// Tepat 3 Kotak Misteri yang memetakan 3 soal dari Bank 6 Soal Level 2
export const LEVEL2_MYSTERY_BLOCKS: MysteryBlockDef[] = [
  { id: 'mb_1', order: 1, x: 640, y: 278, size: 48 },
  { id: 'mb_2', order: 2, x: 2115, y: 278, size: 48 },
  { id: 'mb_3', order: 3, x: 5175, y: 278, size: 48 },
];

export const LEVEL2_COINS: CoinDef[] = [
  { id: 'l2_c1', x: 220, y: 392 },
  { id: 'l2_c2', x: 265, y: 392 },
  { id: 'l2_c3', x: 455, y: 340 },
  { id: 'l2_c4', x: 555, y: 292 },
  { id: 'l2_c5', x: 664, y: 228 },
  { id: 'l2_c6', x: 885, y: 292 },
  { id: 'l2_c7', x: 935, y: 292 },
  { id: 'l2_c8', x: 1110, y: 392 },
  { id: 'l2_c9', x: 1275, y: 348 },
  { id: 'l2_c10', x: 1460, y: 316 },
  { id: 'l2_c11', x: 1635, y: 336 },
  { id: 'l2_c12', x: 1810, y: 392 },
  { id: 'l2_c13', x: 1920, y: 296 },
  { id: 'l2_c14', x: 1965, y: 296 },
  { id: 'l2_c15', x: 2260, y: 336 },
  { id: 'l2_c16', x: 2420, y: 370 },
  { id: 'l2_c17', x: 2515, y: 266 },
  { id: 'l2_c18', x: 2565, y: 266 },
  { id: 'l2_c19', x: 2675, y: 370 },
  { id: 'l2_c20', x: 2885, y: 328, attachedPlatformId: 'l2_mcart_1', offsetX: 28, offsetY: -56 },
  { id: 'l2_c21', x: 2965, y: 318, attachedPlatformId: 'l2_mcart_1', offsetX: 59, offsetY: -64 },
  { id: 'l2_c22', x: 3045, y: 328, attachedPlatformId: 'l2_mcart_1', offsetX: 90, offsetY: -56 },
  { id: 'l2_c23', x: 3240, y: 392 },
  { id: 'l2_c24', x: 3355, y: 340 },
  { id: 'l2_c25', x: 3460, y: 292 },
  { id: 'l2_c26', x: 3580, y: 340 },
  { id: 'l2_c27', x: 3700, y: 392 },
  { id: 'l2_c28', x: 3880, y: 352 },
  { id: 'l2_c29', x: 4058, y: 326 },
  { id: 'l2_c30', x: 4255, y: 308, attachedPlatformId: 'l2_mcart_2', offsetX: 38, offsetY: -56 },
  { id: 'l2_c31', x: 4325, y: 308, attachedPlatformId: 'l2_mcart_2', offsetX: 80, offsetY: -56 },
  { id: 'l2_c32', x: 4532, y: 344 },
  { id: 'l2_c33', x: 4700, y: 392 },
  { id: 'l2_c34', x: 4908, y: 324 },
  { id: 'l2_c35', x: 5020, y: 296 },
  { id: 'l2_c36', x: 5065, y: 296 },
  { id: 'l2_c37', x: 5265, y: 392 },
  { id: 'l2_c38', x: 5315, y: 392 },
  { id: 'l2_c39', x: 5365, y: 392 },
  { id: 'l2_c40', x: 5415, y: 392 },
];

// Urutan Akhir Level 2: Kotak #3 (5175) -> Zona Interaksi Orang-orangan Sawah (5395) -> Batas Fisik (5468) -> NPC (5520) -> Bendera Finis (5780)
export const LEVEL2_NPC_POSITION = { x: 5520, y: GROUND_Y };
export const LEVEL2_NPC_INTERACT_TRIGGER_X = 5395;
export const LEVEL2_NPC_BARRIER_X = 5468;
export const LEVEL2_FINISH_FLAG = { x: 5780, y: GROUND_Y, poleHeight: 220 };

export const LEVEL2_SCENIC_PROPS: ScenicPropDef[] = [
  // Zona 1: Lumbung Padi, Pohon Mangga, Pohon Jeruk, Pohon Pisang, Pagar, Keranjang Buah
  { x: 155, y: GROUND_Y, kind: 'sign', text: 'MULAI' },
  { x: 290, y: GROUND_Y, kind: 'barn', scale: 1.0 },
  { x: 365, y: GROUND_Y, kind: 'fence', scale: 1.0 },
  { x: 498, y: GROUND_Y, kind: 'fruit_basket', variant: 0 },
  { x: 605, y: GROUND_Y, kind: 'fruit_tree', species: 'mango', scale: 1.1 },
  { x: 730, y: GROUND_Y, kind: 'deco_cart', scale: 1.0 },
  { x: 765, y: GROUND_Y, kind: 'fruit_tree', species: 'orange', scale: 1.02 },
  { x: 960, y: GROUND_Y, kind: 'fruit_tree', species: 'banana', scale: 1.05 },
  { x: 1095, y: GROUND_Y, kind: 'sign', text: 'IRIGASI' },

  // Zona 2: Gudang Panen, Pohon Apel, Pohon Rambutan, Tumpukan Jerami
  { x: 1805, y: GROUND_Y, kind: 'sign', text: 'AWAS BABI' },
  { x: 1890, y: GROUND_Y, kind: 'warehouse', scale: 1.0 },
  { x: 2045, y: GROUND_Y, kind: 'fruit_tree', species: 'apple', scale: 1.08 },
  { x: 2175, y: GROUND_Y, kind: 'fruit_tree', species: 'rambutan', scale: 1.06 },
  { x: 2305, y: GROUND_Y, kind: 'sign', text: 'JEMBATAN' },

  // Zona 3: Kincir Angin, Pohon Jambu, Pohon Mangga, Gerobak & Keranjang
  { x: 3255, y: GROUND_Y, kind: 'fruit_tree', species: 'guava', scale: 1.06 },
  { x: 3405, y: GROUND_Y, kind: 'windmill', scale: 1.0 },
  { x: 3530, y: GROUND_Y, kind: 'fruit_basket', variant: 1 },
  { x: 3655, y: GROUND_Y, kind: 'fruit_tree', species: 'mango', scale: 1.05 },
  { x: 3725, y: GROUND_Y, kind: 'sign', text: 'KAYU RAPUH' },

  // Zona 5: Area Panen Akhir & Jalan Menuju Orang-orangan Sawah
  { x: 4700, y: GROUND_Y, kind: 'fence', scale: 1.0 },
  { x: 4775, y: GROUND_Y, kind: 'fruit_tree', species: 'banana', scale: 1.08 },
  { x: 4990, y: GROUND_Y, kind: 'deco_haystack', scale: 1.0 },
  { x: 5110, y: GROUND_Y, kind: 'fruit_tree', species: 'orange', scale: 1.08 },
  { x: 5275, y: GROUND_Y, kind: 'barn', scale: 0.92 },
  { x: 5365, y: GROUND_Y, kind: 'fruit_basket', variant: 0 },
  { x: 5645, y: GROUND_Y, kind: 'fruit_tree', species: 'rambutan', scale: 1.08 },
  { x: 5935, y: GROUND_Y, kind: 'fruit_tree', species: 'apple', scale: 1.1 },
  { x: 6085, y: GROUND_Y, kind: 'deco_cart', scale: 1.0 },
  { x: 6220, y: GROUND_Y, kind: 'fruit_tree', species: 'guava', scale: 1.06 },
  { x: 6360, y: GROUND_Y, kind: 'fence', scale: 1.0 },
];

export { LOGICAL_HEIGHT, GROUND_Y, PIT_DEATH_Y };
