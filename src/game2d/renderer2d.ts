import {
  FINISH_FLAG,
  GROUND_Y,
  LOGICAL_HEIGHT,
  NPC_POSITION,
  SCENIC_PROPS,
  WORLD_WIDTH,
} from './levelData';
import { ScenicPropDef, StaticPlatformDef } from './levelTypes';
import { PlayableCharacterId } from '../types/game';
import { MysteryBuffType } from './buffs';
import {
  drawAcademyRuinsArch,
  drawBotanicalBush,
  drawBotanicalOakTree,
  drawCraftedSignpost,
  drawFacetedBoulder,
  drawIllustratedGuardianNpc,
  drawIllustratedHero,
  HeroBuffTrailFrame,
  drawPixelCloud,
  drawPixelFinishFlagpole,
  drawPixelMountainRange,
  drawTrapPipeHazard,
  drawWildflowerBed,
  getEarthTexturePattern,
  getStoneMasonryPattern,
  getTimberPattern,
  pxRect,
} from './assets2d';
import {
  drawDecorativeCart,
  drawDecorativeHaystack,
  drawFarmWindmill,
  drawFlowingRiverChannel,
  drawFragileWoodPlatform,
  drawFruitBasket,
  drawFruitTree,
  drawHarvestBarn,
  drawHarvestCartPlatform,
  drawHarvestWarehouse,
  drawHaystackPlatform,
  drawOrchardFence,
  drawPixelGreenHillsRange,
  drawScarecrowNpc,
  drawWildBoarEnemy,
  FragilePlatformRenderState,
  WildBoarRenderState,
} from './assets2dLevel2';
import {
  CollapsingBridgeRenderState,
  drawAcidOcean,
  drawAcidRainOverlay,
  drawAcidSpikeHazard,
  drawAcidSpitProjectile,
  drawArrowTrapLauncher,
  drawBridgeLanternProp,
  drawCollapsingBridgeSegment,
  drawHangingSpikeHazard,
  drawReaperNpc,
  drawToxicArrowProjectile,
  drawToxicBridgeDeck,
  drawToxicForestParallax,
  drawToxicForestSky,
  drawToxicRaftPlatform,
  drawToxicSalamanderEnemy,
  drawToxicTreeProp,
  drawToxicVineArchProp,
  SalamanderRenderState,
} from './assets2dLevel3';
import {
  AlienBatRenderState,
  drawAlienBatEnemy,
  drawBasaltSteppingStone,
  drawBoilingLavaPool,
  drawCharredPillarProp,
  drawEruptingVolcanoObstacle,
  drawLavaCrystalProp,
  drawLavaGeyserHazard,
  drawMeteorCraterProp,
  drawMeteorParallaxLandscape,
  drawMeteorScorpionEnemy,
  drawMeteorStormSky,
  drawMeteorTitanNpc,
  drawObsidianSpireProp,
  drawVolcanicMeteorGround,
  drawVolcanoRockProjectile,
  MeteorScorpionRenderState,
} from './assets2dLevel4';
import {
  DesertSnakeRenderState,
  drawDesertBridgeDeck,
  drawDesertCactusProp,
  drawDesertPalmTreeProp,
  drawDesertRockProp,
  drawDesertSandGround,
  drawDesertSnakeEnemy,
  drawEgyptDesertSky,
  drawEgyptianTempleProp,
  drawEgyptParallaxLandscape,
  drawMummyEnemy,
  drawOasisBankProp,
  drawOasisWaterPool,
  drawObeliskProp,
  drawPharaohNpc,
  drawPyramidLandmarkProp,
  drawSandstonePlatform,
  drawSandstormScreenOverlay,
  drawSandstormWorldEffect,
  drawSandstormZoneHints,
  drawSphinxLandmarkProp,
  drawStormShelterBannerProp,
  drawTombStonePlatform,
  drawVultureEnemy,
  MummyRenderState,
  SandstormPhase,
  VultureRenderState,
} from './assets2dLevel5';
import {
  CursedSkullRenderState,
  drawBlueMoonBackdrop,
  drawBlueMoonCrimsonGlowOverlay,
  drawBlueMoonSky,
  drawCursedSkullEnemy,
  drawGhostBrideEnemy,
  drawGothicBridgeDeck,
  drawGothicGround,
  drawGothicStonePlatform,
  drawHauntedDeadTreeProp,
  drawIronFenceProp,
  drawMistChasmPool,
  drawRajaVampirNpc,
  drawSwingingAxeObstacle,
  drawVampireCastleProp,
  drawVampireHouseProp,
  GhostBrideRenderState,
} from './assets2dLevel6';
import {
  BlizzardPhase,
  CrackedIceRenderState,
  drawBlizzardScreenOverlay,
  drawBlizzardWorldEffect,
  drawColdWaterPool,
  drawCrackedIcePlatform,
  drawRollingSnowball,
  drawSnowBridgeDeck,
  drawSnowCastleProp,
  drawSnowFoxEnemy,
  drawSnowGround,
  drawSnowLanternProp,
  drawSnowmanNpc,
  drawSnowPineProp,
  drawSnowStonePlatform,
  drawSnowyOwlEnemy,
  drawWinterBackdrop,
  drawWinterHouseProp,
  drawWinterNightSky,
  drawWinterShelterProp,
  SnowFoxRenderState,
  SnowyOwlRenderState,
} from './assets2dLevel7';
import {
  AcornRainZoneRenderState,
  drawAcornProjectile,
  drawAcornRainZoneHint,
  drawAutumnBackdrop,
  drawAutumnBridgeDeck,
  drawAutumnFallingLeaves,
  drawAutumnFenceProp,
  drawAutumnGround,
  drawAutumnHaystackProp,
  drawAutumnLanternProp,
  drawAutumnMistCreekPool,
  drawAutumnPumpkinPatchProp,
  drawAutumnRusticHouseProp,
  drawAutumnSignProp,
  drawAutumnSky,
  drawAutumnStonePlatform,
  drawFallingAcornObstacle,
  drawRubahMerahEnemy,
  drawScarecrowKingNpc,
  drawThornyRootsObstacle,
  drawTupaiEnemy,
  FallingAcornRenderState,
  RubahMerahRenderState,
  ThornyRootRenderState,
  TupaiRenderState,
} from './assets2dLevel8';
import {
  drawAuroraPineProp,
  drawAuroraTreeProp,
  drawFogAnomalyZoneEffect,
  drawFogBridgeDeck,
  drawFogCrystalProp,
  drawFogFenceProp,
  drawFogGround,
  drawFogKeeperNpc,
  drawFogLanternProp,
  drawFogMistPool,
  drawFogMysteryBackdrop,
  drawFogMysterySky,
  drawFogMysteriousOverlay,
  drawFogSignProp,
  drawFogStonePlatform,
  drawFogWatchtowerProp,
  drawFogWoodenHouseProp,
  drawGhostCrowEnemy,
  drawGhostFlameProp,
  drawGhostWolfEnemy,
  drawSpectralEnergyProjectile,
  drawToxicThornPlantObstacle,
  drawWhiteGhostObstacle,
  FogAnomalyZoneRenderState,
  GhostCrowRenderState,
  GhostWolfRenderState,
  WhiteGhostRenderState,
} from './assets2dLevel9';
import {
  CrystalRainZoneRenderState,
  DragonHeadPhase,
  drawCrystalRainZoneHint,
  drawDragonBannerProp,
  drawDragonBridgeDeck,
  drawDragonCrystalProp,
  drawDragonEnergyOrbProjectile,
  drawDragonGateProp,
  drawDragonGroundPlatform,
  drawDragonHallProp,
  drawDragonHouseProp,
  drawDragonKnightNpc,
  drawDragonLanternProp,
  drawDragonMistAbyssPool,
  drawDragonRealmBackdrop,
  drawDragonRealmOverlay,
  drawDragonRealmSky,
  drawDragonSignProp,
  drawDragonStatueProp,
  drawDragonStonePlatform,
  drawDragonTowerProp,
  drawFallingCrystalObstacle,
  drawFireDragonEnemy,
  drawGiantDragonHeadSpawner,
  drawGoldenPhoenixEnemy,
  drawPhoenixWindProjectile,
  FallingCrystalRenderState,
  FireDragonRenderState,
  GiantDragonHeadRenderState,
  GoldenPhoenixRenderState,
} from './assets2dLevel10';

export type PlayerAnimState =
  | 'idle'
  | 'walk'
  | 'run'
  | 'jump'
  | 'fall'
  | 'land'
  | 'interact'
  | 'victory'
  | 'hurt'
  | 'collect'
  | 'pipe_fall';

export type NpcReactionState = 'idle' | 'greet' | 'talk' | 'pass' | 'fail';

export interface RenderParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export interface FloatingLabel {
  x: number;
  y: number;
  vy: number;
  life: number;
  maxLife: number;
  text: string;
  color: string;
}

export interface RenderWorldState {
  time: number;
  cameraX: number;
  viewWidth: number;
  theme?:
    | 'academy_valley'
    | 'harvest_orchard'
    | 'toxic_bridge'
    | 'meteor_storm'
    | 'egypt_desert'
    | 'blue_moon'
    | 'winter_snow'
    | 'autumn_forest'
    | 'fog_mystery'
    | 'dragon_realm';
  scenicProps?: ScenicPropDef[];
  npcPosition?: { x: number; y: number };
  finishFlag?: { x: number; y: number; poleHeight: number };
  staticPlatforms: StaticPlatformDef[];
  fragileStates?: Record<string, FragilePlatformRenderState>;
  collapsingStates?: Record<string, CollapsingBridgeRenderState>;
  crackedIceStates?: Record<string, CrackedIceRenderState>;
  movingPlatforms: {
    id: string;
    x: number;
    y: number;
    w: number;
    h: number;
    kind?: 'sky' | 'harvest_cart' | 'toxic_raft';
  }[];
  hazards: {
    id: string;
    kind:
      | 'spike'
      | 'patrol_bot'
      | 'wild_boar'
      | 'toxic_salamander'
      | 'acid_spike'
      | 'hanging_spike'
      | 'meteor_scorpion'
      | 'alien_bat'
      | 'lava_geyser'
      | 'desert_snake'
      | 'vulture'
      | 'mummy'
      | 'ghost_bride'
      | 'cursed_skull'
      | 'snow_fox'
      | 'snowy_owl'
      | 'tupai'
      | 'rubah_merah'
      | 'ghost_crow'
      | 'ghost_wolf'
      | 'white_ghost'
      | 'toxic_thorn_plant'
      | 'golden_phoenix'
      | 'fire_dragon';
    x: number;
    y: number;
    w: number;
    h: number;
    dir: number;
    boarMode?: 'idle' | 'patrol' | 'windup' | 'charge';
    salamanderMode?: SalamanderRenderState['mode'];
    scorpionMode?: MeteorScorpionRenderState['mode'];
    batMode?: AlienBatRenderState['mode'];
    snakeMode?: DesertSnakeRenderState['mode'];
    emergeProgress?: number;
    vultureMode?: VultureRenderState['mode'];
    mummyMode?: MummyRenderState['mode'];
    ghostMode?: GhostBrideRenderState['mode'];
    skullMode?: CursedSkullRenderState['mode'];
    foxMode?: SnowFoxRenderState['mode'];
    owlMode?: SnowyOwlRenderState['mode'];
    tupaiMode?: TupaiRenderState['mode'];
    rubahMode?: RubahMerahRenderState['mode'];
    crowMode?: GhostCrowRenderState['mode'];
    wolfMode?: GhostWolfRenderState['mode'];
    whiteGhostMode?: WhiteGhostRenderState['mode'];
    whiteGhostChargeRatio?: number;
    phoenixMode?: GoldenPhoenixRenderState['mode'];
    dragonMode?: FireDragonRenderState['mode'];
    dragonBreathProgress?: number;
    emergedRatio?: number;
    warningActive?: boolean;
    anchorTopY?: number;
  }[];
  swingingAxes?: {
    id: string;
    pivotX: number;
    pivotY: number;
    chainLength: number;
    angleRad: number;
    axeHeadW: number;
    axeHeadH: number;
  }[];
  volcanoes?: {
    id: string;
    x: number;
    y: number;
    w: number;
    h: number;
    state: 'calm' | 'warning' | 'erupting';
    warningProgress: number;
  }[];
  sandstorm?: {
    phase: SandstormPhase;
    wallX: number;
    wallWidth: number;
    safeCeilingY: number;
    zoneMinX: number;
    zoneMaxX: number;
    shelterMinX: number;
    shelterMaxX: number;
    intensity: number;
  };
  rollingSnowballs?: {
    x: number;
    y: number;
    radius: number;
    rotationRad: number;
    dir: -1 | 1;
  }[];
  blizzard?: {
    phase: BlizzardPhase;
    zoneMinX: number;
    zoneMaxX: number;
    inZone: boolean;
    inShelter: boolean;
    shelters: { id: string; x: number; y: number; w: number; h: number }[];
  };
  thornyRoots?: ThornyRootRenderState[];
  acornRainZones?: AcornRainZoneRenderState[];
  fallingAcorns?: FallingAcornRenderState[];
  fogAnomalyZones?: FogAnomalyZoneRenderState[];
  crystalRainZones?: CrystalRainZoneRenderState[];
  fallingCrystals?: FallingCrystalRenderState[];
  dragonEnergyHeads?: GiantDragonHeadRenderState[];
  arrowTraps?: {
    x: number;
    y: number;
    dir: 1 | -1;
    warningProgress: number;
  }[];
  projectiles?: {
    kind:
      | 'arrow'
      | 'acid_spit'
      | 'volcano_rock'
      | 'acorn'
      | 'phoenix_wind'
      | 'dragon_orb'
      | 'spectral_energy';
    x: number;
    y: number;
    dir: 1 | -1;
    angleRad?: number;
  }[];
  coins: { id: string; x: number; y: number; collected: boolean; magnetPulled?: boolean }[];
  mysteryBlocks: {
    id: string;
    order: number;
    x: number;
    y: number;
    size: number;
    bounceY: number;
    used: boolean;
  }[];
  nearNpc: boolean;
  npcReaction: NpcReactionState;
  npcFacing: -1 | 1;
  npcExclaimProgress: number;
  examPassed: boolean;
  flagSlideProgress: number;
  player: {
    x: number;
    y: number;
    w: number;
    h: number;
    facing: 1 | -1;
    vx?: number;
    vy?: number;
    anim: PlayerAnimState;
    animPhase: number;
    invulnTimer: number;
    hurtTimer: number;
    collectFlashTimer: number;
    pipeTrapClipY?: number;
    characterId?: PlayableCharacterId;
    skinId?: string;
    activeBuff?: MysteryBuffType | null;
    buffTimer?: number;
    ghostExpireShowSkeleton?: boolean;
    invulnImpactTimer?: number;
    speedTrail?: HeroBuffTrailFrame[];
  };
  particles: RenderParticle[];
  floatingLabels: FloatingLabel[];
}

function drawStaticBackdropProps(
  ctx: CanvasRenderingContext2D,
  theme: NonNullable<RenderWorldState['theme']>,
  viewWidth: number,
  time: number
) {
  const by = GROUND_Y - 4;
  ctx.save();
  ctx.globalAlpha = 0.88;

  if (
    theme === 'winter_snow' ||
    theme === 'autumn_forest' ||
    theme === 'fog_mystery' ||
    theme === 'dragon_realm'
  ) {
    // Distant screen-fixed backdrop hills, palaces & forest silhouettes are handled by theme-specific backdrop renderers
    ctx.restore();
    return;
  } else if (theme === 'blue_moon') {
    // Distant Gothic vampire houses, haunted leafless trees & wrought-iron fences anchored in static backdrop (NO cacti or palm trees)
    ctx.globalAlpha = 0.72;
    const farY = GROUND_Y - 22;
    drawHauntedDeadTreeProp(ctx, Math.round(viewWidth * 0.1), farY, 0.68, 0);
    drawVampireHouseProp(ctx, Math.round(viewWidth * 0.25), farY, 0.58, 0, time);
    drawHauntedDeadTreeProp(ctx, Math.round(viewWidth * 0.44), farY, 0.64, 1);
    drawIronFenceProp(ctx, Math.round(viewWidth * 0.58), farY, 0.68);
    drawVampireHouseProp(ctx, Math.round(viewWidth * 0.76), farY, 0.62, 1, time);
    drawHauntedDeadTreeProp(ctx, Math.round(viewWidth * 0.92), farY, 0.7, 0);
  } else if (theme === 'egypt_desert') {
    // Revised Level 5 Static Background: Pyramids, Temples, Obelisks & Sphinx strictly far back behind gameplay;
    // Cacti & Palm Trees are restored to world-space foreground activeProps!
    ctx.globalAlpha = 0.74;
    const farHorizonY = GROUND_Y - 38;
    drawPyramidLandmarkProp(ctx, Math.round(viewWidth * 0.15), farHorizonY, 0.62);
    drawObeliskProp(ctx, Math.round(viewWidth * 0.34), farHorizonY + 4, 0.58);
    drawSphinxLandmarkProp(ctx, Math.round(viewWidth * 0.6), farHorizonY - 2, 0.48);
    drawEgyptianTempleProp(ctx, Math.round(viewWidth * 0.84), farHorizonY + 2, 0.56);
  } else if (theme === 'meteor_storm') {
    // Fixed volcanic monuments & meteorite craters on horizon
    drawMeteorCraterProp(ctx, Math.round(viewWidth * 0.11), by, 0.88, time);
    drawObsidianSpireProp(ctx, Math.round(viewWidth * 0.24), by, 0.92, 0);
    drawLavaCrystalProp(ctx, Math.round(viewWidth * 0.38), by, 0.86, time);
    drawCharredPillarProp(ctx, Math.round(viewWidth * 0.56), by, 0.92);
    drawObsidianSpireProp(ctx, Math.round(viewWidth * 0.74), by, 0.95, 1);
    drawLavaCrystalProp(ctx, Math.round(viewWidth * 0.87), by, 0.9, time);
    drawMeteorCraterProp(ctx, Math.round(viewWidth * 0.95), by, 0.85, time);
  } else if (theme === 'toxic_bridge') {
    // Fixed polluted forest trees & toxic vine arches on background horizon
    drawToxicTreeProp(ctx, Math.round(viewWidth * 0.1), by, 0.92, 0, time);
    drawToxicVineArchProp(ctx, Math.round(viewWidth * 0.28), by, 0.9, time);
    drawToxicTreeProp(ctx, Math.round(viewWidth * 0.48), by, 0.86, 1, time);
    drawToxicVineArchProp(ctx, Math.round(viewWidth * 0.72), by, 0.92, time);
    drawToxicTreeProp(ctx, Math.round(viewWidth * 0.9), by, 0.94, 0, time);
  } else if (theme === 'harvest_orchard') {
    // Fixed farm buildings, silos, windmill & tropical orchard backdrop
    drawHarvestBarn(ctx, Math.round(viewWidth * 0.12), by, 0.86);
    drawOrchardFence(ctx, Math.round(viewWidth * 0.21), by, 0.9);
    drawFruitTree(ctx, Math.round(viewWidth * 0.29), by, 'mango', 0.88, time);
    drawDecorativeCart(ctx, Math.round(viewWidth * 0.38), by, 0.85);
    drawFarmWindmill(ctx, Math.round(viewWidth * 0.52), by, 0.9, time);
    drawFruitBasket(ctx, Math.round(viewWidth * 0.61), by, 0);
    drawFruitTree(ctx, Math.round(viewWidth * 0.69), by, 'banana', 0.88, time);
    drawHarvestWarehouse(ctx, Math.round(viewWidth * 0.83), by, 0.86);
    drawDecorativeHaystack(ctx, Math.round(viewWidth * 0.92), by, 0.88);
    drawFruitTree(ctx, Math.round(viewWidth * 0.96), by, 'orange', 0.84, time);
  } else {
    // Level 1 (academy_valley): Fixed academy arches, botanical oaks, bushes, boulders & wildflowers
    drawBotanicalOakTree(ctx, Math.round(viewWidth * 0.09), by, 0.9, 0, time);
    drawBotanicalBush(ctx, Math.round(viewWidth * 0.18), by, 0.88);
    drawWildflowerBed(ctx, Math.round(viewWidth * 0.25), by, 0.92, 0, time);
    drawAcademyRuinsArch(ctx, Math.round(viewWidth * 0.36), by, 0.88);
    drawFacetedBoulder(ctx, Math.round(viewWidth * 0.52), by, 0.84, 0);
    drawBotanicalOakTree(ctx, Math.round(viewWidth * 0.65), by, 0.86, 1, time);
    drawWildflowerBed(ctx, Math.round(viewWidth * 0.74), by, 0.9, 1, time);
    drawAcademyRuinsArch(ctx, Math.round(viewWidth * 0.85), by, 0.92);
    drawBotanicalOakTree(ctx, Math.round(viewWidth * 0.95), by, 0.88, 0, time);
  }

  ctx.restore();
}

export function renderPlatformerWorld(
  ctx: CanvasRenderingContext2D,
  state: RenderWorldState
) {
  const { cameraX, viewWidth, time } = state;
  ctx.imageSmoothingEnabled = false;

  const isHarvest = state.theme === 'harvest_orchard';
  const isToxicBridge = state.theme === 'toxic_bridge';
  const isMeteorStorm = state.theme === 'meteor_storm';
  const isEgyptDesert = state.theme === 'egypt_desert';
  const isBlueMoon = state.theme === 'blue_moon';
  const isWinterSnow = state.theme === 'winter_snow';
  const isAutumnForest = state.theme === 'autumn_forest';
  const isFogMystery = state.theme === 'fog_mystery';
  const isDragonRealm = state.theme === 'dragon_realm';
  const activeProps = state.scenicProps ?? SCENIC_PROPS;
  const activeNpcPos = state.npcPosition ?? NPC_POSITION;
  const activeFlag = state.finishFlag ?? FINISH_FLAG;

  if (isDragonRealm) {
    // 1..4 (Level 10): Purple/Dark-Blue Night Sky, Large Moon, Fantasy Aurora, Floating Islands, Waterfalls & Grand Chinese Palace
    drawDragonRealmSky(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
    drawDragonRealmBackdrop(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
  } else if (isFogMystery) {
    // 1..4 (Level 9): Night Sky, Black Eclipse, Waving Aurora Borealis, Distant Dark Mountains & Pine Forest
    drawFogMysterySky(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
    drawFogMysteryBackdrop(ctx, cameraX, viewWidth, GROUND_Y, time);
  } else if (isAutumnForest) {
    // 1..4 (Level 8): Screen-fixed Autumn Forest Sky, Distant Mountains, Colored Autumn Trees & Falling Leaves
    drawAutumnSky(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
    drawAutumnBackdrop(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
  } else if (isWinterSnow) {
    // 1..4 (Level 7): Dark-Blue Winter Night Sky, Large Moon, Screen-Fixed Mt. Fuji, Cold Mist & Falling Snow
    drawWinterNightSky(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
    drawWinterBackdrop(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
  } else if (isBlueMoon) {
    // 1..4 (Level 6): Gothic Night Sky, Blood Moon with atmospheric dripping blood, drifting dark clouds & castle silhouettes
    drawBlueMoonSky(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
    drawBlueMoonBackdrop(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
  } else if (isEgyptDesert) {
    // 1..4 (Level 5): Bright Egyptian Desert Sky + Static Distant Pyramids, Sphinx, Temples & Golden Dunes
    drawEgyptDesertSky(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
    drawEgyptParallaxLandscape(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
  } else if (isMeteorStorm) {
    // 1..4 (Level 4): Endless Meteor Shower Sky + Parallax Volcanic Ridges
    drawMeteorStormSky(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
    drawMeteorParallaxLandscape(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
  } else if (isToxicBridge) {
    // 1..4 (Level 3): Toxic Overcast Storm Sky, Dark Forest Canopy Parallax, Fog & Acid Rocks
    drawToxicForestSky(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
    drawToxicForestParallax(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
  } else {
    // 1. Preserved Blue Sky Gradient + Warm Sunbeams & Glowing Pixel Sun
    const skyGrad = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
    skyGrad.addColorStop(0, '#075985');
    skyGrad.addColorStop(0.32, '#0EA5E9');
    skyGrad.addColorStop(0.7, '#7DD3FC');
    skyGrad.addColorStop(1, '#E0F2FE');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, viewWidth, LOGICAL_HEIGHT);

    const sunX = Math.round(Math.max(150, viewWidth * 0.82));
    const sunY = 72;

    ctx.save();
    for (let r = 0; r < 3; r += 1) {
      ctx.fillStyle = 'rgba(254, 249, 195, 0.07)';
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(sunX - 180 - r * 110, LOGICAL_HEIGHT);
      ctx.lineTo(sunX - 90 - r * 110, LOGICAL_HEIGHT);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    const sunGlow = ctx.createRadialGradient(sunX, sunY, 16, sunX, sunY, 150);
    sunGlow.addColorStop(0, 'rgba(254, 252, 232, 0.95)');
    sunGlow.addColorStop(0.35, 'rgba(253, 224, 71, 0.42)');
    sunGlow.addColorStop(0.75, 'rgba(253, 224, 71, 0.08)');
    sunGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 150, 0, Math.PI * 2);
    ctx.fill();

    // Crisp blocky glowing pixel sun core
    pxRect(ctx, sunX - 28, sunY - 22, 56, 44, '#FDE047');
    pxRect(ctx, sunX - 22, sunY - 28, 44, 56, '#FDE047');
    pxRect(ctx, sunX - 20, sunY - 20, 40, 40, '#FEF08A');
    pxRect(ctx, sunX - 14, sunY - 14, 28, 28, '#FEFCE8');

    // 2. Continuous 3-Layer Drifting Pixel Clouds (animated via time only)
    for (let i = 0; i < 8; i += 1) {
      const span = viewWidth + 460;
      const rawX = i * 290 - time * 8;
      const cx = ((rawX % span) + span) % span - 180;
      const cy = 54 + (i % 3) * 26;
      drawPixelCloud(ctx, cx, cy, 0.78 + (i % 2) * 0.12, 0.78);
    }
    for (let i = 0; i < 7; i += 1) {
      const span = viewWidth + 540;
      const rawX = i * 355 - time * 15;
      const cx = ((rawX % span) + span) % span - 220;
      const cy = 96 + ((i * 37) % 66);
      drawPixelCloud(ctx, cx, cy, 1.02 + (i % 3) * 0.16, 0.94);
    }
    for (let i = 0; i < 5; i += 1) {
      const span = viewWidth + 600;
      const rawX = i * 445 - time * 22;
      const cx = ((rawX % span) + span) % span - 240;
      const cy = 152 + (i % 2) * 30;
      drawPixelCloud(ctx, cx, cy, 0.9 + (i % 2) * 0.16, 0.88);
    }

    if (isHarvest) {
      // 3 & 4 (Level 2): Screen-fixed Layered Green Hills & Tropical Orchard Horizons
      drawPixelGreenHillsRange(ctx, 0, viewWidth, time);
    } else {
      // 3. Screen-fixed Stepped Voxel Pixel-Art Mountain Range (Level 1)
      drawPixelMountainRange(ctx, 0, viewWidth, time);

      // 4. Screen-fixed Stepped Voxel Verdant Foothills + Pine Silhouettes & Citadels
      const hillStep = 28;
      for (let px = -hillStep; px <= viewWidth + hillStep; px += hillStep) {
        const rawY = 368 - Math.sin(px * 0.0052) * 30 - Math.cos(px * 0.0028) * 18;
        const hy = Math.round(rawY / 6) * 6;
        pxRect(ctx, px, hy, hillStep + 1, LOGICAL_HEIGHT - hy, '#059669');
        pxRect(ctx, px, hy, hillStep + 1, 8, '#34D399');
      }

      for (let i = 0; i < 10; i += 1) {
        const mx = Math.round(i * 255);
        if (mx < -100 || mx > viewWidth + 100) continue;
        const baseH = Math.round((374 - Math.sin(mx * 0.0052) * 28) / 6) * 6;
        if (i % 4 === 1) {
          pxRect(ctx, mx - 14, baseH - 60, 28, 66, '#CBD5E1');
          pxRect(ctx, mx + 2, baseH - 60, 12, 66, '#94A3B8');
          pxRect(ctx, mx - 18, baseH - 70, 36, 10, '#1E3A8A');
          pxRect(ctx, mx - 10, baseH - 80, 20, 10, '#1D4ED8');
          pxRect(ctx, mx - 2, baseH - 92, 4, 12, '#FACC15');
        } else {
          [-14, 4, 20].forEach((ox, idx) => {
            const th = idx === 1 ? 36 : 26;
            pxRect(ctx, mx + ox - 3, baseH - 8, 6, 12, '#451A03');
            pxRect(ctx, mx + ox - 10, baseH - th + 10, 20, th - 14, '#065F46');
            pxRect(ctx, mx + ox - 6, baseH - th, 12, 12, '#047857');
          });
        }
      }

      // Static Near Voxel Meadow Ridge
      const nearStep = 24;
      for (let px = -nearStep; px <= viewWidth + nearStep; px += nearStep) {
        const rawY = 412 - Math.sin(px * 0.0075) * 14;
        const hy = Math.round(rawY / 6) * 6;
        pxRect(ctx, px, hy, nearStep + 1, LOGICAL_HEIGHT - hy, '#15803D');
        pxRect(ctx, px, hy, nearStep + 1, 6, '#4ADE80');
      }
    }
  }

  // 4B. SCREEN-FIXED STATIC BACKGROUND PROPS (buildings, ruins, pyramids, sphinx, backdrop trees)
  // Rendered before world camera translation so decorative scenery NEVER shifts with player/camera!
  drawStaticBackdropProps(
    ctx,
    state.theme ?? 'academy_valley',
    viewWidth,
    time
  );

  // 5. WORLD SPACE (1.0x)
  ctx.save();
  ctx.translate(-Math.round(cameraX), 0);

  if (isDragonRealm) {
    // Mystical purple-gold mist abyss pools underneath the Chinese Dragon Bridges
    const grounds = state.staticPlatforms
      .filter((p) => p.kind === 'dragon_ground')
      .sort((a, b) => a.x - b.x);
    for (let i = 0; i < grounds.length - 1; i += 1) {
      const start = grounds[i].x + grounds[i].w;
      const end = grounds[i + 1].x;
      if (end > start + 4 && end >= cameraX - 40 && start <= cameraX + viewWidth + 40) {
        drawDragonMistAbyssPool(ctx, start, GROUND_Y + 8, end - start, LOGICAL_HEIGHT - GROUND_Y + 20, time);
      }
    }
  } else if (isFogMystery) {
    // Misty dark water pools under fog bridges & stepping stones
    const grounds = state.staticPlatforms
      .filter((p) => p.kind === 'fog_ground')
      .sort((a, b) => a.x - b.x);
    for (let i = 0; i < grounds.length - 1; i += 1) {
      const start = grounds[i].x + grounds[i].w;
      const end = grounds[i + 1].x;
      if (end > start + 4 && end >= cameraX - 40 && start <= cameraX + viewWidth + 40) {
        drawFogMistPool(ctx, start, GROUND_Y + 8, end - start, LOGICAL_HEIGHT - GROUND_Y + 20, time);
      }
    }
  } else if (isAutumnForest) {
    // Autumn misty forest stream pools spanning autumn ground islands
    const grounds = state.staticPlatforms
      .filter((p) => p.kind === 'autumn_ground')
      .sort((a, b) => a.x - b.x);
    for (let i = 0; i < grounds.length - 1; i += 1) {
      const start = grounds[i].x + grounds[i].w;
      const end = grounds[i + 1].x;
      if (end > start + 4 && end >= cameraX - 40 && start <= cameraX + viewWidth + 40) {
        drawAutumnMistCreekPool(ctx, start, end, GROUND_Y, LOGICAL_HEIGHT, time);
      }
    }
  } else if (isWinterSnow) {
    // Freezing cold water pools underneath cracked ice spans
    const grounds = state.staticPlatforms
      .filter((p) => p.kind === 'snow_ground')
      .sort((a, b) => a.x - b.x);
    for (let i = 0; i < grounds.length - 1; i += 1) {
      const start = grounds[i].x + grounds[i].w;
      const end = grounds[i + 1].x;
      if (end > start + 4 && end >= cameraX - 40 && start <= cameraX + viewWidth + 40) {
        drawColdWaterPool(ctx, start, GROUND_Y + 8, end - start, LOGICAL_HEIGHT - GROUND_Y + 20, time);
      }
    }
  } else if (isBlueMoon) {
    // Deep gothic mist chasms spanning night ground islands
    const grounds = state.staticPlatforms
      .filter((p) => p.kind === 'gothic_ground')
      .sort((a, b) => a.x - b.x);
    for (let i = 0; i < grounds.length - 1; i += 1) {
      const start = grounds[i].x + grounds[i].w;
      const end = grounds[i + 1].x;
      if (end > start + 4 && end >= cameraX - 40 && start <= cameraX + viewWidth + 40) {
        drawMistChasmPool(ctx, start, end, GROUND_Y, LOGICAL_HEIGHT, time);
      }
    }
  } else if (isEgyptDesert) {
    // Sparkling Oasis Water Pools spanning desert ground chasms
    const grounds = state.staticPlatforms
      .filter((p) => p.kind === 'desert_ground')
      .sort((a, b) => a.x - b.x);
    for (let i = 0; i < grounds.length - 1; i += 1) {
      const start = grounds[i].x + grounds[i].w;
      const end = grounds[i + 1].x;
      if (end > start + 4 && end >= cameraX - 40 && start <= cameraX + viewWidth + 40) {
        drawOasisWaterPool(ctx, start, end, GROUND_Y, LOGICAL_HEIGHT, time);
      }
    }
  } else if (isToxicBridge) {
    // Continuous boiling neon-green acid ocean underneath the entire toxic bridge
    drawAcidOcean(ctx, cameraX, viewWidth, GROUND_Y, LOGICAL_HEIGHT, time);
  } else if (isMeteorStorm) {
    // Glowing molten lava sea spanning volcanic chasms beneath stepping stones
    const grounds = state.staticPlatforms
      .filter((p) => p.kind === 'volcanic_ground')
      .sort((a, b) => a.x - b.x);
    for (let i = 0; i < grounds.length - 1; i += 1) {
      const start = grounds[i].x + grounds[i].w;
      const end = grounds[i + 1].x;
      if (end > start + 4 && end >= cameraX - 40 && start <= cameraX + viewWidth + 40) {
        drawBoilingLavaPool(ctx, start, end, GROUND_Y, LOGICAL_HEIGHT, time);
      }
    }
  } else {
    // Open Chasm Gorges / Flowing Rivers & Irrigation Channels between Ground Islands
    const grounds = state.staticPlatforms
      .filter((p) => p.kind === 'ground')
      .sort((a, b) => a.x - b.x);
    const chasmGaps: { start: number; end: number }[] = [];
    for (let i = 0; i < grounds.length - 1; i += 1) {
      const start = grounds[i].x + grounds[i].w;
      const end = grounds[i + 1].x;
      if (end > start + 4) {
        chasmGaps.push({ start, end });
      }
    }

    chasmGaps.forEach((gap) => {
      if (gap.end < cameraX - 20 || gap.start > cameraX + viewWidth + 20) return;

      if (isHarvest) {
        drawFlowingRiverChannel(ctx, gap.start, gap.end, GROUND_Y, LOGICAL_HEIGHT, time);
      } else {
        const chasmGrad = ctx.createLinearGradient(0, GROUND_Y + 6, 0, LOGICAL_HEIGHT + 20);
        chasmGrad.addColorStop(0, 'rgba(7, 23, 46, 0.42)');
        chasmGrad.addColorStop(0.45, 'rgba(3, 15, 36, 0.9)');
        chasmGrad.addColorStop(1, '#020B1A');
        ctx.fillStyle = chasmGrad;
        ctx.fillRect(gap.start, GROUND_Y + 6, gap.end - gap.start, LOGICAL_HEIGHT - GROUND_Y + 20);

        const waterY = LOGICAL_HEIGHT - 34;
        pxRect(ctx, gap.start, waterY, gap.end - gap.start, 46, '#0369A1');
        for (let wx = gap.start; wx < gap.end; wx += 16) {
          const wy = Math.round(waterY + Math.sin(wx * 0.08 + time * 5.2) * 2.5);
          pxRect(ctx, wx, wy, Math.min(16, gap.end - wx), 5, '#7DD3FC');
        }
      }
    });
  }

  // World-Space Non-Blocking Scenic Vegetation & Architectural Props (NEVER sphinx or pyramid in foreground!)
  activeProps.forEach((p) => {
    if (p.x + 320 < cameraX || p.x - 320 > cameraX + viewWidth) return;
    const s = p.scale ?? 1;
    if (p.kind === 'sign') {
      drawCraftedSignpost(ctx, p.x, p.y, p.text || 'ARAH →');
    } else if (p.kind === 'bridge_lantern') {
      drawBridgeLanternProp(ctx, p.x, p.y, p.variant ?? 0, time);
    } else if (p.kind === 'oasis_bank') {
      drawOasisBankProp(ctx, p.x, p.y, s, time);
    } else if (p.kind === 'storm_sign') {
      drawStormShelterBannerProp(ctx, p.x, p.y, p.text || 'BERLINDUNG!', time);
    } else if (p.kind === 'cactus' && !isBlueMoon) {
      drawDesertCactusProp(ctx, p.x, p.y, s, p.variant ?? 0);
    } else if (p.kind === 'palm_tree' && !isBlueMoon) {
      drawDesertPalmTreeProp(ctx, p.x, p.y, s, p.variant ?? 0, time);
    } else if (p.kind === 'desert_rock' && !isBlueMoon) {
      drawDesertRockProp(ctx, p.x, p.y, s, p.variant ?? 0);
    } else if (p.kind === 'haunted_tree') {
      drawHauntedDeadTreeProp(ctx, p.x, p.y, s, p.variant ?? 0);
    } else if (p.kind === 'vampire_house') {
      drawVampireHouseProp(ctx, p.x, p.y, s, p.variant ?? 0, time);
    } else if (p.kind === 'vampire_castle') {
      drawVampireCastleProp(ctx, p.x, p.y, s, time);
    } else if (p.kind === 'iron_fence') {
      drawIronFenceProp(ctx, p.x, p.y, s);
    } else if (p.kind === 'winter_house') {
      drawWinterHouseProp(ctx, p.x, p.y, s, p.variant ?? 0, time);
    } else if (p.kind === 'snow_castle') {
      drawSnowCastleProp(ctx, p.x, p.y, s, time);
    } else if (p.kind === 'snow_pine') {
      drawSnowPineProp(ctx, p.x, p.y, s, p.variant ?? 0);
    } else if (p.kind === 'snow_lantern') {
      drawSnowLanternProp(ctx, p.x, p.y, time);
    } else if (p.kind === 'autumn_sign') {
      drawAutumnSignProp(ctx, p.x, p.y, p.text || 'MULAI');
    } else if (p.kind === 'autumn_lantern') {
      drawAutumnLanternProp(ctx, p.x, p.y, time);
    } else if (p.kind === 'autumn_pumpkin_patch') {
      drawAutumnPumpkinPatchProp(ctx, p.x, p.y);
    } else if (p.kind === 'autumn_fence') {
      drawAutumnFenceProp(ctx, p.x, p.y, s);
    } else if (p.kind === 'autumn_house') {
      drawAutumnRusticHouseProp(ctx, p.x, p.y, s, p.variant ?? 0, time);
    } else if (p.kind === 'autumn_haystack') {
      drawAutumnHaystackProp(ctx, p.x, p.y, s);
    } else if (p.kind === 'fog_sign') {
      drawFogSignProp(ctx, p.x, p.y, p.text || 'MULAI');
    } else if (p.kind === 'fog_house') {
      drawFogWoodenHouseProp(ctx, p.x, p.y, s, time);
    } else if (p.kind === 'fog_tower') {
      drawFogWatchtowerProp(ctx, p.x, p.y, s, time);
    } else if (p.kind === 'fog_lantern') {
      drawFogLanternProp(ctx, p.x, p.y, time);
    } else if (p.kind === 'fog_fence') {
      drawFogFenceProp(ctx, p.x, p.y);
    } else if (p.kind === 'ghost_flame') {
      drawGhostFlameProp(ctx, p.x, p.y, time);
    } else if (p.kind === 'fog_crystal') {
      drawFogCrystalProp(ctx, p.x, p.y, time);
    } else if (p.kind === 'aurora_pine') {
      drawAuroraPineProp(ctx, p.x, p.y, s, p.variant ?? 0, time);
    } else if (p.kind === 'aurora_tree') {
      drawAuroraTreeProp(ctx, p.x, p.y, s, p.variant ?? 0, time);
    } else if (p.kind === 'dragon_sign') {
      drawDragonSignProp(ctx, p.x, p.y, p.text || 'MULAI');
    } else if (p.kind === 'dragon_house') {
      drawDragonHouseProp(ctx, p.x, p.y, s, time);
    } else if (p.kind === 'dragon_hall') {
      drawDragonHallProp(ctx, p.x, p.y, s, time);
    } else if (p.kind === 'dragon_tower') {
      drawDragonTowerProp(ctx, p.x, p.y, s, time);
    } else if (p.kind === 'dragon_gate') {
      drawDragonGateProp(ctx, p.x, p.y, s, time);
    } else if (p.kind === 'dragon_statue') {
      drawDragonStatueProp(ctx, p.x, p.y, s, time);
    } else if (p.kind === 'dragon_lantern') {
      drawDragonLanternProp(ctx, p.x, p.y, s, time);
    } else if (p.kind === 'dragon_banner') {
      drawDragonBannerProp(ctx, p.x, p.y, s, time);
    } else if (p.kind === 'dragon_crystal') {
      drawDragonCrystalProp(ctx, p.x, p.y, s, time);
    }
  });

  // Level 7 Blizzard Wind-Shelter Pavilions (drawn from exact shelter hitbox bounds)
  if (isWinterSnow && state.blizzard) {
    const blizzardAlert = state.blizzard.phase === 'warning' || state.blizzard.phase === 'active';
    state.blizzard.shelters.forEach((sh) => {
      if (sh.x + sh.w < cameraX - 40 || sh.x > cameraX + viewWidth + 40) return;
      drawWinterShelterProp(ctx, sh.x, sh.y + sh.h, sh.w, sh.h, blizzardAlert, time);
    });
  }

  // Blocky Pixel-Art Terrain & Platforms
  const earthPat = getEarthTexturePattern(ctx);
  const stonePat = getStoneMasonryPattern(ctx);
  const timberPat = getTimberPattern(ctx);

  state.staticPlatforms.forEach((plat) => {
    if (plat.x + plat.w < cameraX - 40 || plat.x > cameraX + viewWidth + 40) return;

    if (plat.kind === 'ground') {
      // Voxel Soil & Stone Blocks underneath
      ctx.fillStyle = earthPat || '#6F3915';
      ctx.fillRect(plat.x, plat.y + 16, plat.w, plat.h - 16);

      // Stone foundation blocks at chasm edges
      ctx.fillStyle = stonePat || '#475569';
      ctx.fillRect(plat.x, plat.y + 20, 14, plat.h - 20);
      ctx.fillRect(plat.x + plat.w - 14, plat.y + 20, 14, plat.h - 20);

      // Dark root shadow under grass turf blocks
      pxRect(ctx, plat.x, plat.y + 18, plat.w, 6, 'rgba(28, 10, 2, 0.48)');

      // Blocky Grass Turf Top Layer (32px column rhythm + pixel grass blades)
      pxRect(ctx, plat.x, plat.y, plat.w, 18, '#16A34A');
      pxRect(ctx, plat.x, plat.y, plat.w, 6, '#4ADE80');
      pxRect(ctx, plat.x, plat.y, plat.w, 2, '#BBF7D0');

      for (let bx = plat.x; bx < plat.x + plat.w; bx += 16) {
        const drop = ((Math.floor(bx / 16) % 3) + 1) * 3;
        pxRect(ctx, bx, plat.y + 16, 12, drop, '#15803D');
        pxRect(ctx, bx + 2, plat.y + 6, 4, 4, '#22C55E');
      }

      // Crisp pixel grass tufts & clover dots on top
      for (let tx = plat.x + 14; tx < plat.x + plat.w - 14; tx += 36) {
        const sway = Math.round(Math.sin(time * 2.4 + tx * 0.04) * 1.2);
        pxRect(ctx, tx + sway, plat.y - 6, 3, 6, '#16A34A');
        pxRect(ctx, tx + 4 + sway, plat.y - 4, 3, 4, '#4ADE80');
      }

      ctx.strokeStyle = '#052E16';
      ctx.lineWidth = 2;
      ctx.strokeRect(plat.x, plat.y, plat.w, 18);
    } else if (plat.kind === 'floating') {
      if (isToxicBridge) {
        // Dark weathered timber scaffold with toxic moss rim for Level 3
        ctx.fillStyle = timberPat || '#451A03';
        ctx.fillRect(plat.x, plat.y + 6, plat.w, plat.h - 6);
        ctx.strokeStyle = '#1C1917';
        ctx.lineWidth = 2;
        ctx.strokeRect(plat.x, plat.y + 6, plat.w, plat.h - 6);
        for (let dx = plat.x + 28; dx < plat.x + plat.w - 8; dx += 28) {
          pxRect(ctx, dx, plat.y + 6, 2, plat.h - 6, '#1C1917');
        }
        pxRect(ctx, plat.x - 2, plat.y - 1, plat.w + 4, 9, '#14532D');
        pxRect(ctx, plat.x - 2, plat.y - 1, plat.w + 4, 3, '#22C55E');
        ctx.strokeStyle = '#052E16';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(plat.x - 2, plat.y - 1, plat.w + 4, 9);
      } else {
        // Blocky pixel timber/dirt platform with grass cap
        ctx.fillStyle = timberPat || '#92400E';
        ctx.fillRect(plat.x, plat.y + 8, plat.w, plat.h - 8);
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 2;
        ctx.strokeRect(plat.x, plat.y + 8, plat.w, plat.h - 8);

        // Block dividers every 32px
        for (let dx = plat.x + 32; dx < plat.x + plat.w - 8; dx += 32) {
          pxRect(ctx, dx, plat.y + 8, 2, plat.h - 8, '#451A03');
        }

        // Grass pixel cap
        pxRect(ctx, plat.x - 2, plat.y - 2, plat.w + 4, 12, '#16A34A');
        pxRect(ctx, plat.x - 2, plat.y - 2, plat.w + 4, 4, '#4ADE80');
        ctx.strokeStyle = '#052E16';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(plat.x - 2, plat.y - 2, plat.w + 4, 12);
      }
    } else if (plat.kind === 'bridge') {
      // Pixel suspension bridge posts + stepped pixel rope + oak planks
      pxRect(ctx, plat.x + 4, plat.y - 44, 12, 46, '#451A03');
      pxRect(ctx, plat.x + plat.w - 16, plat.y - 44, 12, 46, '#451A03');
      pxRect(ctx, plat.x + 2, plat.y - 48, 16, 6, '#F59E0B');
      pxRect(ctx, plat.x + plat.w - 18, plat.y - 48, 16, 6, '#F59E0B');

      // Stepped pixel rope curve
      const midX = plat.x + plat.w / 2;
      for (let rx = plat.x + 12; rx < plat.x + plat.w - 14; rx += 12) {
        const norm = (rx - midX) / (plat.w / 2);
        const ry = Math.round(plat.y - 12 - norm * norm * 24);
        pxRect(ctx, rx, ry, 12, 4, '#B45309');
      }

      for (let px = plat.x; px < plat.x + plat.w; px += 22) {
        const pw = Math.min(20, plat.x + plat.w - px);
        pxRect(ctx, px, plat.y, pw, plat.h, '#92400E');
        pxRect(ctx, px, plat.y, pw, 6, '#D97706');
        pxRect(ctx, px + 4, plat.y + 5, 3, 3, '#CBD5E1');
        pxRect(ctx, px + pw - 7, plat.y + 5, 3, 3, '#CBD5E1');
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(px, plat.y, pw, plat.h);
      }
    } else if (plat.kind === 'pipe') {
      if (plat.isTrap) {
        drawTrapPipeHazard(ctx, plat.x, plat.y, plat.w, plat.h, time);
      } else {
        // Blocky pixel emerald & brass conduit
        pxRect(ctx, plat.x + 6, plat.y + 22, plat.w - 12, plat.h - 22, '#0D9488');
        pxRect(ctx, plat.x + 12, plat.y + 22, 12, plat.h - 22, '#2DD4BF');
        pxRect(ctx, plat.x + plat.w - 18, plat.y + 22, 12, plat.h - 22, '#115E59');
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(plat.x + 6, plat.y + 22, plat.w - 12, plat.h - 22);

        pxRect(ctx, plat.x, plat.y, plat.w, 22, '#0D9488');
        pxRect(ctx, plat.x + 8, plat.y + 3, 12, 16, '#5EEAD4');
        pxRect(ctx, plat.x + 2, plat.y + 17, plat.w - 4, 4, '#F59E0B');
        ctx.strokeRect(plat.x, plat.y, plat.w, 22);
      }
    } else if (plat.kind === 'stone') {
      ctx.fillStyle = stonePat || '#64748B';
      ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
      pxRect(ctx, plat.x + 2, plat.y + 2, plat.w - 4, 4, '#CBD5E1');
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'haystack') {
      drawHaystackPlatform(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'fragile') {
      const fState = state.fragileStates?.[plat.id] ?? {
        id: plat.id,
        x: plat.x,
        y: plat.y,
        w: plat.w,
        h: plat.h,
        status: 'intact',
        crackRatio: 0,
        fallOffsetY: 0,
      };
      drawFragileWoodPlatform(ctx, fState, time);
    } else if (plat.kind === 'toxic_bridge') {
      drawToxicBridgeDeck(
        ctx,
        plat.x,
        plat.y,
        plat.w,
        plat.h,
        Boolean(plat.crackedVisual),
        LOGICAL_HEIGHT
      );
    } else if (plat.kind === 'collapsing_bridge') {
      const cState = state.collapsingStates?.[plat.id] ?? {
        id: plat.id,
        x: plat.x,
        y: plat.y,
        w: plat.w,
        h: plat.h,
        status: 'normal',
        crackRatio: 0,
        fallOffsetY: 0,
        fallVelY: 0,
        splitTilt: 0,
      };
      drawCollapsingBridgeSegment(ctx, cState, time);
    } else if (plat.kind === 'volcanic_ground') {
      drawVolcanicMeteorGround(ctx, plat.x, plat.y, plat.w, plat.h, time);
    } else if (plat.kind === 'basalt_stone') {
      drawBasaltSteppingStone(ctx, plat.x, plat.y, plat.w, plat.h, time);
    } else if (plat.kind === 'desert_ground') {
      drawDesertSandGround(ctx, plat.x, plat.y, plat.w, plat.h, time);
    } else if (plat.kind === 'sandstone_platform') {
      drawSandstonePlatform(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'tomb_stone') {
      drawTombStonePlatform(ctx, plat.x, plat.y, plat.w, plat.h, plat.id === 'l5_storm_top');
    } else if (plat.kind === 'desert_bridge') {
      drawDesertBridgeDeck(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'gothic_ground') {
      drawGothicGround(ctx, plat.x, plat.y, plat.w, plat.h, time);
    } else if (plat.kind === 'gothic_stone') {
      drawGothicStonePlatform(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'gothic_bridge') {
      drawGothicBridgeDeck(ctx, plat.x, plat.y, plat.w, plat.h, time);
    } else if (plat.kind === 'snow_ground') {
      drawSnowGround(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'snow_stone') {
      drawSnowStonePlatform(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'snow_bridge') {
      drawSnowBridgeDeck(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'cracked_ice') {
      drawCrackedIcePlatform(
        ctx,
        plat.x,
        plat.y,
        plat.w,
        plat.h,
        state.crackedIceStates?.[plat.id],
        time
      );
    } else if (plat.kind === 'autumn_ground') {
      drawAutumnGround(ctx, plat.x, plat.y, plat.w, plat.h, time);
    } else if (plat.kind === 'autumn_stone') {
      drawAutumnStonePlatform(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'autumn_bridge') {
      drawAutumnBridgeDeck(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'fog_ground') {
      drawFogGround(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'fog_stone') {
      drawFogStonePlatform(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'fog_bridge') {
      drawFogBridgeDeck(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'dragon_ground') {
      drawDragonGroundPlatform(ctx, plat.x, plat.y, plat.w, plat.h);
    } else if (plat.kind === 'dragon_bridge') {
      drawDragonBridgeDeck(ctx, plat.x, plat.y, plat.w, plat.h, time);
    } else if (plat.kind === 'dragon_stone') {
      drawDragonStonePlatform(ctx, plat.x, plat.y, plat.w, plat.h);
    }
  });

  // Level 5 Sandstorm Shelter Zone Indicator (behind player & enemies)
  if (isEgyptDesert && state.sandstorm) {
    drawSandstormZoneHints(
      ctx,
      state.sandstorm.shelterMinX,
      state.sandstorm.shelterMaxX,
      state.sandstorm.safeCeilingY,
      state.sandstorm.phase,
      time
    );
  }

  // Level 4 Erupting Volcano Obstacles (drawn behind active geysers/enemies/player)
  if (state.volcanoes) {
    state.volcanoes.forEach((v) => {
      if (v.x + v.w < cameraX - 80 || v.x > cameraX + viewWidth + 80) return;
      drawEruptingVolcanoObstacle(ctx, v.x, v.y, v.w, v.h, v.state, v.warningProgress, time);
    });
  }

  // Moving Blocky Sky-Platforms, Level 2 Harvest Carts & Level 3 Toxic Rafts
  state.movingPlatforms.forEach((mp) => {
    if (mp.kind === 'harvest_cart') {
      drawHarvestCartPlatform(ctx, mp.x, mp.y, mp.w, mp.h);
    } else if (mp.kind === 'toxic_raft') {
      drawToxicRaftPlatform(ctx, mp.x, mp.y, mp.w, mp.h, time);
    } else {
      pxRect(ctx, mp.x, mp.y, mp.w, mp.h, '#0F172A');
      pxRect(ctx, mp.x + 2, mp.y + 2, mp.w - 4, mp.h - 4, '#0284C7');
      pxRect(ctx, mp.x + 4, mp.y + 4, mp.w - 8, 5, '#7DD3FC');
      pxRect(ctx, mp.x + 12, mp.y + 12, 8, 6, '#FACC15');
      pxRect(ctx, mp.x + mp.w - 20, mp.y + 12, 8, 6, '#FACC15');
    }
  });

  // Level 3 Arrow Trap Totems (behind hazards/player)
  if (state.arrowTraps) {
    state.arrowTraps.forEach((trap) => {
      if (trap.x < cameraX - 80 || trap.x > cameraX + viewWidth + 80) return;
      drawArrowTrapLauncher(ctx, trap.x, trap.y, trap.dir, trap.warningProgress, time);
    });
  }

  // Level 6 Swinging Iron Axes (Kampak Ayun)
  if (state.swingingAxes) {
    state.swingingAxes.forEach((axe) => {
      if (
        axe.pivotX + axe.chainLength + 90 < cameraX ||
        axe.pivotX - axe.chainLength - 90 > cameraX + viewWidth
      ) {
        return;
      }
      drawSwingingAxeObstacle(
        ctx,
        axe.pivotX,
        axe.pivotY,
        axe.chainLength,
        axe.angleRad,
        axe.axeHeadW,
        axe.axeHeadH
      );
    });
  }

  // Pixel-Art Hazards (Spikes, Patrol Bots, Wild Boars, Toxic Salamanders, Acid & Hanging Spikes, Level 6 Ghost Brides & Cursed Skulls)
  state.hazards.forEach((hz) => {
    const cullMargin =
      hz.kind === 'fire_dragon' ? 225 : hz.kind === 'golden_phoenix' ? 95 : 40;
    if (hz.x + hz.w < cameraX - cullMargin || hz.x > cameraX + viewWidth + cullMargin) return;

    if (hz.kind === 'toxic_salamander') {
      const salState: SalamanderRenderState = {
        id: hz.id,
        x: hz.x,
        y: hz.y,
        w: hz.w,
        h: hz.h,
        dir: hz.dir >= 0 ? 1 : -1,
        mode: hz.salamanderMode ?? 'crawl',
      };
      drawToxicSalamanderEnemy(ctx, salState, time);
    } else if (hz.kind === 'acid_spike') {
      drawAcidSpikeHazard(
        ctx,
        hz.x,
        hz.y,
        hz.w,
        hz.h,
        hz.emergedRatio ?? 1,
        Boolean(hz.warningActive),
        time
      );
    } else if (hz.kind === 'hanging_spike') {
      drawHangingSpikeHazard(
        ctx,
        hz.x,
        hz.y,
        hz.w,
        hz.h,
        hz.anchorTopY ?? 185,
        time
      );
    } else if (hz.kind === 'wild_boar') {
      const boarState: WildBoarRenderState = {
        id: hz.id,
        x: hz.x,
        y: hz.y,
        w: hz.w,
        h: hz.h,
        dir: hz.dir >= 0 ? 1 : -1,
        mode: hz.boarMode ?? 'patrol',
      };
      drawWildBoarEnemy(ctx, boarState, time);
    } else if (hz.kind === 'meteor_scorpion') {
      const scorpState: MeteorScorpionRenderState = {
        id: hz.id,
        x: hz.x,
        y: hz.y,
        w: hz.w,
        h: hz.h,
        dir: hz.dir >= 0 ? 1 : -1,
        mode: hz.scorpionMode ?? 'patrol',
      };
      drawMeteorScorpionEnemy(ctx, scorpState, time);
    } else if (hz.kind === 'alien_bat') {
      const batState: AlienBatRenderState = {
        id: hz.id,
        x: hz.x,
        y: hz.y,
        w: hz.w,
        h: hz.h,
        dir: hz.dir >= 0 ? 1 : -1,
        mode: hz.batMode ?? 'hover',
      };
      drawAlienBatEnemy(ctx, batState, time);
    } else if (hz.kind === 'lava_geyser') {
      drawLavaGeyserHazard(
        ctx,
        hz.x,
        hz.y,
        hz.w,
        hz.h,
        hz.emergedRatio ?? 0,
        Boolean(hz.warningActive),
        time
      );
    } else if (hz.kind === 'desert_snake') {
      const snakeState: DesertSnakeRenderState = {
        id: hz.id,
        x: hz.x,
        y: hz.y,
        w: hz.w,
        h: hz.h,
        dir: hz.dir >= 0 ? 1 : -1,
        mode: hz.snakeMode ?? 'patrol',
        emergeProgress: hz.emergeProgress,
      };
      drawDesertSnakeEnemy(ctx, snakeState, time);
    } else if (hz.kind === 'vulture') {
      const vultureState: VultureRenderState = {
        id: hz.id,
        x: hz.x,
        y: hz.y,
        w: hz.w,
        h: hz.h,
        dir: hz.dir >= 0 ? 1 : -1,
        mode: hz.vultureMode ?? 'hover',
      };
      drawVultureEnemy(ctx, vultureState, time);
    } else if (hz.kind === 'mummy') {
      const mummyState: MummyRenderState = {
        id: hz.id,
        x: hz.x,
        y: hz.y,
        w: hz.w,
        h: hz.h,
        dir: hz.dir >= 0 ? 1 : -1,
        mode: hz.mummyMode ?? 'walk',
      };
      drawMummyEnemy(ctx, mummyState, time);
    } else if (hz.kind === 'ghost_bride') {
      const brideState: GhostBrideRenderState = {
        id: hz.id,
        x: hz.x,
        y: hz.y,
        w: hz.w,
        h: hz.h,
        dir: hz.dir >= 0 ? 1 : -1,
        mode: hz.ghostMode ?? 'patrol',
      };
      drawGhostBrideEnemy(ctx, brideState, time);
    } else if (hz.kind === 'cursed_skull') {
      const skullState: CursedSkullRenderState = {
        id: hz.id,
        x: hz.x,
        y: hz.y,
        w: hz.w,
        h: hz.h,
        dir: hz.dir >= 0 ? 1 : -1,
        mode: hz.skullMode ?? 'patrol',
      };
      drawCursedSkullEnemy(ctx, skullState, time);
    } else if (hz.kind === 'snow_fox') {
      drawSnowFoxEnemy(ctx, hz.x, hz.y, hz.w, hz.h, hz.dir, time, {
        mode: hz.foxMode ?? 'patrol',
      });
    } else if (hz.kind === 'snowy_owl') {
      drawSnowyOwlEnemy(ctx, hz.x, hz.y, hz.w, hz.h, hz.dir, time, {
        mode: hz.owlMode ?? 'hover',
      });
    } else if (hz.kind === 'tupai') {
      drawTupaiEnemy(ctx, hz.x, hz.y, hz.w, hz.h, hz.dir, time, {
        mode: hz.tupaiMode ?? 'patrol',
      });
    } else if (hz.kind === 'rubah_merah') {
      drawRubahMerahEnemy(ctx, hz.x, hz.y, hz.w, hz.h, hz.dir, time, {
        mode: hz.rubahMode ?? 'patrol',
      });
    } else if (hz.kind === 'ghost_crow') {
      drawGhostCrowEnemy(ctx, hz.x, hz.y, hz.w, hz.h, hz.dir >= 0 ? 1 : -1, time, {
        mode: hz.crowMode ?? 'hover',
      });
    } else if (hz.kind === 'ghost_wolf') {
      drawGhostWolfEnemy(ctx, hz.x, hz.y, hz.w, hz.h, hz.dir >= 0 ? 1 : -1, time, {
        mode: hz.wolfMode ?? 'patrol',
      });
    } else if (hz.kind === 'white_ghost') {
      drawWhiteGhostObstacle(ctx, hz.x, hz.y, hz.w, hz.h, hz.dir >= 0 ? 1 : -1, time, {
        mode: hz.whiteGhostMode ?? 'hover',
        chargeRatio: hz.whiteGhostChargeRatio ?? 0,
      });
    } else if (hz.kind === 'toxic_thorn_plant') {
      drawToxicThornPlantObstacle(ctx, hz.x, hz.y, hz.w, hz.h, time);
    } else if (hz.kind === 'golden_phoenix') {
      drawGoldenPhoenixEnemy(ctx, hz.x, hz.y, hz.w, hz.h, hz.dir >= 0 ? 1 : -1, time, {
        mode: hz.phoenixMode ?? 'hover',
      });
    } else if (hz.kind === 'fire_dragon') {
      drawFireDragonEnemy(ctx, hz.x, hz.y, hz.w, hz.h, hz.dir >= 0 ? 1 : -1, time, {
        mode: hz.dragonMode ?? 'patrol',
        breathProgress: hz.dragonBreathProgress ?? 0,
      });
    } else if (hz.kind === 'spike') {
      const count = 3;
      const toothW = Math.round(hz.w / count);
      for (let i = 0; i < count; i += 1) {
        const tx = Math.round(hz.x + i * toothW);
        pxRect(ctx, tx, hz.y + hz.h - 8, toothW, 8, '#7F1D1D');
        pxRect(ctx, tx + 3, hz.y + hz.h - 16, toothW - 6, 8, '#DC2626');
        pxRect(ctx, tx + 6, hz.y, toothW - 12, hz.h - 16, '#FCA5A5');
      }
    } else {
      const cx = Math.round(hz.x + hz.w / 2);
      const cy = Math.round(hz.y + hz.h / 2);
      ctx.save();
      ctx.translate(cx, cy);
      pxRect(ctx, -1, -hz.h / 2 - 7, 3, 7, '#94A3B8');
      pxRect(ctx, -3, -hz.h / 2 - 11, 7, 5, '#FACC15');
      pxRect(ctx, -hz.w / 2, -hz.h / 2, hz.w, hz.h - 6, '#450A0A');
      pxRect(ctx, -hz.w / 2 + 2, -hz.h / 2 + 2, hz.w - 4, hz.h - 10, '#DC2626');
      pxRect(ctx, -12, -8, 24, 9, '#0F172A');
      pxRect(ctx, hz.dir * 5 - 3, -6, 6, 5, '#FEF08A');
      pxRect(ctx, -13, hz.h / 2 - 8, 9, 8, '#0F172A');
      pxRect(ctx, 4, hz.h / 2 - 8, 9, 8, '#0F172A');
      ctx.restore();
    }
  });

  // Level 8 Obstacle A: Akar Berduri (Thorny Roots emerging from ground)
  if (state.thornyRoots) {
    state.thornyRoots.forEach((root) => {
      if (
        root.x + root.w + root.sweepRangeX < cameraX - 50 ||
        root.x > cameraX + viewWidth + 50
      ) {
        return;
      }
      drawThornyRootsObstacle(ctx, root, time);
    });
  }

  // Level 8 Obstacle B: Hujan Biji Ek (Acorn Rain Zone warning & falling acorns)
  if (state.acornRainZones) {
    state.acornRainZones.forEach((zone) => {
      if (zone.zoneMaxX < cameraX - 50 || zone.zoneMinX > cameraX + viewWidth + 50) return;
      drawAcornRainZoneHint(ctx, zone, time);
    });
  }
  if (state.fallingAcorns) {
    state.fallingAcorns.forEach((ac) => {
      if (ac.x < cameraX - 40 || ac.x > cameraX + viewWidth + 40) return;
      drawFallingAcornObstacle(ctx, ac);
    });
  }

  // Level 9 Special Obstacle: Zona Anomali Kabut (Fog Surge Zones)
  if (state.fogAnomalyZones) {
    state.fogAnomalyZones.forEach((zone) => {
      if (zone.zoneMaxX < cameraX - 60 || zone.zoneMinX > cameraX + viewWidth + 60) return;
      drawFogAnomalyZoneEffect(ctx, zone, time);
    });
  }

  // Level 10 Obstacle A: Hujan Kristal (Ground warning shadows & falling sharp crystals)
  if (state.crystalRainZones) {
    state.crystalRainZones.forEach((zone) => {
      if (zone.zoneMaxX < cameraX - 60 || zone.zoneMinX > cameraX + viewWidth + 60) return;
      drawCrystalRainZoneHint(ctx, zone, time);
    });
  }
  if (state.fallingCrystals) {
    state.fallingCrystals.forEach((cr) => {
      if (cr.x < cameraX - 50 || cr.x > cameraX + viewWidth + 50) return;
      drawFallingCrystalObstacle(ctx, cr);
    });
  }

  // Level 10 Obstacle B: Giant Dragon Head Spawners (emerging from bottom to shoot energy orbs)
  if (state.dragonEnergyHeads) {
    state.dragonEnergyHeads.forEach((head) => {
      if (head.x < cameraX - 110 || head.x > cameraX + viewWidth + 110) return;
      drawGiantDragonHeadSpawner(ctx, head, time);
    });
  }

  // Active Projectiles (Arrows, Acid Spit, Volcano Rocks, Acorns, Phoenix Wind & Dragon Energy Orbs)
  if (state.projectiles) {
    state.projectiles.forEach((proj) => {
      if (proj.x < cameraX - 60 || proj.x > cameraX + viewWidth + 60) return;
      if (proj.kind === 'arrow') {
        drawToxicArrowProjectile(ctx, proj.x, proj.y, proj.dir);
      } else if (proj.kind === 'volcano_rock') {
        drawVolcanoRockProjectile(ctx, proj.x, proj.y, time);
      } else if (proj.kind === 'acorn') {
        drawAcornProjectile(ctx, proj.x, proj.y, time);
      } else if (proj.kind === 'phoenix_wind') {
        drawPhoenixWindProjectile(ctx, proj.x, proj.y, proj.dir, time, proj.angleRad);
      } else if (proj.kind === 'dragon_orb') {
        drawDragonEnergyOrbProjectile(ctx, proj.x, proj.y, time);
      } else if (proj.kind === 'spectral_energy') {
        drawSpectralEnergyProjectile(ctx, proj.x, proj.y, proj.angleRad ?? 0, time);
      } else {
        drawAcidSpitProjectile(ctx, proj.x, proj.y, time);
      }
    });
  }

  // Level 7 Rolling Snowballs (Bola Salju Menggelinding)
  if (state.rollingSnowballs) {
    state.rollingSnowballs.forEach((sb) => {
      if (sb.x + sb.radius < cameraX - 40 || sb.x - sb.radius > cameraX + viewWidth + 40) return;
      drawRollingSnowball(ctx, sb.x, sb.y, sb.radius, sb.rotationRad, sb.dir);
    });
  }

  // Blocky Pixel-Art Brass Mystery Blocks (?)
  state.mysteryBlocks.forEach((mb) => {
    const bx = Math.round(mb.x);
    const by = Math.round(mb.y + mb.bounceY);
    const s = mb.size;

    if (!mb.used) {
      const pulse = 0.22 + 0.12 * Math.sin(time * 4 + mb.order);
      ctx.fillStyle = `rgba(251, 191, 36, ${pulse})`;
      ctx.fillRect(bx - 4, by - 4, s + 8, s + 8);
    }

    pxRect(ctx, bx, by, s, s, mb.used ? '#291A0F' : '#451A03');
    pxRect(ctx, bx + 3, by + 3, s - 6, s - 6, mb.used ? '#5C3D28' : '#F59E0B');
    pxRect(ctx, bx + 5, by + 5, s - 10, 6, mb.used ? '#785137' : '#FEF08A');

    // Corner pixel bolts
    const boltCol = mb.used ? '#442C1B' : '#78350F';
    pxRect(ctx, bx + 6, by + 6, 4, 4, boltCol);
    pxRect(ctx, bx + s - 10, by + 6, 4, 4, boltCol);
    pxRect(ctx, bx + 6, by + s - 10, 4, 4, boltCol);
    pxRect(ctx, bx + s - 10, by + s - 10, 4, 4, boltCol);

    ctx.fillStyle = mb.used ? '#D6D3D1' : '#FFFFFF';
    ctx.font = 'bold 26px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const sym = mb.used ? '✓' : '?';
    ctx.fillText(sym, bx + s / 2, by + s / 2 + 1);
  });

  // Pixel-Art Gold Coins
  const heroCx = state.player.x + state.player.w / 2;
  const heroCy = state.player.y + state.player.h / 2;
  const isMagnetBuff = state.player.activeBuff === 'gold_magnet';
  const magnetFade =
    isMagnetBuff && state.player.buffTimer !== undefined
      ? Math.min(1, Math.max(0.08, state.player.buffTimer / 0.75))
      : 1;

  state.coins.forEach((c) => {
    if (c.collected) return;
    if (c.x < cameraX - 40 || c.x > cameraX + viewWidth + 40) return;

    const bob = Math.round(Math.sin(time * 4 + c.x * 0.03) * 4);
    const spinScale = Math.max(0.32, Math.abs(Math.cos(time * 4.2 + c.x * 0.02)));

    if (isMagnetBuff && (c.magnetPulled || Math.hypot(heroCx - c.x, heroCy - c.y) <= 300)) {
      ctx.save();
      ctx.globalAlpha = 0.65 * magnetFade;
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(Math.round(c.x), Math.round(c.y + bob), 17 + Math.sin(time * 10) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(Math.round(c.x), Math.round(c.y + bob));
    ctx.scale(spinScale, 1);
    pxRect(ctx, -11, -13, 22, 26, '#78350F');
    pxRect(ctx, -9, -11, 18, 22, '#FACC15');
    pxRect(ctx, -7, -9, 8, 12, '#FEF9C3');
    pxRect(ctx, -3, -6, 6, 12, '#B45309');
    ctx.restore();
  });

  // Pixel-Art Finish Flagpole (NO physical gate!)
  drawPixelFinishFlagpole(
    ctx,
    activeFlag.x,
    activeFlag.y,
    activeFlag.poleHeight,
    state.flagSlideProgress,
    time
  );

  // Blocky Pixel-Art Guard NPC (L1..L9 + L10: Dragon Knight)
  if (isDragonRealm) {
    drawDragonKnightNpc(
      ctx,
      activeNpcPos.x,
      activeNpcPos.y,
      state.npcFacing,
      time,
      state.nearNpc,
      state.examPassed,
      state.npcReaction,
      state.npcExclaimProgress
    );
  } else if (isFogMystery) {
    drawFogKeeperNpc(
      ctx,
      activeNpcPos.x,
      activeNpcPos.y,
      state.npcFacing,
      time,
      state.nearNpc,
      state.examPassed,
      state.npcReaction,
      state.npcExclaimProgress
    );
  } else if (isAutumnForest) {
    drawScarecrowKingNpc(
      ctx,
      activeNpcPos.x,
      activeNpcPos.y,
      time,
      state.nearNpc,
      state.examPassed,
      state.npcReaction,
      state.npcFacing,
      state.npcExclaimProgress
    );
  } else if (isWinterSnow) {
    drawSnowmanNpc(
      ctx,
      activeNpcPos.x,
      activeNpcPos.y,
      time,
      state.nearNpc,
      state.examPassed,
      state.npcReaction,
      state.npcFacing,
      state.npcExclaimProgress
    );
  } else if (isBlueMoon) {
    drawRajaVampirNpc(
      ctx,
      activeNpcPos.x,
      activeNpcPos.y,
      time,
      state.nearNpc,
      state.examPassed,
      state.npcReaction,
      state.npcFacing,
      state.npcExclaimProgress
    );
  } else if (isEgyptDesert) {
    drawPharaohNpc(
      ctx,
      activeNpcPos.x,
      activeNpcPos.y,
      time,
      state.nearNpc,
      state.examPassed,
      state.npcReaction,
      state.npcFacing,
      state.npcExclaimProgress
    );
  } else if (isMeteorStorm) {
    drawMeteorTitanNpc(
      ctx,
      activeNpcPos.x,
      activeNpcPos.y,
      time,
      state.nearNpc,
      state.examPassed,
      state.npcReaction,
      state.npcFacing,
      state.npcExclaimProgress
    );
  } else if (isToxicBridge) {
    drawReaperNpc(
      ctx,
      activeNpcPos.x,
      activeNpcPos.y,
      time,
      state.nearNpc,
      state.examPassed,
      state.npcReaction,
      state.npcFacing,
      state.npcExclaimProgress
    );
  } else if (isHarvest) {
    drawScarecrowNpc(
      ctx,
      activeNpcPos.x,
      activeNpcPos.y,
      time,
      state.nearNpc,
      state.examPassed,
      state.npcReaction,
      state.npcFacing,
      state.npcExclaimProgress
    );
  } else {
    drawIllustratedGuardianNpc(
      ctx,
      activeNpcPos.x,
      activeNpcPos.y,
      time,
      state.nearNpc,
      state.examPassed,
      state.npcReaction,
      state.npcFacing,
      state.npcExclaimProgress
    );
  }

  // Articulated Blocky Pixel-Art Hero
  drawIllustratedHero(ctx, state.player, time);

  // Level 5 Sweeping Sandstorm Wall (world-space, below top shelter ceiling!)
  if (isEgyptDesert && state.sandstorm) {
    drawSandstormWorldEffect(
      ctx,
      {
        phase: state.sandstorm.phase,
        wallX: state.sandstorm.wallX,
        wallWidth: state.sandstorm.wallWidth,
        safeCeilingY: state.sandstorm.safeCeilingY,
        groundY: GROUND_Y,
        zoneMinX: state.sandstorm.zoneMinX,
        zoneMaxX: state.sandstorm.zoneMaxX,
        intensity: state.sandstorm.intensity,
      },
      time
    );
  }

  // Level 7 Blizzard World Wind Streaks
  if (isWinterSnow && state.blizzard) {
    drawBlizzardWorldEffect(
      ctx,
      {
        phase: state.blizzard.phase,
        zoneMinX: state.blizzard.zoneMinX,
        zoneMaxX: state.blizzard.zoneMaxX,
        groundY: GROUND_Y,
        shelters: state.blizzard.shelters,
      },
      time
    );
  }

  // Pixel Particles
  state.particles.forEach((pt) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    pxRect(ctx, pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size * 1.4, pt.size * 1.4, pt.color);
    ctx.restore();
  });

  // Floating Text Labels
  state.floatingLabels.forEach((lbl) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, lbl.life / lbl.maxLife);
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 4;
    ctx.strokeText(lbl.text, lbl.x, lbl.y);
    ctx.fillStyle = lbl.color;
    ctx.fillText(lbl.text, lbl.x, lbl.y);
    ctx.restore();
  });

  ctx.restore();

  // Screen-space falling Acid Rain foreground layer for Level 3
  if (isToxicBridge) {
    drawAcidRainOverlay(ctx, cameraX, viewWidth, LOGICAL_HEIGHT, time);
  }

  // Screen-space Sandstorm gusts for Level 5
  if (isEgyptDesert && state.sandstorm) {
    drawSandstormScreenOverlay(
      ctx,
      viewWidth,
      LOGICAL_HEIGHT,
      state.sandstorm.phase,
      state.sandstorm.intensity,
      time
    );
  }

  // Screen-space faint crimson moonlight wash for Level 6 (Blue Moon)
  if (isBlueMoon) {
    drawBlueMoonCrimsonGlowOverlay(ctx, viewWidth, LOGICAL_HEIGHT, time);
  }

  // Screen-space Blizzard warning/active HUD & gust overlay for Level 7
  if (isWinterSnow && state.blizzard) {
    drawBlizzardScreenOverlay(
      ctx,
      viewWidth,
      LOGICAL_HEIGHT,
      state.blizzard.phase,
      state.blizzard.inZone,
      state.blizzard.inShelter,
      time
    );
  }

  // Screen-space subtle foreground falling autumn leaves for Level 8
  if (isAutumnForest) {
    drawAutumnFallingLeaves(ctx, viewWidth, LOGICAL_HEIGHT, time, true);
  }

  // Screen-space drifting fog & floating mist light wisps for Level 9
  if (isFogMystery) {
    drawFogMysteriousOverlay(ctx, viewWidth, LOGICAL_HEIGHT, time);
  }

  // Screen-space celestial mist & floating magic embers for Level 10 (Dragon Realm)
  if (isDragonRealm) {
    drawDragonRealmOverlay(ctx, viewWidth, LOGICAL_HEIGHT, time);
  }

  void WORLD_WIDTH;
  void (0 as unknown as DragonHeadPhase);
}
