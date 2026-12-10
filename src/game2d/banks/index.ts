import { ActivityQuestion, CategoryType, GradeLevel } from '../../types/game';
import {
  CYBER_SECURITY_LEVEL_QUESTIONS,
  getSlideLinkedLevelQuestions,
  validateSlideQuestionAlignment,
} from './cyberSecurityBank';
import {
  ALL_TRACK_KEYS,
  type TrackKey,
} from '../quizConcepts';

export interface KnockBankLevelBundle {
  bankId: string;
  boxQuestions: ActivityQuestion[];
  npcQuestions: ActivityQuestion[];
}

export interface BankTrackDescriptor {
  grade: GradeLevel;
  category: CategoryType;
  label: string;
  trackKey: TrackKey;
}

export const ALL_BANK_TRACKS: BankTrackDescriptor[] = [
  { grade: 'X', category: 'IPA', label: 'Dunia Animasi 3D (Terpadu)', trackKey: 'X_IPA' },
  { grade: 'X', category: 'IPS', label: 'Dunia Animasi 3D (Terpadu)', trackKey: 'X_IPS' },
  { grade: 'X', category: 'UMUM', label: 'Dunia Animasi 3D (Terpadu)', trackKey: 'X_UMUM' },
  { grade: 'XI', category: 'IPA', label: 'Dunia Animasi 3D (Terpadu)', trackKey: 'XI_IPA' },
  { grade: 'XI', category: 'IPS', label: 'Dunia Animasi 3D (Terpadu)', trackKey: 'XI_IPS' },
  { grade: 'XI', category: 'UMUM', label: 'Dunia Animasi 3D (Terpadu)', trackKey: 'XI_UMUM' },
  { grade: 'XII', category: 'IPA', label: 'Dunia Animasi 3D (Terpadu)', trackKey: 'XII_IPA' },
  { grade: 'XII', category: 'IPS', label: 'Dunia Animasi 3D (Terpadu)', trackKey: 'XII_IPS' },
  { grade: 'XII', category: 'UMUM', label: 'Dunia Animasi 3D (Terpadu)', trackKey: 'XII_UMUM' },
  { grade: 'UMUM', category: 'UMUM', label: 'Dunia Animasi 3D (8 Slide)', trackKey: 'UMUM_UMUM' },
];

export function resolveKnockQuestionBank(
  levelNumber: number,
  grade: GradeLevel,
  category: CategoryType
): KnockBankLevelBundle {
  const safeLevel = Math.min(10, Math.max(1, Math.round(levelNumber)));
  const questions = getSlideLinkedLevelQuestions(safeLevel, grade);
  return {
    bankId: `${grade}_${category}_l${safeLevel}`.toLowerCase(),
    boxQuestions: questions.slice(0, 3),
    npcQuestions: questions.slice(3, 7),
  };
}

export interface SynchronizedBankAuditReport {
  totalTracks: number;
  totalQuestions: number;
  duplicateIds: string[];
  duplicatePromptsGlobally: string[];
  tracksMissingCategories: Record<string, string[]>;
  invalidQuestions: string[];
}

export function auditAllKnockBanks(): SynchronizedBankAuditReport {
  const seenIds = new Set<string>();
  const seenPrompts = new Map<string, string>();
  const duplicateIds: string[] = [];
  const duplicatePromptsGlobally: string[] = [];
  const tracksMissingCategories: Record<string, string[]> = {};
  const invalidQuestions: string[] = [];
  let totalQuestions = 0;

  for (let lvl = 1; lvl <= 10; lvl += 1) {
    const questions = CYBER_SECURITY_LEVEL_QUESTIONS[lvl] || [];
    if (questions.length !== 7) {
      invalidQuestions.push(`Level ${lvl}: expected 7 questions, found ${questions.length}`);
    }
    for (const q of questions) {
      totalQuestions += 1;
      if (seenIds.has(q.id)) duplicateIds.push(q.id);
      seenIds.add(q.id);

      const norm = q.prompt.trim().toLowerCase();
      const prev = seenPrompts.get(norm);
      if (prev) {
        duplicatePromptsGlobally.push(`${q.id} duplicates ${prev}`);
      } else {
        seenPrompts.set(norm, q.id);
      }

      if (!q.explanation?.trim() || !q.reference?.trim() || !q.materiId?.trim()) {
        invalidQuestions.push(`${q.id}: missing explanation, reference, or materiId`);
      }
      if (q.type !== 'multiple_choice' || (q.options?.length ?? 0) !== 4) {
        invalidQuestions.push(`${q.id}: expected multiple_choice with 4 options`);
      }
      if (typeof q.correctIndex !== 'number' || q.correctIndex < 0 || q.correctIndex > 3) {
        invalidQuestions.push(`${q.id}: invalid correctIndex`);
      }
    }
  }

  const slideAlignment = validateSlideQuestionAlignment();
  for (const err of slideAlignment.errors) {
    invalidQuestions.push(err);
  }

  return {
    totalTracks: ALL_TRACK_KEYS.length,
    totalQuestions,
    duplicateIds,
    duplicatePromptsGlobally,
    tracksMissingCategories,
    invalidQuestions,
  };
}
