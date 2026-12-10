import type {
  ActivityQuestion,
  ActivityType,
  CategoryType,
  EducationStage,
  GradeLevel,
  VisualSceneTheme,
} from '../types/game.ts';

export const BOX1_BOX2_FORMAT = 'multiple_choice' as const;

export const SEVEN_INTERACTIVE_FORMATS = [
  'resource_allocate',
  'simulation',
  'code_lock',
  'image_identify',
  'visual_hotspot',
  'true_false',
  'ordering',
] as const satisfies readonly ActivityType[];

export type InteractiveQuizFormat = (typeof SEVEN_INTERACTIVE_FORMATS)[number];

export const ALL_QUIZ_FORMATS = [
  'multiple_choice',
  ...SEVEN_INTERACTIVE_FORMATS,
] as const satisfies readonly ActivityType[];

export type AllowedQuizFormat = (typeof ALL_QUIZ_FORMATS)[number];

export const FORMAT_LABELS: Record<AllowedQuizFormat, string> = {
  multiple_choice: 'Pilihan Ganda',
  resource_allocate: 'Simulasi Alokasi Sumber Daya',
  simulation: 'Pengambilan Keputusan Berbasis Skenario',
  code_lock: 'Teka-Teki Kode Kombinasi',
  image_identify: 'Interpretasi Diagram dan Informasi Visual',
  visual_hotspot: 'Visual Discovery / Click-to-Identify',
  true_false: 'Kuis Benar atau Salah',
  ordering: 'Susun Kata atau Frasa',
};

export const TWENTY_LEARNING_CATEGORIES = [
  'Pengetahuan Umum',
  'Sejarah',
  'Geografi',
  'Sains',
  'Teknologi',
  'Olahraga',
  'Kesehatan',
  'Lingkungan Hidup',
  'Bahasa Indonesia',
  'Bahasa Inggris',
  'Matematika Dasar',
  'Budaya Indonesia',
  'Seni dan Musik',
  'Dunia Hewan',
  'Teka-Teki Logika',
  'Pendidikan Kewarganegaraan',
  'Keselamatan Lalu Lintas',
  'Literasi Digital',
  'Ekonomi Dasar',
  'Pengetahuan Sosial',
] as const;

export type LearningCategoryTitle = (typeof TWENTY_LEARNING_CATEGORIES)[number];

export type TrackKey =
  | 'X_IPA'
  | 'X_IPS'
  | 'X_UMUM'
  | 'XI_IPA'
  | 'XI_IPS'
  | 'XI_UMUM'
  | 'XII_IPA'
  | 'XII_IPS'
  | 'XII_UMUM'
  | 'UMUM_UMUM';

export const ALL_TRACK_KEYS: readonly TrackKey[] = [
  'X_IPA',
  'X_IPS',
  'X_UMUM',
  'XI_IPA',
  'XI_IPS',
  'XI_UMUM',
  'XII_IPA',
  'XII_IPS',
  'XII_UMUM',
  'UMUM_UMUM',
];

export function getTrackKey(grade: GradeLevel, category: CategoryType): TrackKey {
  if (grade === 'UMUM') return 'UMUM_UMUM';
  const safeCat: CategoryType =
    category === 'IPA' || category === 'IPS' ? category : 'UMUM';
  return `${grade}_${safeCat}` as TrackKey;
}

export function parseTrackKey(trackKey: TrackKey): {
  grade: GradeLevel;
  category: CategoryType;
} {
  if (trackKey === 'UMUM_UMUM') return { grade: 'UMUM', category: 'UMUM' };
  const [grade, category] = trackKey.split('_') as [
    Exclude<GradeLevel, 'UMUM'>,
    CategoryType,
  ];
  return { grade, category };
}

export interface LevelConceptPool {
  box1Mc: ActivityQuestion;
  box2Mc: ActivityQuestion;
  resource_allocate: ActivityQuestion;
  simulation: ActivityQuestion;
  code_lock: ActivityQuestion;
  image_identify: ActivityQuestion;
  visual_hotspot: ActivityQuestion;
  true_false: ActivityQuestion;
  ordering: ActivityQuestion;
}

export type TrackQuestionPool = Record<number, LevelConceptPool>;

export type CompactMcSpec = [
  subjectName: LearningCategoryTitle,
  prompt: string,
  options: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  explanation: string,
  reference?: string,
];

export type CompactResourceSpec = [
  subjectName: LearningCategoryTitle,
  context: string,
  prompt: string,
  budget: number,
  unit: string,
  step: number,
  constraints: string[],
  sectors: [label: string, description: string, minUnits: number, maxUnits: number, targetUnits: number][],
  explanation: string,
  reference?: string,
];

export type CompactSimulationSpec = [
  subjectName: LearningCategoryTitle,
  context: string,
  prompt: string,
  meters: [knowledge: number, stability: number, sustainability: number],
  options: [
    label: string,
    impactSummary: string,
    delta: [knowledge: number, stability: number, sustainability: number],
    isOptimal: boolean,
    explanation: string,
  ][],
  explanation: string,
  reference?: string,
];

export type CompactCodeSpec = [
  subjectName: LearningCategoryTitle,
  prompt: string,
  clues: [string, string, string],
  correctCode: string,
  explanation: string,
  reference?: string,
];

export type CompactDiagramSpec = [
  subjectName: LearningCategoryTitle,
  prompt: string,
  diagramTitle: string,
  diagramSubtitle: string,
  nodes: [label: string, detail: string, highlight?: boolean][],
  flowLabel: string,
  options: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  explanation: string,
  reference?: string,
];

export type CompactHotspotSpec = [
  subjectName: LearningCategoryTitle,
  prompt: string,
  title: string,
  subtitle: string,
  theme: VisualSceneTheme,
  mode: 'find_object' | 'spot_error' | 'identify_part',
  zones: [
    [label: string, detail: string],
    [label: string, detail: string],
    [label: string, detail: string],
    [label: string, detail: string],
  ],
  correctIdx: 0 | 1 | 2 | 3,
  explanation: string,
  reference?: string,
];

export type CompactTfSpec = [
  subjectName: LearningCategoryTitle,
  prompt: string,
  correctBoolean: boolean,
  explanation: string,
  reference?: string,
];

export type CompactWordOrderSpec = [
  subjectName: LearningCategoryTitle,
  prompt: string,
  words: string[],
  explanation: string,
  reference?: string,
];

export interface CompactLevelPoolSpec {
  levelNumber: number;
  box1Mc: CompactMcSpec;
  box2Mc: CompactMcSpec;
  resource_allocate: CompactResourceSpec;
  simulation: CompactSimulationSpec;
  code_lock: CompactCodeSpec;
  image_identify: CompactDiagramSpec;
  visual_hotspot: CompactHotspotSpec;
  true_false: CompactTfSpec;
  ordering: CompactWordOrderSpec;
}

const CANONICAL_HOTSPOT_COORDS: readonly { x: number; y: number; w: number; h: number }[] = [
  { x: 16, y: 42, w: 156, h: 56 },
  { x: 188, y: 42, w: 156, h: 56 },
  { x: 16, y: 106, w: 156, h: 56 },
  { x: 188, y: 106, w: 156, h: 56 },
];

function getStageAndGroup(grade: GradeLevel, category: CategoryType): {
  stage: EducationStage;
  subjectGroup: string;
} {
  if (grade === 'UMUM') {
    return { stage: 'UMUM', subjectGroup: 'Umum Terpadu' };
  }
  const catLabel = category === 'UMUM' ? 'Umum' : category;
  return { stage: 'SMA', subjectGroup: `SMA Kelas ${grade} ${catLabel}` };
}

function defaultRefForTrack(grade: GradeLevel, subjectName: LearningCategoryTitle): string {
  if (grade === 'UMUM') {
    return `Ensiklopedia Pengetahuan Umum: ${subjectName}`;
  }
  return `Kurikulum SMA Kelas ${grade}: ${subjectName}`;
}

export function compileTrackPool(
  trackKey: TrackKey,
  specs: CompactLevelPoolSpec[]
): TrackQuestionPool {
  const { grade, category } = parseTrackKey(trackKey);
  const { stage, subjectGroup } = getStageAndGroup(grade, category);
  const prefix = trackKey.toLowerCase();
  const pool: TrackQuestionPool = {};

  for (const spec of specs) {
    const lvl = spec.levelNumber;
    const baseXp = 35 + lvl * 5;
    const basePts = 45 + lvl * 6;

    const buildMc = (idSuffix: string, mc: CompactMcSpec): ActivityQuestion => ({
      id: `${prefix}_l${lvl}_${idSuffix}`,
      type: 'multiple_choice',
      educationStage: stage,
      subjectGroup,
      subjectName: mc[0],
      levelNumber: lvl,
      modeTag: FORMAT_LABELS.multiple_choice,
      instruction: 'Pilih satu jawaban yang paling tepat (A–D).',
      prompt: mc[1],
      options: [...mc[2]],
      correctIndex: mc[3],
      explanation: mc[4],
      reference: mc[5] || defaultRefForTrack(grade, mc[0]),
      xpReward: baseXp,
      pointsReward: basePts,
    });

    const rSpec = spec.resource_allocate;
    const resourceQ: ActivityQuestion = {
      id: `${prefix}_l${lvl}_res`,
      type: 'resource_allocate',
      educationStage: stage,
      subjectGroup,
      subjectName: rSpec[0],
      levelNumber: lvl,
      modeTag: FORMAT_LABELS.resource_allocate,
      context: rSpec[1],
      instruction: `Atur alokasi tiap sektor hingga tepat berjumlah ${rSpec[3]} ${rSpec[4]} sesuai syarat strategis.`,
      prompt: rSpec[2],
      resourceBudget: rSpec[3],
      resourceUnit: rSpec[4],
      resourceStep: rSpec[5],
      resourceConstraints: [...rSpec[6]],
      allocationSectors: rSpec[7].map(([label, description, minUnits, maxUnits, targetUnits], idx) => ({
        id: `${prefix}_l${lvl}_sec_${idx}`,
        label,
        description,
        minUnits,
        maxUnits,
        targetUnits,
      })),
      explanation: rSpec[8],
      reference: rSpec[9] || defaultRefForTrack(grade, rSpec[0]),
      xpReward: baseXp + 10,
      pointsReward: basePts + 12,
    };

    const sSpec = spec.simulation;
    const simulationQ: ActivityQuestion = {
      id: `${prefix}_l${lvl}_sim`,
      type: 'simulation',
      educationStage: stage,
      subjectGroup,
      subjectName: sSpec[0],
      levelNumber: lvl,
      modeTag: FORMAT_LABELS.simulation,
      context: sSpec[1],
      instruction: 'Analisis kondisi skenario, lalu pilih keputusan yang paling optimal dan berkelanjutan.',
      prompt: sSpec[2],
      simulationMeters: {
        knowledge: sSpec[3][0],
        stability: sSpec[3][1],
        sustainability: sSpec[3][2],
      },
      simulationOptions: sSpec[4].map(([label, impactSummary, delta, isOptimal, expl], idx) => ({
        id: `${prefix}_l${lvl}_simopt_${idx}`,
        label,
        impactSummary,
        metricsDelta: {
          knowledge: delta[0],
          stability: delta[1],
          sustainability: delta[2],
        },
        isOptimal,
        explanation: expl,
      })),
      explanation: sSpec[5],
      reference: sSpec[6] || defaultRefForTrack(grade, sSpec[0]),
      xpReward: baseXp + 10,
      pointsReward: basePts + 12,
    };

    const cSpec = spec.code_lock;
    const codeQ: ActivityQuestion = {
      id: `${prefix}_l${lvl}_code`,
      type: 'code_lock',
      educationStage: stage,
      subjectGroup,
      subjectName: cSpec[0],
      levelNumber: lvl,
      modeTag: FORMAT_LABELS.code_lock,
      instruction: `Pecahkan ${cSpec[2].length} petunjuk deduksi berikut dan atur panel angka kombinasi yang tepat.`,
      prompt: cSpec[1],
      codeClues: [...cSpec[2]],
      codeLength: cSpec[3].length,
      codeCharset: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
      correctCode: cSpec[3],
      explanation: cSpec[4],
      reference: cSpec[5] || defaultRefForTrack(grade, cSpec[0]),
      xpReward: baseXp + 10,
      pointsReward: basePts + 12,
    };

    const dSpec = spec.image_identify;
    const diagramQ: ActivityQuestion = {
      id: `${prefix}_l${lvl}_diag`,
      type: 'image_identify',
      educationStage: stage,
      subjectGroup,
      subjectName: dSpec[0],
      levelNumber: lvl,
      modeTag: FORMAT_LABELS.image_identify,
      instruction: 'Amati diagram dan informasi visual di atas, lalu pilih interpretasi yang paling tepat.',
      prompt: dSpec[1],
      visualDiagram: {
        title: dSpec[2],
        subtitle: dSpec[3],
        nodes: dSpec[4].map(([label, detail, highlight]) => ({
          label,
          detail,
          highlight: Boolean(highlight),
        })),
        flowLabel: dSpec[5],
      },
      options: [...dSpec[6]],
      correctIndex: dSpec[7],
      explanation: dSpec[8],
      reference: dSpec[9] || defaultRefForTrack(grade, dSpec[0]),
      xpReward: baseXp + 8,
      pointsReward: basePts + 10,
    };

    const vSpec = spec.visual_hotspot;
    const correctHotspotId = `${prefix}_l${lvl}_hs_${vSpec[7]}`;
    const hotspotQ: ActivityQuestion = {
      id: `${prefix}_l${lvl}_vis`,
      type: 'visual_hotspot',
      educationStage: stage,
      subjectGroup,
      subjectName: vSpec[0],
      levelNumber: lvl,
      modeTag: FORMAT_LABELS.visual_hotspot,
      instruction: 'Klik langsung satu zona yang tepat di dalam panel visual interaktif di bawah ini.',
      prompt: vSpec[1],
      visualScene: {
        title: vSpec[2],
        subtitle: vSpec[3],
        theme: vSpec[4],
        mode: vSpec[5],
        hotspots: vSpec[6].map(([label, detail], idx) => {
          const coord = CANONICAL_HOTSPOT_COORDS[idx] || CANONICAL_HOTSPOT_COORDS[0];
          return {
            id: `${prefix}_l${lvl}_hs_${idx}`,
            label,
            detail,
            x: coord.x,
            y: coord.y,
            w: coord.w,
            h: coord.h,
          };
        }),
        correctHotspotId,
      },
      explanation: vSpec[8],
      reference: vSpec[9] || defaultRefForTrack(grade, vSpec[0]),
      xpReward: baseXp + 8,
      pointsReward: basePts + 10,
    };

    const tfSpec = spec.true_false;
    const tfQ: ActivityQuestion = {
      id: `${prefix}_l${lvl}_tf`,
      type: 'true_false',
      educationStage: stage,
      subjectGroup,
      subjectName: tfSpec[0],
      levelNumber: lvl,
      modeTag: FORMAT_LABELS.true_false,
      instruction: 'Tentukan apakah pernyataan berikut BENAR atau SALAH.',
      prompt: tfSpec[1],
      correctBoolean: tfSpec[2],
      explanation: tfSpec[3],
      reference: tfSpec[4] || defaultRefForTrack(grade, tfSpec[0]),
      xpReward: baseXp,
      pointsReward: basePts,
    };

    const oSpec = spec.ordering;
    const orderQ: ActivityQuestion = {
      id: `${prefix}_l${lvl}_order`,
      type: 'ordering',
      orderingVariant: 'words',
      educationStage: stage,
      subjectGroup,
      subjectName: oSpec[0],
      levelNumber: lvl,
      modeTag: FORMAT_LABELS.ordering,
      instruction: 'Klik potongan kata/frasa secara berurutan agar membentuk kalimat atau konsep yang tepat.',
      prompt: oSpec[1],
      correctOrder: [...oSpec[2]],
      explanation: oSpec[3],
      reference: oSpec[4] || defaultRefForTrack(grade, oSpec[0]),
      xpReward: baseXp + 6,
      pointsReward: basePts + 8,
    };

    pool[lvl] = {
      box1Mc: buildMc('mc1', spec.box1Mc),
      box2Mc: buildMc('mc2', spec.box2Mc),
      resource_allocate: resourceQ,
      simulation: simulationQ,
      code_lock: codeQ,
      image_identify: diagramQ,
      visual_hotspot: hotspotQ,
      true_false: tfQ,
      ordering: orderQ,
    };
  }

  return pool;
}
