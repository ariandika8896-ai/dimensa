import { BadgeDefinition, PlayerProfile } from '../types/game';

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'level_conqueror',
    name: 'Level Conqueror',
    description: 'Berhasil membuka dan melewati gerbang akhir untuk menuntaskan level.',
    criteriaText: 'Selesaikan minimal 1 level Peta Dunia',
    tier: 'Perunggu',
    iconKey: 'compass',
  },
  {
    id: 'perfect_knowledge',
    name: 'Perfect Knowledge',
    description: 'Menjawab seluruh soal Kotak Kuis dan ujian NPC dengan benar pada percobaan yang berhasil.',
    criteriaText: '7/7 jawaban benar dalam 1 level',
    tier: 'Emas',
    iconKey: 'award',
  },
  {
    id: 'treasure_hunter',
    name: 'Treasure Hunter',
    description: 'Berhasil mengumpulkan seluruh harta Gold yang tersebar di sepanjang level.',
    criteriaText: 'Kumpulkan semua item Gold pada 1 level',
    tier: 'Emas',
    iconKey: 'star',
  },
  {
    id: 'survivor',
    name: 'Survivor',
    description: 'Menyelesaikan petualangan level melewati gerbang akhir tanpa kehilangan satu nyawa pun.',
    criteriaText: 'Finis dengan 3/3 nyawa utuh',
    tier: 'Perak',
    iconKey: 'shield',
  },
  {
    id: 'coin_hunter',
    name: 'Pemburu Harta Emas',
    description: 'Mengumpulkan minimal 100 Gold di petualangan peta dunia.',
    criteriaText: 'Kumpulkan 100 Gold total',
    tier: 'Perunggu',
    iconKey: 'compass',
  },
  {
    id: 'gate_conqueror',
    name: 'Penakluk Gerbang Astra',
    description: 'Lulus ujian NPC penjaga gerbang dan melewati gerbang besar.',
    criteriaText: 'Lulus ujian NPC & finis Peta Dunia',
    tier: 'Perak',
    iconKey: 'shield',
  },
  {
    id: 'streak_3',
    name: 'Konsistensi Petualang',
    description: 'Aktif belajar dan bermain secara konsisten.',
    criteriaText: 'Capai streak 3 hari atau lebih',
    tier: 'Perak',
    iconKey: 'flame',
  },
  {
    id: 'diligent_learner',
    name: 'Pembelajar Tangguh',
    description: 'Berhasil menyelesaikan minimal 7 pertanyaan dari Kotak Kuis dan ujian NPC.',
    criteriaText: 'Jawab minimal 7 soal tantangan',
    tier: 'Perunggu',
    iconKey: 'book',
  },
  {
    id: 'daily_challenger',
    name: 'Penuntas Tantangan',
    description: 'Berhasil mengklaim hadiah dari Tantangan Harian.',
    criteriaText: 'Klaim 1 Tantangan Harian',
    tier: 'Perak',
    iconKey: 'target',
  },
  {
    id: 'point_collector',
    name: 'Kolektor Akademi',
    description: 'Mengumpulkan total 500 poin pengetahuan atau lebih.',
    criteriaText: 'Kumpulkan 500 poin',
    tier: 'Siber',
    iconKey: 'cpu',
  },
  {
    id: 'cyber_knowledge',
    name: '3D Explorer',
    description: 'Membaca dan menyelesaikan seluruh 8 slide materi Mengenal Dunia Animasi Tiga Dimensi (3D) (100 XP otomatis).',
    criteriaText: 'Selesaikan 8 slide materi',
    tier: 'Siber',
    iconKey: 'book',
    category: 'Belajar',
  },
  {
    id: 'digital_viewer',
    name: 'Digital Viewer',
    description: 'Menonton video pembelajaran hingga selesai dan meraih +80 XP.',
    criteriaText: 'Tonton video hingga selesai',
    tier: 'Siber',
    iconKey: 'play',
    category: 'Belajar',
  },
];

export interface BadgeEvalContext {
  latestScorePercent?: number;
  completedSimulation?: boolean;
  levelCompleted?: {
    perfectKnowledge: boolean;
    allCoinsCollected: boolean;
    noLivesLost: boolean;
  };
}

export function evaluateUnlockedBadges(
  profile: PlayerProfile,
  extraContext?: BadgeEvalContext
): string[] {
  const newlyUnlocked: string[] = [];
  const has = (id: string) => profile.unlockedBadgeIds.includes(id);

  if (!has('level_conqueror') && (extraContext?.levelCompleted || profile.worldCompletions >= 1)) {
    newlyUnlocked.push('level_conqueror');
  }
  if (!has('perfect_knowledge') && extraContext?.levelCompleted?.perfectKnowledge) {
    newlyUnlocked.push('perfect_knowledge');
  }
  if (!has('treasure_hunter') && extraContext?.levelCompleted?.allCoinsCollected) {
    newlyUnlocked.push('treasure_hunter');
  }
  if (!has('survivor') && extraContext?.levelCompleted?.noLivesLost) {
    newlyUnlocked.push('survivor');
  }
  const totalGoldItemsCollected = Object.values(profile.levelQuestionStates || {}).reduce(
    (acc, st) => acc + (Array.isArray(st.collectedCoinIds) ? st.collectedCoinIds.length : 0),
    0
  );
  if (!has('coin_hunter') && (profile.gold >= 100 || totalGoldItemsCollected >= 10)) {
    newlyUnlocked.push('coin_hunter');
  }
  if (!has('gate_conqueror') && profile.worldCompletions >= 1) {
    newlyUnlocked.push('gate_conqueror');
  }
  if (!has('streak_3') && profile.streakDays >= 3) {
    newlyUnlocked.push('streak_3');
  }
  if (!has('diligent_learner') && profile.totalQuestionsAnswered >= 7) {
    newlyUnlocked.push('diligent_learner');
  }
  if (!has('daily_challenger') && profile.dailyProgress.claimedIds.length >= 1) {
    newlyUnlocked.push('daily_challenger');
  }
  if (!has('point_collector') && profile.points >= 500) {
    newlyUnlocked.push('point_collector');
  }
  if (!has('cyber_knowledge') && (profile.studiedMaterialIds || []).length >= 1) {
    newlyUnlocked.push('cyber_knowledge');
  }
  if (!has('digital_viewer') && (profile.watchedVideoIds || []).length >= 1) {
    newlyUnlocked.push('digital_viewer');
  }

  return newlyUnlocked;
}

export function mergeBadgeUnlockDates(
  existingDates: Record<string, string> | undefined,
  newlyUnlockedIds: string[],
  timestampIso: string = new Date().toISOString()
): Record<string, string> {
  const next: Record<string, string> = { ...(existingDates || {}) };
  for (const id of newlyUnlockedIds) {
    if (!next[id]) {
      next[id] = timestampIso;
    }
  }
  return next;
}
