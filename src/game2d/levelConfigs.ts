import { LevelWorldConfig } from './levelTypes';
import {
  COINS,
  FINISH_FLAG,
  GROUND_Y,
  HAZARDS,
  LOGICAL_HEIGHT,
  MOVING_PLATFORMS,
  MYSTERY_BLOCKS,
  NPC_BARRIER_X,
  NPC_INTERACT_TRIGGER_X,
  NPC_POSITION,
  PIT_DEATH_Y,
  PLAYER_START,
  SCENIC_PROPS,
  STATIC_PLATFORMS,
  WORLD_WIDTH,
} from './levelData';
import {
  LEVEL2_COINS,
  LEVEL2_FINISH_FLAG,
  LEVEL2_HAZARDS,
  LEVEL2_MOVING_PLATFORMS,
  LEVEL2_MYSTERY_BLOCKS,
  LEVEL2_NPC_BARRIER_X,
  LEVEL2_NPC_INTERACT_TRIGGER_X,
  LEVEL2_NPC_POSITION,
  LEVEL2_PLAYER_START,
  LEVEL2_SCENIC_PROPS,
  LEVEL2_STATIC_PLATFORMS,
  LEVEL2_WORLD_WIDTH,
} from './level2Data';
import {
  LEVEL3_ARROW_TRAPS,
  LEVEL3_COINS,
  LEVEL3_FINISH_FLAG,
  LEVEL3_HAZARDS,
  LEVEL3_MOVING_PLATFORMS,
  LEVEL3_MYSTERY_BLOCKS,
  LEVEL3_NPC_BARRIER_X,
  LEVEL3_NPC_INTERACT_TRIGGER_X,
  LEVEL3_NPC_POSITION,
  LEVEL3_PIT_DEATH_Y,
  LEVEL3_PLAYER_START,
  LEVEL3_SCENIC_PROPS,
  LEVEL3_STATIC_PLATFORMS,
  LEVEL3_WORLD_WIDTH,
} from './level3Data';
import {
  LEVEL4_COINS,
  LEVEL4_FINISH_FLAG,
  LEVEL4_HAZARDS,
  LEVEL4_MOVING_PLATFORMS,
  LEVEL4_MYSTERY_BLOCKS,
  LEVEL4_NPC_BARRIER_X,
  LEVEL4_NPC_INTERACT_TRIGGER_X,
  LEVEL4_NPC_POSITION,
  LEVEL4_PIT_DEATH_Y,
  LEVEL4_PLAYER_START,
  LEVEL4_SCENIC_PROPS,
  LEVEL4_STATIC_PLATFORMS,
  LEVEL4_VOLCANOES,
  LEVEL4_WORLD_WIDTH,
} from './level4Data';
import {
  LEVEL5_COINS,
  LEVEL5_FINISH_FLAG,
  LEVEL5_HAZARDS,
  LEVEL5_MOVING_PLATFORMS,
  LEVEL5_MYSTERY_BLOCKS,
  LEVEL5_NPC_BARRIER_X,
  LEVEL5_NPC_INTERACT_TRIGGER_X,
  LEVEL5_NPC_POSITION,
  LEVEL5_PIT_DEATH_Y,
  LEVEL5_PLAYER_START,
  LEVEL5_SANDSTORM,
  LEVEL5_SCENIC_PROPS,
  LEVEL5_STATIC_PLATFORMS,
  LEVEL5_WORLD_WIDTH,
} from './level5Data';
import {
  LEVEL6_COINS,
  LEVEL6_FINISH_FLAG,
  LEVEL6_HAZARDS,
  LEVEL6_MOVING_PLATFORMS,
  LEVEL6_MYSTERY_BLOCKS,
  LEVEL6_NPC_BARRIER_X,
  LEVEL6_NPC_INTERACT_TRIGGER_X,
  LEVEL6_NPC_POSITION,
  LEVEL6_PIT_DEATH_Y,
  LEVEL6_PLAYER_START,
  LEVEL6_SCENIC_PROPS,
  LEVEL6_STATIC_PLATFORMS,
  LEVEL6_SWINGING_AXES,
  LEVEL6_WORLD_WIDTH,
} from './level6Data';
import {
  LEVEL7_BLIZZARD,
  LEVEL7_COINS,
  LEVEL7_FINISH_FLAG,
  LEVEL7_HAZARDS,
  LEVEL7_MOVING_PLATFORMS,
  LEVEL7_MYSTERY_BLOCKS,
  LEVEL7_NPC_BARRIER_X,
  LEVEL7_NPC_INTERACT_TRIGGER_X,
  LEVEL7_NPC_POSITION,
  LEVEL7_PIT_DEATH_Y,
  LEVEL7_PLAYER_START,
  LEVEL7_ROLLING_SNOWBALLS,
  LEVEL7_SCENIC_PROPS,
  LEVEL7_STATIC_PLATFORMS,
  LEVEL7_WORLD_WIDTH,
} from './level7Data';
import {
  LEVEL8_ACORN_RAIN_ZONES,
  LEVEL8_COINS,
  LEVEL8_FINISH_FLAG,
  LEVEL8_HAZARDS,
  LEVEL8_MOVING_PLATFORMS,
  LEVEL8_MYSTERY_BLOCKS,
  LEVEL8_NPC_BARRIER_X,
  LEVEL8_NPC_INTERACT_TRIGGER_X,
  LEVEL8_NPC_POSITION,
  LEVEL8_PIT_DEATH_Y,
  LEVEL8_PLAYER_START,
  LEVEL8_SCENIC_PROPS,
  LEVEL8_STATIC_PLATFORMS,
  LEVEL8_THORNY_ROOTS,
  LEVEL8_WORLD_WIDTH,
} from './level8Data';
import {
  LEVEL9_COINS,
  LEVEL9_FINISH_FLAG,
  LEVEL9_FOG_ANOMALY_ZONES,
  LEVEL9_HAZARDS,
  LEVEL9_MOVING_PLATFORMS,
  LEVEL9_MYSTERY_BLOCKS,
  LEVEL9_NPC_BARRIER_X,
  LEVEL9_NPC_INTERACT_TRIGGER_X,
  LEVEL9_NPC_POSITION,
  LEVEL9_PIT_DEATH_Y,
  LEVEL9_PLAYER_START,
  LEVEL9_SCENIC_PROPS,
  LEVEL9_STATIC_PLATFORMS,
  LEVEL9_WORLD_WIDTH,
} from './level9Data';
import {
  LEVEL10_COINS,
  LEVEL10_CRYSTAL_RAIN_ZONES,
  LEVEL10_DRAGON_ENERGY_HEADS,
  LEVEL10_FINISH_FLAG,
  LEVEL10_HAZARDS,
  LEVEL10_MOVING_PLATFORMS,
  LEVEL10_MYSTERY_BLOCKS,
  LEVEL10_NPC_BARRIER_X,
  LEVEL10_NPC_INTERACT_TRIGGER_X,
  LEVEL10_NPC_POSITION,
  LEVEL10_PIT_DEATH_Y,
  LEVEL10_PLAYER_START,
  LEVEL10_SCENIC_PROPS,
  LEVEL10_STATIC_PLATFORMS,
  LEVEL10_WORLD_WIDTH,
} from './level10Data';
import {
  insertLevelSegments,
  LEVEL_1_EXTENSIONS,
  LEVEL_2_EXTENSIONS,
  LEVEL_3_EXTENSIONS,
  LEVEL_4_EXTENSIONS,
  LEVEL_5_EXTENSIONS,
  LEVEL_6_EXTENSIONS,
  LEVEL_7_EXTENSIONS,
  LEVEL_8_EXTENSIONS,
  LEVEL_9_EXTENSIONS,
  LEVEL_10_EXTENSIONS,
} from './levelSegmentExtender';

export const LEVEL_1_CONFIG: LevelWorldConfig = insertLevelSegments(
  {
    levelNumber: 1,
    levelName: 'Lembah Akademi Nusantara',
    theme: 'academy_valley',
    npcName: 'Penjaga Astra',
    worldWidth: WORLD_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    groundY: GROUND_Y,
    pitDeathY: PIT_DEATH_Y,
    playerStart: PLAYER_START,
    staticPlatforms: STATIC_PLATFORMS,
    movingPlatforms: MOVING_PLATFORMS,
    hazards: HAZARDS,
    mysteryBlocks: MYSTERY_BLOCKS,
    coins: COINS,
    scenicProps: SCENIC_PROPS,
    npcPosition: NPC_POSITION,
    npcInteractTriggerX: NPC_INTERACT_TRIGGER_X,
    npcBarrierX: NPC_BARRIER_X,
    finishFlag: FINISH_FLAG,
    bonusXp: 120,
    bonusGold: 180,
  },
  LEVEL_1_EXTENSIONS
);

export const LEVEL_2_CONFIG: LevelWorldConfig = insertLevelSegments(
  {
    levelNumber: 2,
    levelName: 'Musim Panen Raya',
    theme: 'harvest_orchard',
    npcName: 'Penjaga Sawah',
    worldWidth: LEVEL2_WORLD_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    groundY: GROUND_Y,
    pitDeathY: PIT_DEATH_Y,
    playerStart: LEVEL2_PLAYER_START,
    staticPlatforms: LEVEL2_STATIC_PLATFORMS,
    movingPlatforms: LEVEL2_MOVING_PLATFORMS,
    hazards: LEVEL2_HAZARDS,
    mysteryBlocks: LEVEL2_MYSTERY_BLOCKS,
    coins: LEVEL2_COINS,
    scenicProps: LEVEL2_SCENIC_PROPS,
    npcPosition: LEVEL2_NPC_POSITION,
    npcInteractTriggerX: LEVEL2_NPC_INTERACT_TRIGGER_X,
    npcBarrierX: LEVEL2_NPC_BARRIER_X,
    finishFlag: LEVEL2_FINISH_FLAG,
    bonusXp: 150,
    bonusGold: 220,
  },
  LEVEL_2_EXTENSIONS
);

export const LEVEL_3_CONFIG: LevelWorldConfig = insertLevelSegments(
  {
    levelNumber: 3,
    levelName: 'Hujan Asam Beracun',
    theme: 'toxic_bridge',
    npcName: 'Dewa Kematian',
    worldWidth: LEVEL3_WORLD_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    groundY: GROUND_Y,
    pitDeathY: LEVEL3_PIT_DEATH_Y,
    playerStart: LEVEL3_PLAYER_START,
    staticPlatforms: LEVEL3_STATIC_PLATFORMS,
    movingPlatforms: LEVEL3_MOVING_PLATFORMS,
    hazards: LEVEL3_HAZARDS,
    arrowTraps: LEVEL3_ARROW_TRAPS,
    mysteryBlocks: LEVEL3_MYSTERY_BLOCKS,
    coins: LEVEL3_COINS,
    scenicProps: LEVEL3_SCENIC_PROPS,
    npcPosition: LEVEL3_NPC_POSITION,
    npcInteractTriggerX: LEVEL3_NPC_INTERACT_TRIGGER_X,
    npcBarrierX: LEVEL3_NPC_BARRIER_X,
    finishFlag: LEVEL3_FINISH_FLAG,
    bonusXp: 180,
    bonusGold: 260,
  },
  LEVEL_3_EXTENSIONS
);

export const LEVEL_4_CONFIG: LevelWorldConfig = insertLevelSegments(
  {
    levelNumber: 4,
    levelName: 'Hujan Meteor',
    theme: 'meteor_storm',
    npcName: 'Meteor Titan',
    worldWidth: LEVEL4_WORLD_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    groundY: GROUND_Y,
    pitDeathY: LEVEL4_PIT_DEATH_Y,
    playerStart: LEVEL4_PLAYER_START,
    staticPlatforms: LEVEL4_STATIC_PLATFORMS,
    movingPlatforms: LEVEL4_MOVING_PLATFORMS,
    hazards: LEVEL4_HAZARDS,
    volcanoes: LEVEL4_VOLCANOES,
    mysteryBlocks: LEVEL4_MYSTERY_BLOCKS,
    coins: LEVEL4_COINS,
    scenicProps: LEVEL4_SCENIC_PROPS,
    npcPosition: LEVEL4_NPC_POSITION,
    npcInteractTriggerX: LEVEL4_NPC_INTERACT_TRIGGER_X,
    npcBarrierX: LEVEL4_NPC_BARRIER_X,
    finishFlag: LEVEL4_FINISH_FLAG,
    bonusXp: 210,
    bonusGold: 300,
  },
  LEVEL_4_EXTENSIONS
);

export const LEVEL_5_CONFIG: LevelWorldConfig = insertLevelSegments(
  {
    levelNumber: 5,
    levelName: 'Misteri Gurun Mesir',
    theme: 'egypt_desert',
    npcName: 'Firaun Ramses',
    worldWidth: LEVEL5_WORLD_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    groundY: GROUND_Y,
    pitDeathY: LEVEL5_PIT_DEATH_Y,
    playerStart: LEVEL5_PLAYER_START,
    staticPlatforms: LEVEL5_STATIC_PLATFORMS,
    movingPlatforms: LEVEL5_MOVING_PLATFORMS,
    hazards: LEVEL5_HAZARDS,
    sandstorm: LEVEL5_SANDSTORM,
    mysteryBlocks: LEVEL5_MYSTERY_BLOCKS,
    coins: LEVEL5_COINS,
    scenicProps: LEVEL5_SCENIC_PROPS,
    npcPosition: LEVEL5_NPC_POSITION,
    npcInteractTriggerX: LEVEL5_NPC_INTERACT_TRIGGER_X,
    npcBarrierX: LEVEL5_NPC_BARRIER_X,
    finishFlag: LEVEL5_FINISH_FLAG,
    bonusXp: 240,
    bonusGold: 340,
  },
  LEVEL_5_EXTENSIONS
);

export const LEVEL_6_CONFIG: LevelWorldConfig = insertLevelSegments(
  {
    levelNumber: 6,
    levelName: 'Blue Moon — Kutukan Bulan Merah',
    theme: 'blue_moon',
    npcName: 'Raja Vampir',
    worldWidth: LEVEL6_WORLD_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    groundY: GROUND_Y,
    pitDeathY: LEVEL6_PIT_DEATH_Y,
    playerStart: LEVEL6_PLAYER_START,
    staticPlatforms: LEVEL6_STATIC_PLATFORMS,
    movingPlatforms: LEVEL6_MOVING_PLATFORMS,
    hazards: LEVEL6_HAZARDS,
    swingingAxes: LEVEL6_SWINGING_AXES,
    mysteryBlocks: LEVEL6_MYSTERY_BLOCKS,
    coins: LEVEL6_COINS,
    scenicProps: LEVEL6_SCENIC_PROPS,
    npcPosition: LEVEL6_NPC_POSITION,
    npcInteractTriggerX: LEVEL6_NPC_INTERACT_TRIGGER_X,
    npcBarrierX: LEVEL6_NPC_BARRIER_X,
    finishFlag: LEVEL6_FINISH_FLAG,
    bonusXp: 280,
    bonusGold: 380,
  },
  LEVEL_6_EXTENSIONS
);

export const LEVEL_7_CONFIG: LevelWorldConfig = insertLevelSegments(
  {
    levelNumber: 7,
    levelName: 'Musim Dingin',
    theme: 'winter_snow',
    npcName: 'Boneka Salju',
    worldWidth: LEVEL7_WORLD_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    groundY: GROUND_Y,
    pitDeathY: LEVEL7_PIT_DEATH_Y,
    playerStart: LEVEL7_PLAYER_START,
    staticPlatforms: LEVEL7_STATIC_PLATFORMS,
    movingPlatforms: LEVEL7_MOVING_PLATFORMS,
    hazards: LEVEL7_HAZARDS,
    rollingSnowballs: LEVEL7_ROLLING_SNOWBALLS,
    blizzard: LEVEL7_BLIZZARD,
    mysteryBlocks: LEVEL7_MYSTERY_BLOCKS,
    coins: LEVEL7_COINS,
    scenicProps: LEVEL7_SCENIC_PROPS,
    npcPosition: LEVEL7_NPC_POSITION,
    npcInteractTriggerX: LEVEL7_NPC_INTERACT_TRIGGER_X,
    npcBarrierX: LEVEL7_NPC_BARRIER_X,
    finishFlag: LEVEL7_FINISH_FLAG,
    bonusXp: 320,
    bonusGold: 420,
  },
  LEVEL_7_EXTENSIONS
);

export const LEVEL_8_CONFIG: LevelWorldConfig = insertLevelSegments(
  {
    levelNumber: 8,
    levelName: 'Musim Gugur — Hutan Senja',
    theme: 'autumn_forest',
    npcName: 'Raja Orang-orangan Sawah',
    worldWidth: LEVEL8_WORLD_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    groundY: GROUND_Y,
    pitDeathY: LEVEL8_PIT_DEATH_Y,
    playerStart: LEVEL8_PLAYER_START,
    staticPlatforms: LEVEL8_STATIC_PLATFORMS,
    movingPlatforms: LEVEL8_MOVING_PLATFORMS,
    hazards: LEVEL8_HAZARDS,
    thornyRoots: LEVEL8_THORNY_ROOTS,
    acornRainZones: LEVEL8_ACORN_RAIN_ZONES,
    mysteryBlocks: LEVEL8_MYSTERY_BLOCKS,
    coins: LEVEL8_COINS,
    scenicProps: LEVEL8_SCENIC_PROPS,
    npcPosition: LEVEL8_NPC_POSITION,
    npcInteractTriggerX: LEVEL8_NPC_INTERACT_TRIGGER_X,
    npcBarrierX: LEVEL8_NPC_BARRIER_X,
    finishFlag: LEVEL8_FINISH_FLAG,
    bonusXp: 340,
    bonusGold: 460,
  },
  LEVEL_8_EXTENSIONS
);

export const LEVEL_9_CONFIG: LevelWorldConfig = insertLevelSegments(
  {
    levelNumber: 9,
    levelName: 'Hutan Aurora',
    theme: 'fog_mystery',
    npcName: 'Penjaga Hutan Aurora',
    worldWidth: LEVEL9_WORLD_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    groundY: GROUND_Y,
    pitDeathY: LEVEL9_PIT_DEATH_Y,
    playerStart: LEVEL9_PLAYER_START,
    staticPlatforms: LEVEL9_STATIC_PLATFORMS,
    movingPlatforms: LEVEL9_MOVING_PLATFORMS,
    hazards: LEVEL9_HAZARDS,
    fogAnomalyZones: LEVEL9_FOG_ANOMALY_ZONES,
    mysteryBlocks: LEVEL9_MYSTERY_BLOCKS,
    coins: LEVEL9_COINS,
    scenicProps: LEVEL9_SCENIC_PROPS,
    npcPosition: LEVEL9_NPC_POSITION,
    npcInteractTriggerX: LEVEL9_NPC_INTERACT_TRIGGER_X,
    npcBarrierX: LEVEL9_NPC_BARRIER_X,
    finishFlag: LEVEL9_FINISH_FLAG,
    bonusXp: 380,
    bonusGold: 520,
  },
  LEVEL_9_EXTENSIONS
);

export const LEVEL_10_CONFIG: LevelWorldConfig = insertLevelSegments(
  {
    levelNumber: 10,
    levelName: 'Dragon Realm',
    theme: 'dragon_realm',
    npcName: 'Dragon Knight',
    worldWidth: LEVEL10_WORLD_WIDTH,
    logicalHeight: LOGICAL_HEIGHT,
    groundY: GROUND_Y,
    pitDeathY: LEVEL10_PIT_DEATH_Y,
    playerStart: LEVEL10_PLAYER_START,
    staticPlatforms: LEVEL10_STATIC_PLATFORMS,
    movingPlatforms: LEVEL10_MOVING_PLATFORMS,
    hazards: LEVEL10_HAZARDS,
    crystalRainZones: LEVEL10_CRYSTAL_RAIN_ZONES,
    dragonEnergyHeads: LEVEL10_DRAGON_ENERGY_HEADS,
    mysteryBlocks: LEVEL10_MYSTERY_BLOCKS,
    coins: LEVEL10_COINS,
    scenicProps: LEVEL10_SCENIC_PROPS,
    npcPosition: LEVEL10_NPC_POSITION,
    npcInteractTriggerX: LEVEL10_NPC_INTERACT_TRIGGER_X,
    npcBarrierX: LEVEL10_NPC_BARRIER_X,
    finishFlag: LEVEL10_FINISH_FLAG,
    bonusXp: 500,
    bonusGold: 650,
  },
  LEVEL_10_EXTENSIONS
);

export function getLevelWorldConfig(levelNumber: number): LevelWorldConfig {
  if (levelNumber === 2) {
    return LEVEL_2_CONFIG;
  }
  if (levelNumber === 3) {
    return LEVEL_3_CONFIG;
  }
  if (levelNumber === 4) {
    return LEVEL_4_CONFIG;
  }
  if (levelNumber === 5) {
    return LEVEL_5_CONFIG;
  }
  if (levelNumber === 6) {
    return LEVEL_6_CONFIG;
  }
  if (levelNumber === 7) {
    return LEVEL_7_CONFIG;
  }
  if (levelNumber === 8) {
    return LEVEL_8_CONFIG;
  }
  if (levelNumber === 9) {
    return LEVEL_9_CONFIG;
  }
  if (levelNumber === 10) {
    return LEVEL_10_CONFIG;
  }
  return LEVEL_1_CONFIG;
}
