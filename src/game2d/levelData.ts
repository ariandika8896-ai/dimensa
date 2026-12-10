export const LOGICAL_HEIGHT = 540;
export const WORLD_WIDTH = 6200;
export const GROUND_Y = 440;
export const PIT_DEATH_Y = 524;

export interface StaticPlatformDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'ground' | 'floating' | 'bridge' | 'pipe' | 'stone';
  isTrap?: boolean;
}

export interface MovingPlatformDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  axis: 'x' | 'y';
  range: number;
  speed: number;
  phase?: number;
}

export interface HazardDef {
  id: string;
  kind: 'spike' | 'patrol_bot';
  x: number;
  y: number;
  w: number;
  h: number;
  patrolMinX?: number;
  patrolMaxX?: number;
  speed?: number;
}

import type { CoinDef } from './levelTypes';
export type { CoinDef };

export interface MysteryBlockDef {
  id: string;
  order: number;
  x: number;
  y: number;
  size: number;
}

export interface ScenicPropDef {
  x: number;
  y: number;
  kind: 'tree' | 'bush' | 'flower' | 'rock' | 'sign' | 'arch';
  scale?: number;
  variant?: number;
  text?: string;
}

export const PLAYER_START = { x: 88, y: GROUND_Y - 64 };

export const STATIC_PLATFORMS: StaticPlatformDef[] = [
  // ZONA 1: Lembah Akademi Awal (x: 0..980) -> Jurang Terbuka #1 (980..1245)
  { id: 'g_1', x: 0, y: GROUND_Y, w: 980, h: 140, kind: 'ground' },
  { id: 'pipe_1', x: 340, y: GROUND_Y - 68, w: 68, h: 68, kind: 'pipe', isTrap: false },
  { id: 'pipe_2', x: 765, y: GROUND_Y - 94, w: 72, h: 94, kind: 'pipe', isTrap: true },

  // ZONA 2: Pulau Jurang Sungai & Platform Bertingkat (x: 1055..2260)
  { id: 'plat_gap_1', x: 1055, y: 378, w: 112, h: 28, kind: 'floating' },
  { id: 'g_2', x: 1245, y: GROUND_Y, w: 505, h: 140, kind: 'ground' },
  { id: 'tier_1', x: 1365, y: 342, w: 125, h: 26, kind: 'floating' },
  { id: 'tier_2', x: 1525, y: 258, w: 130, h: 26, kind: 'floating' },
  { id: 'tier_3', x: 1680, y: 334, w: 112, h: 26, kind: 'floating' },

  // Jurang Terbuka #2 (1750..1920) -> Pulau Tengah g_3 (1920..2260)
  { id: 'g_3', x: 1920, y: GROUND_Y, w: 340, h: 140, kind: 'ground' },
  { id: 'plat_g3_step', x: 2065, y: 344, w: 105, h: 24, kind: 'floating' },
  { id: 'stone_step_1', x: 2185, y: GROUND_Y - 46, w: 64, h: 46, kind: 'stone' },

  // ZONA 3: Jurang Terbuka #3 (2260..2560, dilewati mplat_elev) -> Jembatan Gantung (2800..3190)
  { id: 'g_4', x: 2560, y: GROUND_Y, w: 240, h: 140, kind: 'ground' },
  { id: 'bridge_1', x: 2800, y: 422, w: 390, h: 22, kind: 'bridge' },
  { id: 'plat_bridge_step', x: 2945, y: 332, w: 110, h: 22, kind: 'floating' },
  { id: 'g_5', x: 3190, y: GROUND_Y, w: 270, h: 140, kind: 'ground' },

  // Jurang Terbuka #4 (3460..3960, dilewati plat_safe_mid & mplat_horiz)
  { id: 'plat_safe_mid', x: 3530, y: 384, w: 108, h: 26, kind: 'floating' },

  // ZONA 4: Daratan Utama Akhir — Kotak Misteri #3 -> NPC Penjaga -> Bendera Finis -> Jalan Keluar Layar
  { id: 'g_6', x: 3960, y: GROUND_Y, w: 2240, h: 140, kind: 'ground' },
  { id: 'final_step_1', x: 4325, y: 348, w: 120, h: 26, kind: 'floating' },
  { id: 'final_pipe', x: 4510, y: GROUND_Y - 72, w: 68, h: 72, kind: 'pipe', isTrap: false },
];

export const MOVING_PLATFORMS: MovingPlatformDef[] = [
  { id: 'mplat_elev', x: 2345, y: 396, w: 118, h: 26, axis: 'y', range: -92, speed: 2.0, phase: 0 },
  { id: 'mplat_horiz', x: 3675, y: 362, w: 124, h: 26, axis: 'x', range: 145, speed: 1.75, phase: 0.4 },
];

export const HAZARDS: HazardDef[] = [
  { id: 'haz_spike_1', kind: 'spike', x: 1585, y: GROUND_Y - 26, w: 54, h: 26 },
  {
    id: 'haz_bot_1',
    kind: 'patrol_bot',
    x: 2090,
    y: GROUND_Y - 38,
    w: 40,
    h: 38,
    patrolMinX: 2065,
    patrolMaxX: 2175,
    speed: 92,
  },
  {
    id: 'haz_bot_2',
    kind: 'patrol_bot',
    x: 2945,
    y: 422 - 38,
    w: 40,
    h: 38,
    patrolMinX: 2825,
    patrolMaxX: 3150,
    speed: 108,
  },
  { id: 'haz_spike_2', kind: 'spike', x: 3305, y: GROUND_Y - 26, w: 56, h: 26 },
  {
    id: 'haz_bot_3',
    kind: 'patrol_bot',
    x: 4215,
    y: GROUND_Y - 38,
    w: 40,
    h: 38,
    patrolMinX: 4100,
    patrolMaxX: 4465,
    speed: 105,
  },
];

// Tepat 3 Kotak Misteri yang memetakan 3 soal pertama dari Bank 6 Soal Level 1
export const MYSTERY_BLOCKS: MysteryBlockDef[] = [
  { id: 'mb_1', order: 1, x: 540, y: 278, size: 48 },
  { id: 'mb_2', order: 2, x: 1965, y: 278, size: 48 },
  { id: 'mb_3', order: 3, x: 4700, y: 278, size: 48 },
];

export const COINS: CoinDef[] = [
  { id: 'c1', x: 210, y: 392 },
  { id: 'c2', x: 255, y: 392 },
  { id: 'c3', x: 340, y: 322 },
  { id: 'c4', x: 374, y: 300 },
  { id: 'c5', x: 408, y: 322 },
  { id: 'c6', x: 640, y: 392 },
  { id: 'c7', x: 685, y: 392 },
  { id: 'c8', x: 778, y: 292 },
  { id: 'c9', x: 825, y: 292 },
  { id: 'c10', x: 925, y: 392 },
  { id: 'c11', x: 1110, y: 325 },
  { id: 'c12', x: 1405, y: 290 },
  { id: 'c13', x: 1450, y: 290 },
  { id: 'c14', x: 1565, y: 206 },
  { id: 'c15', x: 1615, y: 206 },
  { id: 'c16', x: 1735, y: 280 },
  { id: 'c17', x: 2115, y: 294 },
  { id: 'c18', x: 2215, y: 340 },
  { id: 'c19', x: 2405, y: 268, attachedPlatformId: 'mplat_elev', offsetX: 59, offsetY: -36 },
  { id: 'c20', x: 2845, y: 370 },
  { id: 'c21', x: 2905, y: 345 },
  { id: 'c22', x: 2970, y: 335 },
  { id: 'c23', x: 3035, y: 345 },
  { id: 'c24', x: 3095, y: 370 },
  { id: 'c25', x: 3332, y: 345 },
  { id: 'c26', x: 3580, y: 330 },
  { id: 'c27', x: 3720, y: 300, attachedPlatformId: 'mplat_horiz', offsetX: 42, offsetY: -54 },
  { id: 'c28', x: 3780, y: 300, attachedPlatformId: 'mplat_horiz', offsetX: 84, offsetY: -54 },
  { id: 'c29', x: 4090, y: 392 },
  { id: 'c30', x: 4365, y: 296 },
  { id: 'c31', x: 4415, y: 296 },
  { id: 'c32', x: 4542, y: 310 },
  { id: 'c33', x: 4845, y: 392 },
  { id: 'c34', x: 4895, y: 392 },
  { id: 'c35', x: 4910, y: 392 },
  { id: 'c36', x: 4785, y: 392 },
];

// Urutan Akhir Level: Kotak Misteri #3 (4700) -> Zona Interaksi NPC (4895) -> Batas Fisik NPC (4968) -> NPC (5020) -> Bendera Finis (5280)
export const NPC_POSITION = { x: 5020, y: GROUND_Y };
export const NPC_INTERACT_TRIGGER_X = 4895;
export const NPC_BARRIER_X = 4968;
export const FINISH_FLAG = { x: 5280, y: GROUND_Y, poleHeight: 220 };

export const SCENIC_PROPS: ScenicPropDef[] = [
  { x: 148, y: GROUND_Y, kind: 'sign', text: 'MULAI' },
  { x: 235, y: GROUND_Y, kind: 'tree', scale: 1.15, variant: 0 },
  { x: 430, y: GROUND_Y, kind: 'rock', scale: 0.95, variant: 0 },
  { x: 485, y: GROUND_Y, kind: 'bush', scale: 1.05 },
  { x: 635, y: GROUND_Y, kind: 'flower', scale: 1.05, variant: 0 },
  { x: 695, y: GROUND_Y, kind: 'sign', text: 'WASPADA PIPA' },
  { x: 900, y: GROUND_Y, kind: 'tree', scale: 0.98, variant: 1 },
  { x: 1320, y: GROUND_Y, kind: 'flower', scale: 1.1, variant: 1 },
  { x: 1495, y: GROUND_Y, kind: 'bush', scale: 1.18 },
  { x: 1705, y: GROUND_Y, kind: 'rock', scale: 0.95, variant: 0 },
  { x: 1945, y: GROUND_Y, kind: 'tree', scale: 1.05, variant: 0 },
  { x: 2235, y: GROUND_Y, kind: 'bush', scale: 0.85 },
  { x: 2645, y: GROUND_Y, kind: 'tree', scale: 1.02, variant: 1 },
  { x: 2740, y: GROUND_Y, kind: 'sign', text: 'JEMBATAN' },
  { x: 3225, y: GROUND_Y, kind: 'bush', scale: 1.05 },
  { x: 3405, y: GROUND_Y, kind: 'rock', scale: 0.9, variant: 1 },
  { x: 4000, y: GROUND_Y, kind: 'arch', scale: 1.05 },
  { x: 4135, y: GROUND_Y, kind: 'flower', scale: 1.1, variant: 0 },
  { x: 4615, y: GROUND_Y, kind: 'rock', scale: 0.85, variant: 0 },
  { x: 4835, y: GROUND_Y, kind: 'tree', scale: 1.12, variant: 0 },
  { x: 5435, y: GROUND_Y, kind: 'flower', scale: 1.08, variant: 1 },
  { x: 5560, y: GROUND_Y, kind: 'tree', scale: 1.12, variant: 1 },
  { x: 5720, y: GROUND_Y, kind: 'bush', scale: 1.0 },
  { x: 5890, y: GROUND_Y, kind: 'arch', scale: 1.1 },
];
