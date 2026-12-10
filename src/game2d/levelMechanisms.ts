import { CategoryType, EducationStage, GradeLevel } from '../types/game';

export interface LevelMechanismSpec {
  levelNumber: number;
  name: string;
  difficultyLabel: string;
  shortRule: string;
  npcRule: string;
  requiresObservationConfirm: boolean;
  requiresSequentialBoxes: boolean;
  requiresAllBoxesBeforeNpc: boolean;
  npcTimerSeconds: number | null;
  usesTokenClues: boolean;
  usesStabilityMeter: boolean;
  usesClaimComparison: boolean;
  usesTwoLayerDecisionReason: boolean;
  usesHybridRelay: boolean;
}

const LEVEL_DIFFICULTY_LABELS: Record<number, string> = {
  1: 'Mengenal Dunia Animasi 3D (1/10)',
  2: 'Mengenal Objek & Karakter 3D (2/10)',
  3: 'Dasar Pemodelan 3D & Blender (3/10)',
  4: 'Material, Tekstur & Pewarnaan 3D (4/10)',
  5: 'Rigging & Armature Karakter 3D (5/10)',
  6: 'Teknik Dasar Animasi & Keyframe (6/10)',
  7: 'Kamera, Pencahayaan & Rendering (7/10)',
  8: 'Alur Produksi & Penerapan 3D (8/10)',
  9: 'Sintesis Aset, Rigging & Gerak (9/10)',
  10: 'Sintesis Akhir Dunia Animasi 3D (10/10)',
};

export function getLevelMechanism(
  levelNumber: number,
  _grade: GradeLevel = 'UMUM',
  _category: CategoryType = 'UMUM'
): LevelMechanismSpec {
  const safeLevel = Math.min(10, Math.max(1, Math.round(levelNumber)));
  const diffLabel = LEVEL_DIFFICULTY_LABELS[safeLevel] || `Level ${safeLevel}`;

  return {
    levelNumber: safeLevel,
    name: diffLabel,
    difficultyLabel: diffLabel,
    shortRule: `Materi Dunia Animasi 3D · ${diffLabel} · Kotak 1–3 & Ujian NPC menggunakan Pilihan Ganda (A–D).`,
    npcRule: `4 soal Pilihan Ganda (A–D) bertema ${diffLabel} (minimal 3/4 benar).`,
    requiresObservationConfirm: false,
    requiresSequentialBoxes: false,
    requiresAllBoxesBeforeNpc: false,
    npcTimerSeconds: null,
    usesTokenClues: false,
    usesStabilityMeter: false,
    usesClaimComparison: false,
    usesTwoLayerDecisionReason: false,
    usesHybridRelay: false,
  };
}

export const LEVEL_MECHANISMS: Record<number, LevelMechanismSpec> = new Proxy(
  {} as Record<number, LevelMechanismSpec>,
  {
    get(_target, prop) {
      const lvl = Number(prop);
      if (Number.isFinite(lvl) && lvl >= 1 && lvl <= 10) {
        return getLevelMechanism(lvl);
      }
      return undefined;
    },
  }
);

export function getEducationStageFromGrade(grade: GradeLevel): EducationStage {
  if (grade === 'UMUM') return 'UMUM';
  return 'SMA';
}

export function getDefaultCategoryForGrade(grade: GradeLevel, current: CategoryType): CategoryType {
  if (grade === 'UMUM') return 'UMUM';
  return current;
}

export function formatGradeLabel(grade: GradeLevel): string {
  if (grade === 'UMUM') return 'Kategori Umum';
  const stage = getEducationStageFromGrade(grade);
  return `${stage} Kelas ${grade}`;
}

export function formatGradeCategoryLabel(grade: GradeLevel, category: CategoryType): string {
  if (grade === 'UMUM') return 'Dunia Animasi 3D';
  const stage = getEducationStageFromGrade(grade);
  const catLabel = category === 'UMUM' ? 'Umum' : category;
  return `${stage} Kelas ${grade} · ${catLabel}`;
}
