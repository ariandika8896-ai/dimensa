export type EducationStage = 'SMA' | 'UMUM';

export type GradeLevel = 'X' | 'XI' | 'XII' | 'UMUM';

export type CategoryType = 'IPA' | 'IPS' | 'UMUM';

export type MysteryBuffType = 'invincibility' | 'gold_magnet' | 'speed_boost' | 'ghost_mode';

export type ActivityType =
  | 'multiple_choice'
  | 'resource_allocate'
  | 'simulation'
  | 'code_lock'
  | 'image_identify'
  | 'visual_hotspot'
  | 'true_false'
  | 'ordering';

export type MissionDifficulty = 'Pemula' | 'Menengah' | 'Tantangan';

export type MissionStatus = 'locked' | 'unlocked' | 'in_progress' | 'completed';

export type PlayableCharacterId = 'default_explorer' | 'adventurer_male' | 'researcher_female';

export type SkinTier = 'base' | 'recolor' | 'premium';

export interface ShopCharacterDef {
  id: PlayableCharacterId;
  name: string;
  genderLabel: string;
  roleLabel: string;
  description: string;
  priceGold: number;
  isDefault?: boolean;
  accentColor: string;
  defaultSkinId: string;
}

export interface ShopSkinDef {
  id: string;
  characterId: PlayableCharacterId;
  name: string;
  tier: SkinTier;
  tierLabel: string;
  description: string;
  priceXp: number;
  accentColor: string;
}

export type AppRoute =
  | 'welcome'
  | 'home'
  | 'onboarding'
  | 'dashboard'
  | 'materials'
  | 'videos'
  | 'map'
  | 'play_level'
  | 'shop'
  | 'achievements'
  | 'profile'
  | 'settings'
  | 'moderator';

export type VisualSceneTheme =
  | 'lab'
  | 'ecosystem'
  | 'earth'
  | 'society'
  | 'economy'
  | 'history'
  | 'tech'
  | 'map';

export interface VisualHotspotNode {
  id: string;
  label: string;
  detail?: string;
  x: number; // 0..360 SVG coordinate
  y: number; // 0..172 SVG coordinate
  w?: number;
  h?: number;
  badge?: string;
  isAnomaly?: boolean;
}

export interface VisualHotspotScene {
  title: string;
  subtitle?: string;
  theme: VisualSceneTheme;
  mode: 'find_object' | 'spot_error' | 'identify_part';
  hotspots: VisualHotspotNode[];
  correctHotspotId: string;
}

export interface SimulationOption {
  id: string;
  label: string;
  impactSummary: string;
  metricsDelta: {
    knowledge: number;
    stability: number;
    sustainability: number;
  };
  isOptimal: boolean;
  explanation: string;
}

export interface ResourceAllocationSector {
  id: string;
  label: string;
  description: string;
  minUnits: number;
  maxUnits: number;
  targetUnits: number;
}

export type CyberDiagramKey =
  | 'animasi_2d_3d'
  | 'karakter_wireframe'
  | 'modeling_blender'
  | 'material_tekstur'
  | 'rigging_armature'
  | 'teknik_animasi_keyframe'
  | 'kamera_lighting_render'
  | 'proses_penerapan_3d';

export interface ActivityQuestion {
  id: string;
  type: ActivityType;
  prompt: string;
  context?: string;
  instruction: string;
  // For multiple_choice and image_identify
  options?: string[];
  correctIndex?: number;
  // For true_false
  correctBoolean?: boolean;
  // For ordering (Susun Kata atau Frasa)
  correctOrder?: string[];
  orderingVariant?: 'words';
  // For visual_hotspot (Visual Discovery / Click-to-Identify)
  visualScene?: VisualHotspotScene;
  // For code_lock (Teka-Teki Kode Kombinasi)
  codeClues?: string[];
  codeLength?: number;
  codeCharset?: string[];
  correctCode?: string;
  // For image_identify (Interpretasi Diagram dan Informasi Visual)
  visualKey?: string;
  visualCaption?: string;
  visualDiagram?: {
    title: string;
    subtitle?: string;
    flowLabel?: string;
    nodes: { label: string; detail?: string; highlight?: boolean }[];
  };
  // Optional rich interactive cybersecurity diagram embedded above the question
  cyberDiagramKey?: CyberDiagramKey;
  cyberDiagramTitle?: string;
  // For simulation (Pengambilan Keputusan Berbasis Skenario)
  simulationMeters?: {
    knowledge: number;
    stability: number;
    sustainability: number;
  };
  simulationOptions?: SimulationOption[];
  // For resource_allocate (Simulasi Alokasi Sumber Daya)
  resourceBudget?: number;
  resourceUnit?: string;
  resourceStep?: number;
  resourceConstraints?: string[];
  allocationSectors?: ResourceAllocationSector[];
  explanation: string;
  reference?: string;
  educationStage?: EducationStage;
  subjectGroup?: string;
  subjectName?: string;
  curriculumGrade?: 'X' | 'XI' | 'XII';
  curriculumFase?: 'Fase E' | 'Fase F';
  materiId?: string;
  materiTitle?: string;
  submateri?: string;
  learningObjective?: string;
  difficultyLevel?: 'Mudah' | 'Sedang' | 'Menantang';
  levelNumber?: number;
  questionNumber?: number;
  slotLocation?:
    | 'Quiz Box 1'
    | 'Quiz Box 2'
    | 'Quiz Box 3'
    | 'NPC Penjaga 1'
    | 'NPC Penjaga 2'
    | 'NPC Penjaga 3'
    | 'NPC Penjaga 4';
  levelMechanism?: number;
  mechanismName?: string;
  clueText?: string;
  modeTag?: string;
  xpReward: number;
  pointsReward: number;
}

export type CurriculumGrade = 'X' | 'XI' | 'XII';
export type CurriculumFase = 'Fase E' | 'Fase F';
export type QuestionDifficulty = 'Mudah' | 'Sedang' | 'Menantang';
export type QuestionFocusType = 'Pemahaman Konsep' | 'Penerapan' | 'Analisis Kasus';

export interface CyberSubchapter {
  id: string;
  title: string;
  content: string[];
  keyTakeaway: string;
}

export interface CyberDailyExample {
  title: string;
  scenario: string;
  lesson: string;
}

export interface CyberCaseStudy {
  title: string;
  actor: string;
  situation: string;
  risks: string[];
  safeSteps: string[];
  reflectionQuestion: string;
}

export interface CyberGlossaryTerm {
  term: string;
  definition: string;
}

export interface CyberPracticeItem {
  id: string;
  prompt: string;
  hint: string;
  sampleAnswer: string;
}

export interface ChapterQuizQuestion {
  id: string;
  grade: CurriculumGrade;
  fase: CurriculumFase;
  materiId: string;
  materiTitle: string;
  submateri: string;
  learningObjective: string;
  difficulty: QuestionDifficulty;
  focusType: QuestionFocusType;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface CyberReference {
  title: string;
  source: string;
  note: string;
}

export interface CyberChapter {
  id: string;
  grade: CurriculumGrade;
  fase: CurriculumFase;
  chapterNumber: number;
  title: string;
  shortDescription: string;
  learningObjectives: string[];
  relevantCp: string[];
  curriculumNote: string;
  fullExplanation: string[];
  subchapters: CyberSubchapter[];
  dailyExamples: CyberDailyExample[];
  caseStudy: CyberCaseStudy;
  summary: string[];
  glossary: CyberGlossaryTerm[];
  practiceExercises: CyberPracticeItem[];
  evaluationQuiz: ChapterQuizQuestion[];
  references: CyberReference[];
  diagramKey?: CyberDiagramKey;
  estimatedMinutes: number;
}

export interface ChapterQuizAttempt {
  chapterId: string;
  correctCount: number;
  totalCount: number;
  scorePercent: number;
  bestScorePercent: number;
  passed: boolean;
  xpEarned: number;
  goldEarned: number;
  completedAt: string;
  attempts: number;
}

export interface Mission {
  id: string;
  grade: GradeLevel;
  category: CategoryType;
  levelOrder: number;
  regionName: string;
  title: string;
  description: string;
  learningObjective: string;
  difficulty: MissionDifficulty;
  challengeFocus: string;
  mapPosition: { x: number; y: number };
  rewardXp: number;
  rewardPoints: number;
  badgeRewardId?: string;
  prerequisiteMissionId?: string;
  activities: ActivityQuestion[];
}

export interface LearningMaterial {
  id: string;
  grade: GradeLevel;
  category: CategoryType;
  subjectTag: string;
  title: string;
  summary: string;
  keyPoints: string[];
  realLifeExample: string;
  diagramTitle: string;
  diagramNodes: { label: string; value: string; note: string }[];
  quickCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  xpBonus: number;
}

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  criteriaText: string;
  tier: 'Perunggu' | 'Perak' | 'Emas' | 'Siber';
  iconKey: 'compass' | 'shield' | 'cpu' | 'award' | 'flame' | 'book' | 'target' | 'star' | 'play';
  category?: 'Permainan' | 'Belajar';
}

export interface DailyChallengeTemplate {
  id: string;
  title: string;
  description: string;
  type: 'complete_mission' | 'answer_correct' | 'study_material' | 'complete_simulation';
  targetCount: number;
  rewardXp: number;
  rewardPoints: number;
}

export interface DailyProgressState {
  dateKey: string;
  missionsCompletedToday: number;
  correctAnswersToday: number;
  materialsStudiedToday: number;
  simulationsCompletedToday: number;
  claimedIds: string[];
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  title: string;
  detail: string;
  xpEarned: number;
  pointsEarned: number;
  kind: 'mission' | 'material' | 'video' | 'daily' | 'badge' | 'level_up' | 'world2d' | 'shop';
}

export interface MissionPlayResult {
  missionId: string;
  missionTitle: string;
  passed: boolean;
  scorePercent: number;
  correctCount: number;
  wrongCount: number;
  xpEarned: number;
  pointsEarned: number;
  unlockedBadgeIds: string[];
  leveledUpTo?: number;
  reviewItems: {
    questionId: string;
    prompt: string;
    type: ActivityType;
    isCorrect: boolean;
    explanation: string;
    userSummary: string;
    correctSummary: string;
  }[];
}

export interface GameSettings {
  musicEnabled: boolean;
  musicUserSet?: boolean;
  sfxEnabled: boolean;
  volume: number; // 0 to 100
  muted?: boolean;
  animationsEnabled: boolean;
  showTouchControls?: 'auto' | 'always' | 'off';
}

export interface LevelQuestionAnswer {
  questionId: string;
  isCorrect: boolean;
  userSummary: string;
  answeredAt: string;
}

export interface NpcAttemptQuestionRecord {
  questionId: string;
  questionPrompt: string;
  isCorrect: boolean;
  userSummary: string;
  correctSummary: string;
  explanation: string;
  xpEarned: number;
  pointsEarned: number;
}

export interface NpcActiveAttemptState {
  attemptNumber: number;
  questionOrder: string[];
  optionOrders: Record<string, string[]>;
  currentIndex: number;
  answers: Record<string, NpcAttemptQuestionRecord>;
}

export interface NpcAttemptHistoryEntry {
  attemptNumber: number;
  passed: boolean;
  correctCount: number;
  totalCount: number;
  timestamp: string;
}

export interface LevelCompletionRecord {
  goldEarned: number;
  xpEarned: number;
  bonusGold: number;
  bonusXp: number;
  coinsCollected: number;
  totalCoinsInLevel: number;
  mysteryBoxesCompleted: number;
  totalMysteryBoxes?: number;
  mysteryCorrectCount: number;
  npcCorrectCount: number;
  totalQuestionsCorrect: number;
  totalQuestionsInLevel?: number;
  npcAttemptCount: number;
  livesRemaining: number;
  elapsedSeconds: number;
  unlockedBadgeIds: string[];
  unlockedNextLevel: boolean;
  starsEarned?: number;
  starGoldEarned?: number;
  completedAt: string;
}

export interface LevelQuestionAssignment {
  accountId: string;
  grade: GradeLevel;
  category: CategoryType;
  levelNumber: number;
  bankId: string;
  shuffledQuestionIds: string[];
  boxAssignments: Record<string, string>;
  boxOptionOrders?: Record<string, string[]>;
  boxBuffs?: Record<string, MysteryBuffType>;
  npcQuestionIds: string[];
  answers: Record<string, LevelQuestionAnswer>;
  completedBoxes: string[];
  collectedCoinIds: string[];
  livesRemaining: number;
  livesLost: number;
  elapsedSeconds: number;
  lastSafePos?: { x: number; y: number };
  npcAttempt: NpcActiveAttemptState;
  npcAttemptHistory: NpcAttemptHistoryEntry[];
  npcPassed: boolean;
  gateOpened: boolean;
  flagRaised: boolean;
  rewardGranted: boolean;
  tokenClues?: number;
  completionSummary?: LevelCompletionRecord;
  completed: boolean;
  runCount: number;
  shuffleVersion?: number;
}

export interface PlayerProfile {
  schemaVersion: number;
  id: string;
  nickname: string;
  avatarId: string;
  stage?: EducationStage;
  grade: GradeLevel;
  category: CategoryType;
  xp: number;
  lifetimeXp?: number;
  level: number;
  points: number;
  gold: number;
  coins: number;
  worldCompletions: number;
  worldBestCoins: number;
  unlockedWorldLevel: number;
  completedWorldLevels: number[];
  bestLevelStars?: Record<number, number>;
  levelQuestionStates: Record<string, LevelQuestionAssignment>;
  completedMissionIds: string[];
  inProgressMissionIds: string[];
  studiedMaterialIds: string[];
  materialVisitedSlides?: number[];
  materialXpAwarded?: number;
  materialLastSlideNumber?: number;
  chapterQuizResults?: Record<string, ChapterQuizAttempt>;
  activeCurriculumGrade?: CurriculumGrade;
  watchedVideoIds?: string[];
  unlockedBadgeIds: string[];
  badgeUnlockedDates?: Record<string, string>;
  winsCount: number;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  streakDays: number;
  lastActiveDate: string;
  dailyProgress: DailyProgressState;
  activityHistory: ActivityLog[];
  ownedCharacterIds?: PlayableCharacterId[];
  ownedSkinIds?: string[];
  equippedCharacterId?: PlayableCharacterId;
  equippedSkins?: Partial<Record<PlayableCharacterId, string>>;
  createdAt: string;
  updatedAt: string;
}

export interface LiveQuizSession {
  accountId: string;
  nickname: string;
  grade: GradeLevel;
  category: CategoryType;
  levelNumber: number;
  bankId: string;
  mode: 'idle' | 'exploring' | 'mystery_box' | 'npc_exam';
  blockId?: string;
  blockOrder?: number;
  questionIndex?: number;
  questionId?: string;
  questionType?: ActivityType;
  questionPrompt?: string;
  options?: string[];
  correctIndex?: number;
  correctSummary?: string;
  selectedOptionIndex?: number;
  selectedSummary?: string;
  submitted?: boolean;
  isCorrect?: boolean;
  attemptNumber?: number;
  updatedAt: string;
}

export interface QuestionPackageShuffleRecord {
  bankId: string;
  shuffleVersion: number;
  packageSignature: string;
  questionIdsOrder: string[];
  optionOrdersByQuestionId: Record<string, string[]>;
  boxBuffs?: Record<string, MysteryBuffType>;
  createdAt: string;
}


