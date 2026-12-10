import type {
  ActivityQuestion,
  MysteryBuffType,
} from '../types/game.ts';
import {
  ALL_TRACK_KEYS,
  parseTrackKey,
  type AllowedQuizFormat,
  type TrackKey,
} from './quizConcepts.ts';
import { getSlideLinkedLevelQuestions } from './banks/cyberSecurityBank.ts';

export const GLOBAL_QUIZ_CONFIG_VERSION = 12;

const MYSTERY_BUFF_KEYS: MysteryBuffType[] = [
  'invincibility',
  'gold_magnet',
  'speed_boost',
  'ghost_mode',
];

const ALL_MC_MECHANISMS: AllowedQuizFormat[] = [
  'multiple_choice',
  'multiple_choice',
  'multiple_choice',
  'multiple_choice',
  'multiple_choice',
  'multiple_choice',
  'multiple_choice',
];

export interface GlobalLevelQuizConfig {
  levelNumber: number;
  bankId: string;
  mechanisms: AllowedQuizFormat[];
  questionIds: string[];
  shuffledQuestions: ActivityQuestion[];
  optionOrders: Record<string, string[]>;
  boxBuffs: Record<string, MysteryBuffType>;
}

export interface GlobalQuizConfigPayload {
  version: number;
  configId: string;
  generatedAt: string;
  tracks: Record<TrackKey, Record<number, GlobalLevelQuizConfig>>;
  levels: Record<number, GlobalLevelQuizConfig>;
}

type RandomIntFn = (maxExclusive: number) => number;

function shuffleWithRng<T>(items: readonly T[], randomInt: RandomIntFn): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function hasSequentialTriplet(slots: readonly number[]): boolean {
  for (let i = 0; i <= slots.length - 3; i += 1) {
    const a = slots[i];
    const b = slots[i + 1];
    const c = slots[i + 2];
    if (b === a + 1 && c === b + 1) return true;
    if (b === a - 1 && c === b - 1) return true;
  }
  return false;
}

function hasAdjacentDuplicate(slots: readonly number[], prevLastSlot: number): boolean {
  if (slots.length === 0) return false;
  if (prevLastSlot >= 0 && slots[0] === prevLastSlot) return true;
  for (let i = 1; i < slots.length; i += 1) {
    if (slots[i] === slots[i - 1]) return true;
  }
  return false;
}

/**
 * Generates 7 randomized correct-answer slots (indices 0..3 corresponding to A..D)
 * per level so that:
 * - All 4 choices A, B, C, D appear evenly across every 7-question level (counts 2,2,2,1).
 * - Across all 10 levels (70 questions), A, B, C, D appear almost identically (~17-18 each).
 * - Correct answers never repeat back-to-back or follow predictable A-B-C-D sequences.
 */
function buildLevelTargetSlots(
  randomInt: RandomIntFn,
  trackFourCounts: number[],
  prevLastSlot: number
): number[] {
  const maxCount = Math.max(...trackFourCounts);
  const candidatesForSingle = [0, 1, 2, 3].filter((s) => trackFourCounts[s] === maxCount);
  const singleSlot =
    candidatesForSingle[randomInt(candidatesForSingle.length)] ?? randomInt(4);

  const baseBag = [0, 1, 2, 3];
  for (let s = 0; s < 4; s += 1) {
    if (s !== singleSlot) {
      baseBag.push(s);
    }
  }

  let chosen: number[] | null = null;
  for (let attempt = 0; attempt < 96; attempt += 1) {
    const cand = shuffleWithRng(baseBag, randomInt);
    if (
      !hasAdjacentDuplicate(cand, prevLastSlot) &&
      !hasSequentialTriplet(cand)
    ) {
      chosen = cand;
      break;
    }
  }

  if (!chosen) {
    // Deterministic fallback permutation with zero adjacent duplicates or sequential runs
    const fallbackPatterns = [
      [2, 0, 3, 1, 2, 0, 3],
      [1, 3, 0, 2, 3, 1, 0],
      [3, 1, 2, 0, 3, 1, 2],
      [0, 2, 1, 3, 0, 2, 1],
    ];
    chosen =
      fallbackPatterns.find((p) => p[0] !== prevLastSlot) || fallbackPatterns[0];
  }

  chosen.forEach((s) => {
    trackFourCounts[s] = (trackFourCounts[s] ?? 0) + 1;
  });

  return chosen;
}

function prepareGlobalMcQuestion(
  rawQ: ActivityQuestion,
  trackKey: TrackKey,
  levelNumber: number,
  slotIndex: number,
  targetSlot: number,
  randomInt: RandomIntFn
): { question: ActivityQuestion; optionOrder: string[] } {
  const slotLocation =
    slotIndex === 0
      ? 'Quiz Box 1'
      : slotIndex === 1
        ? 'Quiz Box 2'
        : slotIndex === 2
          ? 'Quiz Box 3'
          : slotIndex === 3
            ? 'NPC Penjaga 1'
            : slotIndex === 4
              ? 'NPC Penjaga 2'
              : slotIndex === 5
                ? 'NPC Penjaga 3'
                : 'NPC Penjaga 4';

  const origOpts = rawQ.options || [];
  const origIdx = Math.max(0, Math.min(origOpts.length - 1, rawQ.correctIndex ?? 0));
  const correctText = origOpts[origIdx] ?? '';
  const distractors = shuffleWithRng(
    origOpts.filter((_, idx) => idx !== origIdx),
    randomInt
  );

  const safeTargetSlot = Math.max(0, Math.min(3, targetSlot));
  const nextOptions: string[] = [];
  let ptr = 0;
  for (let i = 0; i < 4; i += 1) {
    if (i === safeTargetSlot) {
      nextOptions.push(correctText);
    } else {
      nextOptions.push(distractors[ptr++] ?? '');
    }
  }

  const question: ActivityQuestion = {
    ...rawQ,
    id: `${trackKey.toLowerCase()}_${rawQ.id}`,
    type: 'multiple_choice',
    levelNumber,
    questionNumber: slotIndex + 1,
    slotLocation,
    options: nextOptions,
    correctIndex: safeTargetSlot,
  };

  return {
    question,
    optionOrder: ['opt_0', 'opt_1', 'opt_2', 'opt_3'],
  };
}

export function generateGlobalQuizConfig(
  randomInt: RandomIntFn,
  configIdPrefix = 'gqc_v12'
): GlobalQuizConfigPayload {
  const generatedAt = new Date().toISOString();
  const suffix = Array.from({ length: 6 }, () =>
    randomInt(36).toString(36)
  ).join('');
  const configId = `${configIdPrefix}_${suffix}`;

  const tracks = {} as Record<TrackKey, Record<number, GlobalLevelQuizConfig>>;

  for (const trackKey of ALL_TRACK_KEYS) {
    const { grade } = parseTrackKey(trackKey);
    const trackFourCounts = [0, 0, 0, 0];
    let prevLastSlot = -1;

    const trackLevels: Record<number, GlobalLevelQuizConfig> = {};
    let prevBuffKey = '';

    for (let lvl = 1; lvl <= 10; lvl += 1) {
      const levelPool = getSlideLinkedLevelQuestions(lvl, grade);
      const targetSlots = buildLevelTargetSlots(
        randomInt,
        trackFourCounts,
        prevLastSlot
      );
      if (targetSlots.length > 0) {
        prevLastSlot = targetSlots[targetSlots.length - 1];
      }

      const shuffledQuestions: ActivityQuestion[] = [];
      const optionOrders: Record<string, string[]> = {};
      const questionIds: string[] = [];

      for (let idx = 0; idx < 7; idx += 1) {
        const rawQ = levelPool[idx];
        const targetSlot = targetSlots[idx] ?? idx % 4;
        const prepared = prepareGlobalMcQuestion(
          rawQ,
          trackKey,
          lvl,
          idx,
          targetSlot,
          randomInt
        );
        shuffledQuestions.push(prepared.question);
        questionIds.push(prepared.question.id);
        optionOrders[prepared.question.id] = prepared.optionOrder;
      }

      let chosenBuffs = shuffleWithRng(MYSTERY_BUFF_KEYS, randomInt).slice(0, 3);
      for (let attempt = 0; attempt < 16; attempt += 1) {
        const cand = shuffleWithRng(MYSTERY_BUFF_KEYS, randomInt).slice(0, 3);
        if (cand.join('|') !== prevBuffKey) {
          chosenBuffs = cand;
          break;
        }
      }
      prevBuffKey = chosenBuffs.join('|');

      trackLevels[lvl] = {
        levelNumber: lvl,
        bankId: `${configId}_${trackKey.toLowerCase()}_l${lvl}`,
        mechanisms: [...ALL_MC_MECHANISMS],
        questionIds,
        shuffledQuestions,
        optionOrders,
        boxBuffs: {
          mb_1: chosenBuffs[0],
          mb_2: chosenBuffs[1],
          mb_3: chosenBuffs[2],
        },
      };
    }

    tracks[trackKey] = trackLevels;
  }

  return {
    version: GLOBAL_QUIZ_CONFIG_VERSION,
    configId,
    generatedAt,
    tracks,
    levels: tracks.UMUM_UMUM,
  };
}

export function isValidGlobalQuizConfig(payload: unknown): payload is GlobalQuizConfigPayload {
  if (!payload || typeof payload !== 'object') return false;
  const candidate = payload as Partial<GlobalQuizConfigPayload>;
  if (candidate.version !== GLOBAL_QUIZ_CONFIG_VERSION) return false;
  if (typeof candidate.configId !== 'string' || !candidate.configId) return false;
  if (!candidate.tracks || typeof candidate.tracks !== 'object') return false;

  for (const trackKey of ALL_TRACK_KEYS) {
    const trackLevels = candidate.tracks[trackKey];
    if (!trackLevels || typeof trackLevels !== 'object') return false;

    for (let lvl = 1; lvl <= 10; lvl += 1) {
      const lvlCfg = trackLevels[lvl];
      if (!lvlCfg) return false;
      if (!Array.isArray(lvlCfg.mechanisms) || lvlCfg.mechanisms.length !== 7) return false;
      if (!lvlCfg.mechanisms.every((m) => m === 'multiple_choice')) return false;
      if (!Array.isArray(lvlCfg.shuffledQuestions) || lvlCfg.shuffledQuestions.length !== 7) {
        return false;
      }
      for (const q of lvlCfg.shuffledQuestions) {
        if (!q || q.type !== 'multiple_choice') return false;
        if (!Array.isArray(q.options) || q.options.length !== 4) return false;
        if (typeof q.correctIndex !== 'number' || q.correctIndex < 0 || q.correctIndex > 3) {
          return false;
        }
        if (typeof q.materiId !== 'string' || !q.materiId) return false;
      }
      if (!Array.isArray(lvlCfg.questionIds) || lvlCfg.questionIds.length !== 7) {
        return false;
      }
      if (new Set(lvlCfg.questionIds).size !== 7) return false;
      if (!lvlCfg.boxBuffs || !lvlCfg.boxBuffs.mb_1 || !lvlCfg.boxBuffs.mb_2 || !lvlCfg.boxBuffs.mb_3) {
        return false;
      }
    }
  }

  return true;
}

export function buildFallbackGlobalQuizConfig(): GlobalQuizConfigPayload {
  let state = 0x5f3759df;
  const deterministicRandomInt: RandomIntFn = (maxExclusive) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state % Math.max(1, maxExclusive);
  };
  return generateGlobalQuizConfig(deterministicRandomInt, 'gqc_offline_v12');
}
