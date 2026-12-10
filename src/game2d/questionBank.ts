import {
  ActivityQuestion,
  CategoryType,
  GradeLevel,
  LevelQuestionAssignment,
  MysteryBuffType,
  NpcActiveAttemptState,
  PlayerProfile,
} from '../types/game';
import { MYSTERY_BUFF_ORDER, isValidLevelBoxBuffs } from './buffs';
import { getGlobalTrackLevelQuizConfig } from './globalQuizStore';
import { formatGradeCategoryLabel, getLevelMechanism } from './levelMechanisms';
import { ALL_TRACK_KEYS, parseTrackKey } from './quizConcepts';
import { WORLD_LEVEL_QUIZ_BLUEPRINTS } from './questionBankWorldLevels';

export interface LevelQuestionBank {
  bankId: string;
  questions: ActivityQuestion[];
  boxQuestions: ActivityQuestion[];
  npcQuestions: ActivityQuestion[];
  boxBuffs: Record<string, MysteryBuffType>;
}

export interface MysteryQuestPayload {
  blockId: string;
  blockOrder: number;
  blockX: number;
  blockY: number;
  question: ActivityQuestion;
  optionOrder?: string[];
  assignedBuff: MysteryBuffType;
}

export interface NpcExamPayload {
  npcName: string;
  npcRole: string;
  npcPortrait?:
    | 'guardian'
    | 'scarecrow'
    | 'scarecrow_king'
    | 'reaper'
    | 'meteor_titan'
    | 'pharaoh'
    | 'vampire_king'
    | 'snowman'
    | 'fog_keeper'
    | 'dragon_knight';
  openingDialogue: string;
  examExplanation: string;
  passScoreRequired: number; // Strictly 3 out of 4
  questions: ActivityQuestion[];
  optionOrders: Record<string, string[]>;
  attemptNumber: number;
}

export const LEVEL_1_BOX_IDS = ['mb_1', 'mb_2', 'mb_3'] as const;
export const NPC_PASS_SCORE_REQUIRED = 3;
export const NPC_QUESTIONS_PER_LEVEL = 4;
export const TOTAL_QUESTIONS_PER_LEVEL = 7;

export const PACKAGE_SHUFFLE_VERSION = 3;
export const ASSIGNMENT_SHUFFLE_VERSION = 6;

function inferTrackFromBankOrQuestionId(
  bankId: string,
  qId: string
): { grade: GradeLevel; category: CategoryType } {
  const lowerQ = qId.toLowerCase();
  const lowerBank = bankId.toLowerCase();
  for (const trackKey of ALL_TRACK_KEYS) {
    const token = `${trackKey.toLowerCase()}_l`;
    if (lowerQ.startsWith(token) || lowerBank.includes(`_${token}`)) {
      return parseTrackKey(trackKey);
    }
  }
  return { grade: 'UMUM', category: 'UMUM' };
}

function normalizeCategory(grade: GradeLevel, category: CategoryType): CategoryType {
  return grade === 'UMUM' ? 'UMUM' : category;
}

function arraysEqual(a: string[], b: string[] | undefined): boolean {
  if (!b || a.length !== b.length) return false;
  return a.every((v, i) => v === b[i]);
}

function sameIdSet(expected: string[], actual: string[] | undefined): boolean {
  if (!actual || actual.length !== expected.length) return false;
  const seen = new Set(actual);
  if (seen.size !== expected.length) return false;
  return expected.every((id) => seen.has(id));
}

function isShufflableChoiceType(q: ActivityQuestion): boolean {
  return (
    (q.type === 'multiple_choice' || q.type === 'image_identify') &&
    Array.isArray(q.options) &&
    q.options.length >= 2
  );
}

function buildFixedOptionIdsForQuestion(q: ActivityQuestion): string[] {
  if (isShufflableChoiceType(q) && q.options) {
    return q.options.map((_, idx) => `opt_${idx}`);
  }
  if (q.type === 'visual_hotspot' && q.visualScene) {
    return q.visualScene.hotspots.map((hs) => hs.id);
  }
  if (q.type === 'true_false') {
    return ['true', 'false'];
  }
  if (q.type === 'simulation' && q.simulationOptions) {
    return q.simulationOptions.map((o) => o.id);
  }
  if (q.type === 'ordering' && q.correctOrder) {
    return q.correctOrder.map((_, idx) => `step_${idx}`);
  }
  return [];
}

export function regeneratePackageShuffleForTrack(
  _grade: GradeLevel,
  _category: CategoryType
): void {
  // No-op: quiz randomization is centralized on the server for global consistency across all players.
}

export function getLevelAssignmentKey(
  levelNumber: number,
  grade: GradeLevel,
  category: CategoryType
): string {
  const effectiveCat = normalizeCategory(grade, category);
  return `lvl${levelNumber}_${grade}_${effectiveCat}`;
}

export function getLevel1QuestionBank(
  grade: GradeLevel,
  category: CategoryType
): LevelQuestionBank {
  return getQuestionBankForLevel(1, grade, category);
}

/**
 * Resolves the globally synchronized Question Bank for Levels 1 through 10
 * tailored to the student's Grade (X, XI, XII, UMUM) and Category (IPA, IPS, UMUM).
 * Returns 3 Quiz Box questions (Box 1 & 2 always Multiple Choice) + 4 NPC Penjaga questions.
 */
export function getQuestionBankForLevel(
  levelNumber: number,
  grade: GradeLevel,
  category: CategoryType
): LevelQuestionBank {
  const safeLevel = Math.min(10, Math.max(1, Math.round(levelNumber)));
  const effectiveCat = normalizeCategory(grade, category);
  const globalLevel = getGlobalTrackLevelQuizConfig(safeLevel, grade, effectiveCat);
  const questions = globalLevel.shuffledQuestions.map((q) => ({ ...q }));

  return {
    bankId: globalLevel.bankId,
    questions,
    boxQuestions: questions.slice(0, 3),
    npcQuestions: questions.slice(3, 7),
    boxBuffs: { ...globalLevel.boxBuffs },
  };
}

export function getPackageOptionOrderForQuestion(
  bankId: string,
  q: ActivityQuestion
): string[] {
  const safeLevel = q.levelNumber ?? 1;
  const { grade, category } = inferTrackFromBankOrQuestionId(bankId, q.id);
  const globalLevel = getGlobalTrackLevelQuizConfig(safeLevel, grade, category);
  const canonical = buildFixedOptionIdsForQuestion(q);
  const fromGlobal = globalLevel.optionOrders?.[q.id];
  if (fromGlobal && sameIdSet(canonical, fromGlobal)) {
    return [...fromGlobal];
  }
  return canonical;
}

export function applyOptionOrderToQuestion(
  q: ActivityQuestion,
  optionOrder?: string[]
): { options?: string[]; correctIndex?: number } {
  if (!q.options || q.options.length === 0) {
    return { options: q.options, correctIndex: q.correctIndex };
  }
  const origIdx = Math.max(0, Math.min(q.options.length - 1, q.correctIndex ?? 0));
  if (!optionOrder || optionOrder.length !== q.options.length) {
    return { options: q.options, correctIndex: origIdx };
  }
  const byId = new Map(q.options.map((text, idx) => [`opt_${idx}`, { text, idx }]));
  const ordered = optionOrder
    .map((id) => byId.get(id))
    .filter((item): item is { text: string; idx: number } => Boolean(item));
  if (ordered.length !== q.options.length) {
    return { options: q.options, correctIndex: origIdx };
  }
  const newCorrectIndex = ordered.findIndex((item) => item.idx === origIdx);
  return {
    options: ordered.map((item) => item.text),
    correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : origIdx,
  };
}

export function getQuestionCorrectSummary(
  q: ActivityQuestion,
  optionOrder?: string[]
): string {
  if (q.type === 'image_identify' && q.options) {
    const resolved = applyOptionOrderToQuestion(q, optionOrder);
    const opts = resolved.options || q.options;
    const idx = Math.max(0, Math.min(opts.length - 1, resolved.correctIndex ?? 0));
    return opts[idx] ?? '-';
  }
  if (q.type === 'multiple_choice' && q.options) {
    const resolved = applyOptionOrderToQuestion(q, optionOrder);
    const opts = resolved.options || q.options;
    const idx = Math.max(0, Math.min(opts.length - 1, resolved.correctIndex ?? 0));
    const letter = ['A', 'B', 'C', 'D'][idx] || String(idx + 1);
    return `${letter}. ${opts[idx] ?? ''}`;
  }
  if (q.type === 'true_false') {
    return q.correctBoolean ? 'Benar' : 'Salah';
  }
  if (q.type === 'visual_hotspot' && q.visualScene) {
    const target = q.visualScene.hotspots.find((h) => h.id === q.visualScene?.correctHotspotId);
    return target ? `${target.label}${target.detail ? ` (${target.detail})` : ''}` : '-';
  }
  if (q.type === 'code_lock' && q.correctCode) {
    return `Kode: ${q.correctCode}`;
  }
  if (q.type === 'simulation' && q.simulationOptions) {
    return q.simulationOptions.find((o) => o.isOptimal)?.label || '-';
  }
  if (q.type === 'ordering' && q.correctOrder) {
    return q.correctOrder.join(' ');
  }
  if (q.type === 'resource_allocate' && q.allocationSectors) {
    return q.allocationSectors
      .map((s) => `${s.label}: ${s.targetUnits} ${q.resourceUnit || 'unit'}`)
      .join(' | ');
  }
  return '-';
}

/**
 * Keeps NPC question order and option order globally synchronized across all players, devices, and retry attempts.
 */
export function buildNpcAttemptState(
  _accountId: string,
  grade: GradeLevel,
  category: CategoryType,
  levelNumber: number,
  _runCount: number,
  attemptNumber: number,
  npcQuestionIds: string[],
  bankQuestions: ActivityQuestion[],
  prevAttempt?: NpcActiveAttemptState,
  precomputedOptionOrders?: Record<string, string[]>
): NpcActiveAttemptState {
  const effectiveCat = normalizeCategory(grade, category);
  const bank = getQuestionBankForLevel(levelNumber, grade, effectiveCat);
  const canReuseSameAttempt =
    prevAttempt &&
    prevAttempt.attemptNumber === attemptNumber &&
    arraysEqual(npcQuestionIds, prevAttempt.questionOrder);

  const questionOrder = [...npcQuestionIds];
  const optionOrders: Record<string, string[]> = {};
  npcQuestionIds.forEach((qId) => {
    const q =
      bank.questions.find((item) => item.id === qId) ||
      bankQuestions.find((item) => item.id === qId);
    if (!q) return;
    const pkgOrder =
      precomputedOptionOrders?.[qId] &&
      sameIdSet(buildFixedOptionIdsForQuestion(q), precomputedOptionOrders[qId])
        ? [...precomputedOptionOrders[qId]]
        : getPackageOptionOrderForQuestion(bank.bankId, q);
    optionOrders[qId] = pkgOrder;
  });

  return {
    attemptNumber,
    questionOrder,
    optionOrders,
    currentIndex: canReuseSameAttempt && prevAttempt ? prevAttempt.currentIndex : 0,
    answers: canReuseSameAttempt && prevAttempt ? { ...prevAttempt.answers } : {},
  };
}

export function createFixedLevelAssignment(
  accountId: string,
  grade: GradeLevel,
  category: CategoryType,
  levelNumber: number,
  runCount: number
): LevelQuestionAssignment {
  const effectiveCat = normalizeCategory(grade, category);
  const bank = getQuestionBankForLevel(levelNumber, grade, effectiveCat);

  const fixedBoxQuestions = bank.boxQuestions.slice(0, 3);
  const fixedNpcQuestions = bank.npcQuestions.slice(0, NPC_QUESTIONS_PER_LEVEL);

  const fixedBoxIds = fixedBoxQuestions.map((q) => q.id);
  const fixedNpcIds = fixedNpcQuestions.map((q) => q.id);
  const orderedQuestionIds = [...fixedBoxIds, ...fixedNpcIds];

  const boxAssignments: Record<string, string> = {};
  const boxOptionOrders: Record<string, string[]> = {};
  LEVEL_1_BOX_IDS.forEach((bId, idx) => {
    const q = fixedBoxQuestions[idx];
    if (q) {
      boxAssignments[bId] = q.id;
      boxOptionOrders[bId] = getPackageOptionOrderForQuestion(bank.bankId, q);
    }
  });

  const npcOptionOrders: Record<string, string[]> = {};
  fixedNpcQuestions.forEach((q) => {
    npcOptionOrders[q.id] = getPackageOptionOrderForQuestion(bank.bankId, q);
  });

  const initialNpcAttempt = buildNpcAttemptState(
    accountId,
    grade,
    effectiveCat,
    levelNumber,
    runCount,
    1,
    fixedNpcIds,
    bank.questions,
    undefined,
    npcOptionOrders
  );

  return {
    accountId,
    grade,
    category: effectiveCat,
    levelNumber,
    bankId: bank.bankId,
    shuffledQuestionIds: orderedQuestionIds,
    boxAssignments,
    boxOptionOrders,
    boxBuffs: { ...bank.boxBuffs },
    npcQuestionIds: fixedNpcIds,
    answers: {},
    completedBoxes: [],
    collectedCoinIds: [],
    livesRemaining: 3,
    livesLost: 0,
    elapsedSeconds: 0,
    npcAttempt: initialNpcAttempt,
    npcAttemptHistory: [],
    npcPassed: false,
    gateOpened: false,
    flagRaised: false,
    rewardGranted: false,
    tokenClues: 0,
    completed: false,
    runCount,
    shuffleVersion: ASSIGNMENT_SHUFFLE_VERSION,
  };
}

export function getOrCreateLevelAssignment(
  profile: PlayerProfile,
  levelNumber = 1
): { assignment: LevelQuestionAssignment; createdNew: boolean } {
  const effectiveCat = normalizeCategory(profile.grade, profile.category);
  const key = getLevelAssignmentKey(levelNumber, profile.grade, effectiveCat);
  const existing = profile.levelQuestionStates?.[key];
  const bank = getQuestionBankForLevel(levelNumber, profile.grade, effectiveCat);

  const expectedBoxQuestions = bank.boxQuestions.slice(0, 3);
  const expectedNpcQuestions = bank.npcQuestions.slice(0, NPC_QUESTIONS_PER_LEVEL);
  const expectedBoxIds = expectedBoxQuestions.map((q) => q.id);
  const expectedNpcIds = expectedNpcQuestions.map((q) => q.id);

  const existingBoxIds = LEVEL_1_BOX_IDS.map((bId) => existing?.boxAssignments?.[bId] || '');
  const boxMatches = arraysEqual(expectedBoxIds, existingBoxIds);
  const npcMatches = arraysEqual(expectedNpcIds, existing?.npcQuestionIds);

  if (
    existing &&
    existing.accountId === profile.id &&
    existing.bankId === bank.bankId &&
    boxMatches &&
    npcMatches
  ) {
    const resolvedBoxOptionOrders: Record<string, string[]> = {};
    LEVEL_1_BOX_IDS.forEach((bId, idx) => {
      const q = expectedBoxQuestions[idx];
      if (!q) return;
      resolvedBoxOptionOrders[bId] = getPackageOptionOrderForQuestion(bank.bankId, q);
    });

    const npcPkgOrders: Record<string, string[]> = {};
    expectedNpcQuestions.forEach((q) => {
      npcPkgOrders[q.id] = getPackageOptionOrderForQuestion(bank.bankId, q);
    });

    const normalizedAttempt = buildNpcAttemptState(
      existing.accountId,
      existing.grade,
      effectiveCat,
      existing.levelNumber,
      existing.runCount,
      existing.npcAttempt?.attemptNumber || 1,
      expectedNpcIds,
      bank.questions,
      existing.npcAttempt,
      npcPkgOrders
    );

    const resolvedBoxBuffs: Record<string, MysteryBuffType> = isValidLevelBoxBuffs(
      existing.boxBuffs
    )
      ? { ...existing.boxBuffs }
      : { ...bank.boxBuffs };

    const normalized: LevelQuestionAssignment = {
      ...existing,
      category: effectiveCat,
      shuffledQuestionIds: [...expectedBoxIds, ...expectedNpcIds],
      npcQuestionIds: expectedNpcIds,
      boxOptionOrders: resolvedBoxOptionOrders,
      boxBuffs: resolvedBoxBuffs,
      collectedCoinIds: Array.isArray(existing.collectedCoinIds) ? existing.collectedCoinIds : [],
      livesRemaining: typeof existing.livesRemaining === 'number' ? existing.livesRemaining : 3,
      livesLost: typeof existing.livesLost === 'number' ? existing.livesLost : 0,
      elapsedSeconds: typeof existing.elapsedSeconds === 'number' ? existing.elapsedSeconds : 0,
      lastSafePos:
        existing.lastSafePos &&
        typeof existing.lastSafePos.x === 'number' &&
        typeof existing.lastSafePos.y === 'number'
          ? existing.lastSafePos
          : undefined,
      npcAttempt: normalizedAttempt,
      npcAttemptHistory: Array.isArray(existing.npcAttemptHistory) ? existing.npcAttemptHistory : [],
      gateOpened: Boolean(existing.gateOpened || existing.npcPassed),
      flagRaised: Boolean(existing.flagRaised || existing.completed),
      rewardGranted: Boolean(existing.rewardGranted || existing.completed),
      tokenClues: typeof existing.tokenClues === 'number' ? existing.tokenClues : 0,
      shuffleVersion: ASSIGNMENT_SHUFFLE_VERSION,
    };
    return { assignment: normalized, createdNew: false };
  }

  return {
    assignment: createFixedLevelAssignment(
      profile.id,
      profile.grade,
      effectiveCat,
      levelNumber,
      0
    ),
    createdNew: true,
  };
}

export function getMysteryBlockQuestFromAssignment(
  grade: GradeLevel,
  category: CategoryType,
  assignment: LevelQuestionAssignment,
  blockId: string,
  order: number,
  blockX: number,
  blockY: number
): MysteryQuestPayload {
  const bank = getQuestionBankForLevel(assignment.levelNumber, grade, category);
  const canonicalBlockId = `mb_${Math.max(1, Math.min(3, order))}`;
  const qId =
    assignment.boxAssignments[blockId] ?? assignment.boxAssignments[canonicalBlockId];
  const question =
    bank.questions.find((q) => q.id === qId) ||
    bank.boxQuestions[Math.max(0, Math.min(2, order - 1))] ||
    bank.questions[0];

  const optionOrder = getPackageOptionOrderForQuestion(bank.bankId, question);

  const validBoxBuffs = isValidLevelBoxBuffs(assignment.boxBuffs)
    ? assignment.boxBuffs
    : undefined;
  const assignedBuff: MysteryBuffType =
    validBoxBuffs?.[blockId] ||
    validBoxBuffs?.[canonicalBlockId] ||
    bank.boxBuffs[blockId] ||
    bank.boxBuffs[canonicalBlockId] ||
    MYSTERY_BUFF_ORDER[Math.max(0, order - 1) % MYSTERY_BUFF_ORDER.length];

  return {
    blockId,
    blockOrder: order,
    blockX,
    blockY,
    question,
    optionOrder,
    assignedBuff,
  };
}

function adaptDialogueForFourQuestions(rawDialogue: string, levelNumber: number): string {
  if (levelNumber === 9) {
    return 'Selamat datang di Hutan Aurora di bawah langit cahaya hijau, biru, dan ungu. Selesaikan 4 tantangan penjaga sebelum melangkah menuju Bendera Finis!';
  }
  return rawDialogue
    .replace(/\b2 dari 3 soal\b/gi, `${NPC_PASS_SCORE_REQUIRED} dari ${NPC_QUESTIONS_PER_LEVEL} soal`)
    .replace(/\b3 soal\b/gi, `${NPC_QUESTIONS_PER_LEVEL} soal`)
    .replace(/\b3 tantangan\b/gi, `${NPC_QUESTIONS_PER_LEVEL} tantangan`)
    .replace(/\b3 pertanyaan\b/gi, `${NPC_QUESTIONS_PER_LEVEL} pertanyaan`);
}

export function getNpcExamFromAssignment(
  grade: GradeLevel,
  category: CategoryType,
  assignment: LevelQuestionAssignment
): NpcExamPayload {
  const effectiveCat = normalizeCategory(grade, category);
  const bank = getQuestionBankForLevel(assignment.levelNumber, grade, effectiveCat);
  const orderedIds = bank.npcQuestions.map((q) => q.id);

  const examQuestions = orderedIds
    .map((id) => bank.questions.find((q) => q.id === id))
    .filter((q): q is ActivityQuestion => Boolean(q));

  const blueprint =
    WORLD_LEVEL_QUIZ_BLUEPRINTS[assignment.levelNumber] || WORLD_LEVEL_QUIZ_BLUEPRINTS[1];
  const mechanism = getLevelMechanism(assignment.levelNumber, grade, effectiveCat);
  const fixedOptionOrders: Record<string, string[]> = {};
  examQuestions.forEach((q) => {
    fixedOptionOrders[q.id] = getPackageOptionOrderForQuestion(bank.bankId, q);
  });

  const resolvedNpcName =
    assignment.levelNumber === 9 ? 'Penjaga Hutan Aurora' : blueprint.npcName;
  const resolvedRoleTitle =
    assignment.levelNumber === 9 ? 'Penjaga Hutan Aurora' : blueprint.npcRoleTitle;

  return {
    npcName: resolvedNpcName,
    npcRole: `${resolvedRoleTitle} · Level ${assignment.levelNumber} · ${formatGradeCategoryLabel(grade, effectiveCat)}`,
    npcPortrait: blueprint.npcPortrait,
    openingDialogue: adaptDialogueForFourQuestions(
      blueprint.openingDialogue,
      assignment.levelNumber
    ),
    examExplanation: `Susunan Level ${assignment.levelNumber}: ${mechanism.npcRule} Jawab minimal ${NPC_PASS_SCORE_REQUIRED} dari ${examQuestions.length} soal dengan benar untuk membuka gerbang ke Bendera Finis!`,
    passScoreRequired: NPC_PASS_SCORE_REQUIRED,
    questions: examQuestions,
    optionOrders: fixedOptionOrders,
    attemptNumber: assignment.npcAttempt?.attemptNumber ?? 1,
  };
}
