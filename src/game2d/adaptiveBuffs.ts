import { MysteryBuffType } from '../types/game';
import { LevelWorldConfig, StaticPlatformDef } from './levelTypes';
import { MYSTERY_BUFF_ORDER } from './buffs';

const WALK_SPEED_PX_PER_SEC = 275;
const BUFF_DURATION_SEC = 8;
const NORMAL_BUFF_REACH_PX = WALK_SPEED_PX_PER_SEC * BUFF_DURATION_SEC; // 2200 px
const SPEED_BUFF_REACH_PX = Math.round(WALK_SPEED_PX_PER_SEC * 1.5 * BUFF_DURATION_SEC); // 3300 px
const MAGNET_RADIUS_PX = 275;

export interface UpcomingMapAnalysis {
  anchorX: number;
  lookaheadEndX: number;
  distanceToNpc: number;
  // Coins / Collectibles
  reachableCoinCount: number;
  earlyCoinCount: number;
  firstCoinDist: number;
  // Enemies & Hazards
  threatCount: number;
  mobileEnemyCount: number;
  environmentalThreatCount: number;
  firstThreatDist: number;
  // Terrain, Chasms, Stepping Stones & Obstacles
  solidGroundCoverage: number;
  pitGapCount: number;
  maxGapWidth: number;
  firstGapDist: number;
  fragileOrPrecisionCount: number;
  firstPrecisionDist: number;
  elevatedBarrierCount: number;
  firstBarrierDist: number;
}

export interface AdaptiveBuffSelection {
  selectedBuff: MysteryBuffType;
  eligibleBuffs: MysteryBuffType[];
  scores: Record<MysteryBuffType, number>;
  analysis: UpcomingMapAnalysis;
}

function isFragileOrPrecisionKind(kind: StaticPlatformDef['kind']): boolean {
  return kind === 'fragile' || kind === 'collapsing_bridge' || kind === 'cracked_ice';
}

function isMainDeckKind(kind: StaticPlatformDef['kind']): boolean {
  return (
    kind === 'ground' ||
    kind === 'bridge' ||
    kind === 'toxic_bridge' ||
    kind === 'volcanic_ground' ||
    kind === 'desert_ground' ||
    kind === 'desert_bridge' ||
    kind === 'gothic_ground' ||
    kind === 'gothic_bridge' ||
    kind === 'snow_ground' ||
    kind === 'snow_bridge' ||
    kind === 'autumn_ground' ||
    kind === 'autumn_bridge' ||
    kind === 'fog_ground' ||
    kind === 'fog_bridge' ||
    kind === 'dragon_ground' ||
    kind === 'dragon_bridge'
  );
}

function randomFloat01(): number {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const buf = new Uint32Array(1);
    window.crypto.getRandomValues(buf);
    return buf[0] / 4294967296;
  }
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues) {
    const buf = new Uint32Array(1);
    globalThis.crypto.getRandomValues(buf);
    return buf[0] / 4294967296;
  }
  return Math.random();
}

function pickWeightedRandom(
  candidates: MysteryBuffType[],
  weights: Record<MysteryBuffType, number>
): MysteryBuffType {
  const total = candidates.reduce((acc, b) => acc + Math.max(0.1, weights[b] ?? 1), 0);
  let r = randomFloat01() * total;
  for (const cand of candidates) {
    r -= Math.max(0.1, weights[cand] ?? 1);
    if (r <= 0) return cand;
  }
  return candidates[candidates.length - 1];
}

/**
 * Analyzes terrain, chasms, stepping stones, collectibles, enemies, and dynamic obstacles
 * strictly ahead of `anchorX` within the active 8-second buff travel window.
 */
export function analyzeUpcomingMapSegment(
  config: LevelWorldConfig,
  anchorX: number,
  collectedCoinIds: Set<string> = new Set()
): UpcomingMapAnalysis {
  const distanceToNpc = Math.max(0, config.npcInteractTriggerX - anchorX);
  const lookaheadEndX = Math.min(config.npcInteractTriggerX - 16, anchorX + NORMAL_BUFF_REACH_PX);
  const speedLookaheadEndX = Math.min(config.npcInteractTriggerX - 16, anchorX + SPEED_BUFF_REACH_PX);
  const nearEndX = Math.min(lookaheadEndX, anchorX + 1450);

  // 1. Coin / Collectible analysis within magnet reach
  let reachableCoinCount = 0;
  let earlyCoinCount = 0;
  let firstCoinDist = Infinity;

  for (const coin of config.coins) {
    if (collectedCoinIds.has(coin.id)) continue;
    if (coin.x < anchorX - 60 || coin.x > lookaheadEndX) continue;

    // Verify local surface height so coins stay within magnet's 275px pull reach
    let localSurfaceY = config.groundY;
    for (const plat of config.staticPlatforms) {
      if (plat.isTrap) continue;
      if (coin.x >= plat.x - 20 && coin.x <= plat.x + plat.w + 20) {
        if (plat.y <= localSurfaceY) {
          localSurfaceY = Math.min(localSurfaceY, plat.y);
        }
      }
    }
    const verticalOffset = Math.abs(coin.y - (config.groundY - 45));
    const surfaceOffset = Math.abs(coin.y - (localSurfaceY - 35));
    if (Math.min(verticalOffset, surfaceOffset) <= MAGNET_RADIUS_PX) {
      reachableCoinCount += 1;
      const dist = Math.max(0, coin.x - anchorX);
      if (dist < firstCoinDist) firstCoinDist = dist;
      if (coin.x <= nearEndX) {
        earlyCoinCount += 1;
      }
    }
  }

  // 2. Threat / Enemy / Obstacle analysis
  let threatCount = 0;
  let mobileEnemyCount = 0;
  let environmentalThreatCount = 0;
  let firstThreatDist = Infinity;

  const registerThreat = (startX: number, endX: number, isMobileOrDirect: boolean) => {
    if (endX < anchorX + 10 || startX > lookaheadEndX) return;
    threatCount += 1;
    if (isMobileOrDirect) mobileEnemyCount += 1;
    else environmentalThreatCount += 1;
    const dist = Math.max(0, startX - anchorX);
    if (dist < firstThreatDist) firstThreatDist = dist;
  };

  for (const hz of config.hazards) {
    const minX = hz.patrolMinX ?? hz.chaseMinX ?? hz.x;
    const maxX = hz.patrolMaxX ?? hz.chaseMaxX ?? hz.x + hz.w;
    const isStaticTrap =
      hz.kind === 'spike' ||
      hz.kind === 'acid_spike' ||
      hz.kind === 'hanging_spike' ||
      hz.kind === 'lava_geyser';
    registerThreat(minX, maxX, !isStaticTrap);
  }

  for (const trap of config.arrowTraps || []) {
    const range = trap.maxRange ?? 420;
    const minX = trap.dir === -1 ? trap.x - range : trap.x;
    const maxX = trap.dir === 1 ? trap.x + range : trap.x;
    registerThreat(minX, maxX, false);
  }

  for (const vol of config.volcanoes || []) {
    registerThreat(vol.targetZoneMinX, vol.targetZoneMaxX, false);
  }

  for (const axe of config.swingingAxes || []) {
    const swingReach = Math.round(axe.chainLength * Math.sin(axe.maxAngleRad)) + axe.axeHeadW;
    registerThreat(axe.pivotX - swingReach, axe.pivotX + swingReach, false);
  }

  for (const snow of config.rollingSnowballs || []) {
    registerThreat(Math.min(snow.spawnX, snow.despawnX), Math.max(snow.spawnX, snow.despawnX), false);
  }

  for (const root of config.thornyRoots || []) {
    registerThreat(root.x, root.x + root.w + root.sweepRangeX, false);
  }

  for (const rain of config.acornRainZones || []) {
    registerThreat(rain.zoneMinX, rain.zoneMaxX, false);
  }

  for (const rain of config.crystalRainZones || []) {
    registerThreat(rain.zoneMinX, rain.zoneMaxX, false);
  }

  for (const fog of config.fogAnomalyZones || []) {
    registerThreat(fog.zoneMinX, fog.zoneMaxX, false);
  }

  for (const dragon of config.dragonEnergyHeads || []) {
    const range = dragon.maxRange ?? 460;
    registerThreat(dragon.x - range, dragon.x + 80, false);
  }

  if (config.sandstorm) {
    registerThreat(config.sandstorm.zoneMinX, config.sandstorm.zoneMaxX, false);
  }

  if (config.blizzard) {
    registerThreat(config.blizzard.zoneMinX, config.blizzard.zoneMaxX, false);
  }

  // 3. Terrain / Gaps / Fragile & Precision Platforms / Elevated Barriers
  const terrainScanStart = anchorX + 20;
  const terrainScanEnd = Math.max(terrainScanStart + 40, speedLookaheadEndX);
  const stepPx = 40;
  let totalSlices = 0;
  let solidDeckSlices = 0;
  let inGap = false;
  let currentGapStart = 0;
  let pitGapCount = 0;
  let maxGapWidth = 0;
  let firstGapDist = Infinity;

  const hasSupportAt = (sampleX: number): { hasAny: boolean; hasSolidDeck: boolean } => {
    let hasAny = false;
    let hasSolidDeck = false;
    for (const plat of config.staticPlatforms) {
      if (plat.isTrap) continue;
      if (sampleX >= plat.x && sampleX <= plat.x + plat.w) {
        hasAny = true;
        if (isMainDeckKind(plat.kind) && plat.y >= config.groundY - 40) {
          hasSolidDeck = true;
        }
      }
    }
    if (!hasAny) {
      for (const mp of config.movingPlatforms) {
        const minX = mp.axis === 'x' ? mp.x : mp.x;
        const maxX = mp.axis === 'x' ? mp.x + mp.w + mp.range : mp.x + mp.w;
        if (sampleX >= minX && sampleX <= maxX) {
          hasAny = true;
        }
      }
    }
    return { hasAny, hasSolidDeck };
  };

  for (let sx = terrainScanStart; sx <= terrainScanEnd; sx += stepPx) {
    totalSlices += 1;
    const sup = hasSupportAt(sx);
    if (sup.hasSolidDeck) {
      solidDeckSlices += 1;
    }
    const isPitSlice = !sup.hasAny;
    if (isPitSlice) {
      if (!inGap) {
        inGap = true;
        currentGapStart = sx;
      }
    } else if (inGap) {
      const gapW = sx - currentGapStart;
      if (gapW >= 55 && currentGapStart <= lookaheadEndX) {
        pitGapCount += 1;
        if (gapW > maxGapWidth) maxGapWidth = gapW;
        const dist = Math.max(0, currentGapStart - anchorX);
        if (dist < firstGapDist) firstGapDist = dist;
      }
      inGap = false;
    }
  }
  if (inGap) {
    const gapW = terrainScanEnd - currentGapStart;
    if (gapW >= 55 && currentGapStart <= lookaheadEndX) {
      pitGapCount += 1;
      if (gapW > maxGapWidth) maxGapWidth = gapW;
      const dist = Math.max(0, currentGapStart - anchorX);
      if (dist < firstGapDist) firstGapDist = dist;
    }
  }

  const solidGroundCoverage = totalSlices > 0 ? solidDeckSlices / totalSlices : 0;

  let fragileOrPrecisionCount = 0;
  let firstPrecisionDist = Infinity;
  let elevatedBarrierCount = 0;
  let firstBarrierDist = Infinity;

  const precisionLimitX = Math.min(lookaheadEndX, anchorX + 1650);

  const hasMainDeckUnderPoint = (sampleX: number): boolean => {
    for (const plat of config.staticPlatforms) {
      if (plat.isTrap) continue;
      if (
        isMainDeckKind(plat.kind) &&
        plat.y >= config.groundY - 40 &&
        sampleX >= plat.x &&
        sampleX <= plat.x + plat.w
      ) {
        return true;
      }
    }
    return false;
  };

  for (const plat of config.staticPlatforms) {
    if (plat.isTrap) continue;
    if (plat.x + plat.w < anchorX + 15 || plat.x > lookaheadEndX) continue;

    const dist = Math.max(0, plat.x - anchorX);
    const centerUnderMainDeck = hasMainDeckUnderPoint(plat.x + plat.w * 0.5);
    const isGenuinePrecisionStone =
      isFragileOrPrecisionKind(plat.kind) ||
      (plat.w <= 135 && plat.y < config.groundY - 12 && !isMainDeckKind(plat.kind) && !centerUnderMainDeck);

    if (isGenuinePrecisionStone && plat.x <= precisionLimitX) {
      fragileOrPrecisionCount += 1;
      if (dist < firstPrecisionDist) firstPrecisionDist = dist;
    }

    if (plat.kind === 'pipe' || (!isMainDeckKind(plat.kind) && plat.y <= config.groundY - 52)) {
      elevatedBarrierCount += 1;
      if (dist < firstBarrierDist) firstBarrierDist = dist;
    }
  }

  for (const mp of config.movingPlatforms) {
    const minX = mp.x;
    const maxX = mp.axis === 'x' ? mp.x + mp.w + mp.range : mp.x + mp.w;
    if (maxX < anchorX + 15 || minX > precisionLimitX) continue;
    const centerUnderMainDeck = hasMainDeckUnderPoint(mp.x + mp.w * 0.5);
    if (!centerUnderMainDeck) {
      fragileOrPrecisionCount += 1;
      const dist = Math.max(0, minX - anchorX);
      if (dist < firstPrecisionDist) firstPrecisionDist = dist;
    }
    elevatedBarrierCount += 1;
    const barrierDist = Math.max(0, minX - anchorX);
    if (barrierDist < firstBarrierDist) firstBarrierDist = barrierDist;
  }

  return {
    anchorX,
    lookaheadEndX,
    distanceToNpc,
    reachableCoinCount,
    earlyCoinCount,
    firstCoinDist,
    threatCount,
    mobileEnemyCount,
    environmentalThreatCount,
    firstThreatDist,
    solidGroundCoverage,
    pitGapCount,
    maxGapWidth,
    firstGapDist,
    fragileOrPrecisionCount,
    firstPrecisionDist,
    elevatedBarrierCount,
    firstBarrierDist,
  };
}

/**
 * Selects an adaptive random buff tailored to the live map segment ahead of the player:
 * - Evaluates all 4 existing skills (`gold_magnet`, `invincibility`, `speed_boost`, `ghost_mode`).
 * - Excludes useless skills for the upcoming terrain/threats/coins.
 * - Keeps randomness when 2+ skills are relevant, lightly favoring skills not yet granted in the current run.
 */
export function selectAdaptiveMysteryBuff(
  config: LevelWorldConfig,
  anchorX: number,
  collectedCoinIds: Set<string> = new Set(),
  alreadyGrantedInRun: MysteryBuffType[] = []
): AdaptiveBuffSelection {
  const analysis = analyzeUpcomingMapSegment(config, anchorX, collectedCoinIds);

  // Compute utility scores for each of the 4 existing skills
  const magnetScore =
    analysis.reachableCoinCount >= 5 && analysis.firstCoinDist <= 1350
      ? Math.min(100, analysis.reachableCoinCount * 8 + analysis.earlyCoinCount * 4 - analysis.firstCoinDist / 80)
      : analysis.reachableCoinCount >= 3 && analysis.firstCoinDist <= 1100
        ? analysis.reachableCoinCount * 4
        : 0;

  const invincibilityScore =
    analysis.threatCount >= 1 && analysis.firstThreatDist <= 1350
      ? Math.min(
          100,
          analysis.threatCount * 22 +
            analysis.mobileEnemyCount * 10 +
            analysis.environmentalThreatCount * 8 -
            analysis.firstThreatDist / 90
        )
      : 0;

  const speedPrecisionPenalty = analysis.fragileOrPrecisionCount * 24 + (analysis.maxGapWidth > 180 ? 35 : 0);
  const speedRaw =
    analysis.distanceToNpc >= 750 &&
    analysis.solidGroundCoverage >= 0.60 &&
    analysis.fragileOrPrecisionCount <= 1 &&
    analysis.maxGapWidth <= 190
      ? Math.round(
          analysis.solidGroundCoverage * 75 +
            Math.min(25, analysis.distanceToNpc / 100) -
            speedPrecisionPenalty
        )
      : 0;
  const speedScore = Math.max(0, Math.min(100, speedRaw));

  const needsFlightOrBypass =
    (analysis.pitGapCount >= 1 && analysis.firstGapDist <= 1600) ||
    (analysis.fragileOrPrecisionCount >= 1 && analysis.firstPrecisionDist <= 1600) ||
    (analysis.elevatedBarrierCount >= 2 && analysis.firstBarrierDist <= 1550) ||
    (analysis.threatCount >= 2 && analysis.firstThreatDist <= 1350);
  const ghostScore = needsFlightOrBypass
    ? Math.min(
        100,
        analysis.pitGapCount * 24 +
          analysis.fragileOrPrecisionCount * 18 +
          analysis.elevatedBarrierCount * 12 +
          analysis.threatCount * 10
      )
    : 0;

  const scores: Record<MysteryBuffType, number> = {
    gold_magnet: Math.max(0, Math.round(magnetScore)),
    invincibility: Math.max(0, Math.round(invincibilityScore)),
    speed_boost: Math.max(0, Math.round(speedScore)),
    ghost_mode: Math.max(0, Math.round(ghostScore)),
  };

  // Determine strictly eligible (genuinely useful) candidate skills
  const eligibleBuffs: MysteryBuffType[] = [];

  if (
    analysis.reachableCoinCount >= 5 &&
    analysis.firstCoinDist <= 1350 &&
    analysis.earlyCoinCount >= 2
  ) {
    eligibleBuffs.push('gold_magnet');
  }

  if (analysis.threatCount >= 1 && analysis.firstThreatDist <= 1350) {
    eligibleBuffs.push('invincibility');
  }

  if (
    analysis.distanceToNpc >= 750 &&
    analysis.solidGroundCoverage >= 0.60 &&
    analysis.fragileOrPrecisionCount <= 1 &&
    analysis.maxGapWidth <= 190
  ) {
    eligibleBuffs.push('speed_boost');
  }

  if (needsFlightOrBypass) {
    eligibleBuffs.push('ghost_mode');
  }

  let selectedBuff: MysteryBuffType;

  if (eligibleBuffs.length >= 2) {
    // Random selection among valid map-appropriate skills (lightly favoring ungranted skills for variety)
    const weights: Record<MysteryBuffType, number> = {
      invincibility: 1,
      gold_magnet: 1,
      speed_boost: 1,
      ghost_mode: 1,
    };
    for (const buff of eligibleBuffs) {
      const baseWeight = Math.max(1, scores[buff] / 25);
      const noveltyMultiplier = alreadyGrantedInRun.includes(buff) ? 0.45 : 1.65;
      weights[buff] = baseWeight * noveltyMultiplier;
    }
    selectedBuff = pickWeightedRandom(eligibleBuffs, weights);
  } else if (eligibleBuffs.length === 1) {
    selectedBuff = eligibleBuffs[0];
  } else {
    // Fallback to the highest-utility skill if edge conditions yielded 0 strict candidates
    const ranked = [...MYSTERY_BUFF_ORDER].sort((a, b) => scores[b] - scores[a]);
    const topScore = scores[ranked[0]];
    const tied = ranked.filter((b) => scores[b] === topScore);
    selectedBuff =
      tied.length > 1
        ? pickWeightedRandom(tied, { invincibility: 1, gold_magnet: 1, speed_boost: 1, ghost_mode: 1 })
        : ranked[0];
  }

  return {
    selectedBuff,
    eligibleBuffs,
    scores,
    analysis,
  };
}
