import {
  ArrowTrapDef,
  CoinDef,
  HazardDef,
  MovingPlatformDef,
  MysteryBlockDef,
  ScenicPropDef,
  StaticPlatformDef,
} from './levelTypes';
import { GROUND_Y, LOGICAL_HEIGHT } from './levelData';

export const LEVEL3_WORLD_WIDTH = 7200;
export const LEVEL3_PIT_DEATH_Y = GROUND_Y + 36; // 476 — tepat saat menyentuh permukaan lautan asam
export const LEVEL3_PLAYER_START = { x: 88, y: GROUND_Y - 64 };

export const LEVEL3_STATIC_PLATFORMS: StaticPlatformDef[] = [
  // ZONA 1: Jembatan Awal Hutan Beracun (x: 0..720) -> Celah Asam #1 (720..845) -> Jembatan Retak (845..1190)
  { id: 'l3_br_start', x: 0, y: GROUND_Y, w: 720, h: 28, kind: 'toxic_bridge' },
  { id: 'l3_plat_1', x: 405, y: 344, w: 120, h: 20, kind: 'floating' },
  { id: 'l3_br_2', x: 845, y: GROUND_Y, w: 345, h: 28, kind: 'toxic_bridge', crackedVisual: true },

  // ZONA 2: Celah Asam #2 (1190..1300) -> Dermaga Aman (1300..1470) -> Jembatan Runtuh Bertahap #1 (1474..2060)
  { id: 'l3_br_pier1', x: 1300, y: GROUND_Y, w: 170, h: 28, kind: 'toxic_bridge' },
  { id: 'l3_col_1a', x: 1474, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  { id: 'l3_col_1b', x: 1558, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  { id: 'l3_col_1c', x: 1642, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  { id: 'l3_col_1d', x: 1726, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  { id: 'l3_col_1e', x: 1810, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  { id: 'l3_col_1f', x: 1894, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  { id: 'l3_col_1g', x: 1978, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },

  // Dermaga Salamander & Duri Gantung (2062..2602)
  { id: 'l3_br_3', x: 2062, y: GROUND_Y, w: 540, h: 28, kind: 'toxic_bridge', crackedVisual: true },
  { id: 'l3_plat_2', x: 2235, y: 334, w: 126, h: 20, kind: 'floating' },

  // ZONA 3: Penyeberangan Lautan Asam + Rakit Kayu Bergerak (2602..3075)
  { id: 'l3_pier_island1', x: 2700, y: 416, w: 108, h: 24, kind: 'toxic_bridge' },

  // Jembatan Jebakan Panah & Kotak Misteri #2 (3075..3860)
  { id: 'l3_br_4', x: 3075, y: GROUND_Y, w: 785, h: 28, kind: 'toxic_bridge', crackedVisual: true },
  { id: 'l3_plat_mb2', x: 3082, y: 348, w: 86, h: 20, kind: 'floating' },
  { id: 'l3_plat_3', x: 3415, y: 340, w: 124, h: 20, kind: 'floating' },

  // ZONA 4: Celah Asam #4 (3860..3985) -> Dermaga Aman (3985..4375) -> Jembatan Runtuh Bertahap #2 (4379..5110)
  { id: 'l3_br_5', x: 3985, y: GROUND_Y, w: 390, h: 28, kind: 'toxic_bridge' },
  { id: 'l3_col_2a', x: 4379, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  { id: 'l3_col_2b', x: 4463, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  { id: 'l3_col_2c', x: 4547, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  { id: 'l3_col_2d', x: 4631, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  // Celah lompatan pendek di tengah jembatan runtuh #2 (4709..4780 = 71px)
  { id: 'l3_col_2e', x: 4780, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  { id: 'l3_col_2f', x: 4864, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  { id: 'l3_col_2g', x: 4948, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },
  { id: 'l3_col_2h', x: 5032, y: GROUND_Y, w: 78, h: 24, kind: 'collapsing_bridge' },

  // Dermaga Aman Sebelum Zona Akhir (5116..5476)
  { id: 'l3_br_6', x: 5116, y: GROUND_Y, w: 360, h: 28, kind: 'toxic_bridge' },

  // ZONA 5: Celah Asam #5 (5476..5596) -> Jembatan Akhir Dewa Kematian & Bendera Finis (5596..7200)
  { id: 'l3_br_final', x: 5596, y: GROUND_Y, w: 1604, h: 28, kind: 'toxic_bridge' },
  { id: 'l3_plat_4', x: 5615, y: 344, w: 135, h: 20, kind: 'floating' },
];

export const LEVEL3_MOVING_PLATFORMS: MovingPlatformDef[] = [
  {
    id: 'l3_raft_1',
    x: 2855,
    y: 420,
    w: 110,
    h: 22,
    axis: 'x',
    range: 92,
    speed: 1.55,
    phase: 0,
    kind: 'toxic_raft',
  },
];

export const LEVEL3_HAZARDS: HazardDef[] = [
  // Lautan Asam Berduri (Duri muncul dari permukaan asam di bawah celah jembatan)
  {
    id: 'l3_acid_spk_1',
    kind: 'acid_spike',
    x: 736,
    y: GROUND_Y + 2,
    w: 92,
    h: 36,
    timed: false,
  },
  {
    id: 'l3_acid_spk_2',
    kind: 'acid_spike',
    x: 1205,
    y: GROUND_Y + 2,
    w: 80,
    h: 36,
    timed: true,
    period: 3.8,
    phase: 0.2,
  },
  {
    id: 'l3_acid_spk_3',
    kind: 'acid_spike',
    x: 2618,
    y: GROUND_Y + 2,
    w: 72,
    h: 36,
    timed: true,
    period: 3.8,
    phase: 0.9,
  },
  {
    id: 'l3_acid_spk_4',
    kind: 'acid_spike',
    x: 2820,
    y: GROUND_Y + 2,
    w: 140,
    h: 36,
    timed: true,
    period: 4.0,
    phase: 0.4,
  },
  {
    id: 'l3_acid_spk_5',
    kind: 'acid_spike',
    x: 3876,
    y: GROUND_Y + 2,
    w: 92,
    h: 36,
    timed: false,
  },
  {
    id: 'l3_acid_spk_6',
    kind: 'acid_spike',
    x: 4712,
    y: GROUND_Y + 2,
    w: 64,
    h: 36,
    timed: true,
    period: 3.8,
    phase: 0.5,
  },
  {
    id: 'l3_acid_spk_7',
    kind: 'acid_spike',
    x: 5492,
    y: GROUND_Y + 2,
    w: 88,
    h: 36,
    timed: true,
    period: 3.8,
    phase: 1.1,
  },

  // Musuh Utama: Salamander Beracun (tanpa tembakan peluru asam agar ramah pemain seperti Level 1-2)
  {
    id: 'l3_sal_1',
    kind: 'toxic_salamander',
    x: 985,
    y: GROUND_Y - 36,
    w: 60,
    h: 36,
    patrolMinX: 875,
    patrolMaxX: 1160,
    speed: 78,
    chargeSpeed: 160,
    canSpit: false,
    canJump: false,
  },
  {
    id: 'l3_sal_2',
    kind: 'toxic_salamander',
    x: 2375,
    y: GROUND_Y - 36,
    w: 60,
    h: 36,
    patrolMinX: 2245,
    patrolMaxX: 2570,
    speed: 82,
    chargeSpeed: 168,
    canSpit: false,
    canJump: true,
  },
  {
    id: 'l3_sal_3',
    kind: 'toxic_salamander',
    x: 4140,
    y: GROUND_Y - 36,
    w: 60,
    h: 36,
    patrolMinX: 4035,
    patrolMaxX: 4345,
    speed: 84,
    chargeSpeed: 170,
    canSpit: false,
    canJump: false,
  },
  {
    id: 'l3_sal_4',
    kind: 'toxic_salamander',
    x: 5655,
    y: GROUND_Y - 36,
    w: 60,
    h: 36,
    patrolMinX: 5605,
    patrolMaxX: 5740,
    speed: 84,
    chargeSpeed: 170,
    canSpit: false,
    canJump: false,
  },
];

// Jebakan Panah (Arrow Traps) dihapus sesuai revisi kesulitan Level 3
export const LEVEL3_ARROW_TRAPS: ArrowTrapDef[] = [];

// Tepat 3 Kotak Misteri yang memetakan 3 soal dari Bank 6 Soal Level 3
export const LEVEL3_MYSTERY_BLOCKS: MysteryBlockDef[] = [
  { id: 'mb_1', order: 1, x: 560, y: 278, size: 48 },
  { id: 'mb_2', order: 2, x: 3178, y: 256, size: 48 },
  { id: 'mb_3', order: 3, x: 5825, y: 278, size: 48 },
];

export const LEVEL3_COINS: CoinDef[] = [
  { id: 'l3_c1', x: 220, y: 392 },
  { id: 'l3_c2', x: 265, y: 392 },
  { id: 'l3_c3', x: 445, y: 294 },
  { id: 'l3_c4', x: 490, y: 294 },
  { id: 'l3_c5', x: 584, y: 228 },
  { id: 'l3_c6', x: 782, y: 342 },
  { id: 'l3_c7', x: 960, y: 392 },
  { id: 'l3_c8', x: 1085, y: 392 },
  { id: 'l3_c9', x: 1245, y: 342 },
  { id: 'l3_c10', x: 1385, y: 392 },
  { id: 'l3_c11', x: 1555, y: 392 },
  { id: 'l3_c12', x: 1680, y: 392 },
  { id: 'l3_c13', x: 1810, y: 392 },
  { id: 'l3_c14', x: 1935, y: 392 },
  { id: 'l3_c15', x: 2275, y: 284 },
  { id: 'l3_c16', x: 2320, y: 284 },
  { id: 'l3_c17', x: 2470, y: 392 },
  { id: 'l3_c18', x: 2650, y: 344 },
  { id: 'l3_c19', x: 2754, y: 364 },
  { id: 'l3_c20', x: 2915, y: 356, attachedPlatformId: 'l3_raft_1', offsetX: 55, offsetY: -52 },
  { id: 'l3_c21', x: 3015, y: 352 },
  { id: 'l3_c22', x: 3202, y: 206 },
  { id: 'l3_c23', x: 3455, y: 290 },
  { id: 'l3_c24', x: 3500, y: 290 },
  { id: 'l3_c25', x: 3628, y: 392 },
  { id: 'l3_c26', x: 3922, y: 342 },
  { id: 'l3_c27', x: 4095, y: 392 },
  { id: 'l3_c28', x: 4230, y: 392 },
  { id: 'l3_c29', x: 4460, y: 392 },
  { id: 'l3_c30', x: 4585, y: 392 },
  { id: 'l3_c31', x: 4744, y: 342 },
  { id: 'l3_c32', x: 4905, y: 392 },
  { id: 'l3_c33', x: 5030, y: 392 },
  { id: 'l3_c34', x: 5215, y: 392 },
  { id: 'l3_c35', x: 5340, y: 392 },
  { id: 'l3_c36', x: 5536, y: 342 },
  { id: 'l3_c37', x: 5849, y: 228 },
  { id: 'l3_c38', x: 5865, y: 392 },
  { id: 'l3_c39', x: 5900, y: 392 },
  { id: 'l3_c40', x: 5935, y: 392 },
];

// Urutan Akhir Level 3: Kotak #3 (5800) -> Zona Interaksi Dewa Kematian (5935) -> Batas Fisik (6008) -> NPC (6060) -> Bendera Finis (6300) -> Jalan keluar layar (7200)
export const LEVEL3_NPC_POSITION = { x: 6060, y: GROUND_Y };
export const LEVEL3_NPC_INTERACT_TRIGGER_X = 5935;
export const LEVEL3_NPC_BARRIER_X = 6008;
export const LEVEL3_FINISH_FLAG = { x: 6300, y: GROUND_Y, poleHeight: 220 };

export const LEVEL3_SCENIC_PROPS: ScenicPropDef[] = [
  // Zona 1: Penanda Awal, Lentera Jembatan, Pohon Hutan Beracun
  { x: 145, y: GROUND_Y, kind: 'sign', text: 'MULAI' },
  { x: 250, y: GROUND_Y, kind: 'bridge_lantern', variant: 0 },
  { x: 355, y: GROUND_Y, kind: 'toxic_tree', scale: 1.08, variant: 0 },
  { x: 660, y: GROUND_Y, kind: 'sign', text: 'AWAS ASAM' },
  { x: 895, y: GROUND_Y, kind: 'bridge_lantern', variant: 1 },
  { x: 1095, y: GROUND_Y, kind: 'toxic_tree', scale: 1.0, variant: 1 },

  // Zona 2: Peringatan Jembatan Runtuh & Gerbang Tanaman Merambat Beracun
  { x: 1365, y: GROUND_Y, kind: 'sign', text: 'JEMBATAN RUNTUH' },
  { x: 1445, y: GROUND_Y, kind: 'bridge_lantern', variant: 0 },
  { x: 2110, y: GROUND_Y, kind: 'toxic_vine_arch', scale: 1.0 },
  { x: 2495, y: GROUND_Y, kind: 'toxic_tree', scale: 1.12, variant: 0 },

  // Zona 3: Pulau Rakit & Dermaga Asam
  { x: 2755, y: 416, kind: 'bridge_lantern', variant: 1 },
  { x: 3125, y: GROUND_Y, kind: 'sign', text: 'WASPADA ASAM' },
  { x: 3340, y: GROUND_Y, kind: 'toxic_tree', scale: 1.05, variant: 1 },
  { x: 3730, y: GROUND_Y, kind: 'toxic_vine_arch', scale: 1.0 },

  // Zona 4: Sarang Salamander & Jembatan Runtuh #2
  { x: 4045, y: GROUND_Y, kind: 'toxic_tree', scale: 1.06, variant: 0 },
  { x: 4315, y: GROUND_Y, kind: 'sign', text: 'TERUS MAJU!' },
  { x: 5180, y: GROUND_Y, kind: 'bridge_lantern', variant: 0 },
  { x: 5365, y: GROUND_Y, kind: 'toxic_tree', scale: 1.1, variant: 1 },

  // Zona 5: Menuju Dewa Kematian & Bendera Finis
  { x: 5650, y: GROUND_Y, kind: 'toxic_vine_arch', scale: 1.05 },
  { x: 5915, y: GROUND_Y, kind: 'bridge_lantern', variant: 1 },
  { x: 6185, y: GROUND_Y, kind: 'bridge_lantern', variant: 0 },
  { x: 6450, y: GROUND_Y, kind: 'toxic_tree', scale: 1.12, variant: 0 },
  { x: 6630, y: GROUND_Y, kind: 'toxic_vine_arch', scale: 1.1 },
];

export { LOGICAL_HEIGHT, GROUND_Y };
