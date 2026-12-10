import { PlayerProfile } from '../types/game';

export interface WorldLevelDef {
  levelNumber: number;
  title: string;
  regionName: string;
  biomeLabel: string;
  description: string;
  challengeSummary: string;
  mysteryBoxesCount: number;
  npcQuestionsCount: number;
  rewardXp: number;
  playable: boolean;
  mapCoord: { x: number; y: number }; // percentage (0..100) on world map path
  accentColor: string;
}

export const WORLD_LEVELS: WorldLevelDef[] = [
  {
    levelNumber: 1,
    title: 'Lembah Akademi Nusantara',
    regionName: 'Zona 1 · Padang Cerah',
    biomeLabel: 'Padang Rumput & Jembatan Gantung',
    description:
      'Mulai petualangan melintasi lembah hijau, platform bertingkat, dan jembatan gantung. Kumpulkan 3 Kotak Kuis serta selesaikan ujian Penjaga Astra seputar pengertian animasi 3D, objek 3D, perbedaan animasi 2D vs 3D, ciri khas, dan contohnya sehari-hari.',
    challengeSummary: '7 Pilihan Ganda (A–D) · Mengenal Dunia Animasi 3D',
    mysteryBoxesCount: 3,
    npcQuestionsCount: 4,
    rewardXp: 120,
    playable: true,
    mapCoord: { x: 13, y: 42 },
    accentColor: '#10B981',
  },
  {
    levelNumber: 2,
    title: 'Musim Panen Raya',
    regionName: 'Zona 2 · Perkebunan Tropis',
    biomeLabel: 'Perkebunan Buah, Sungai & Lumbung Panen',
    description:
      'Jelajahi perkebunan tropis, aliran sungai, dan lumbung panen. Selesaikan 7 tantangan tentang objek 3D, bentuk dasar primitive (Cube, Sphere, Cylinder, Cone), karakter 3D, serta struktur wireframe Vertex, Edge, dan Face bersama Penjaga Sawah.',
    challengeSummary: '7 Pilihan Ganda (A–D) · Objek, Karakter & Wireframe 3D',
    mysteryBoxesCount: 3,
    npcQuestionsCount: 4,
    rewardXp: 150,
    playable: true,
    mapCoord: { x: 27, y: 64 },
    accentColor: '#22C55E',
  },
  {
    levelNumber: 3,
    title: 'Hujan Asam Beracun',
    regionName: 'Zona 3 · Hutan Beracun',
    biomeLabel: 'Jembatan Kayu, Hutan Tercemar & Lautan Asam',
    description:
      'Lintasi jembatan kayu panjang di atas lautan asam beracun. Taklukkan 7 tantangan dasar 3D modeling, teknik membentuk objek (Extrude dan Mirror), transformasi Move, Rotate, Scale, serta pengenalan software Blender.',
    challengeSummary: '7 Pilihan Ganda (A–D) · Dasar Pemodelan 3D & Blender',
    mysteryBoxesCount: 3,
    npcQuestionsCount: 4,
    rewardXp: 180,
    playable: true,
    mapCoord: { x: 46, y: 40 },
    accentColor: '#22C55E',
  },
  {
    levelNumber: 4,
    title: 'Hujan Meteor',
    regionName: 'Zona 4 · Kawah Meteorit',
    biomeLabel: 'Langit Meteor, Gunung Berapi & Semburan Lava',
    description:
      'Hadapi badai hujan meteor di kawasan berbatu dan gunung berapi aktif. Pecahkan tantangan material dalam objek 3D, fungsi tekstur, pewarnaan karakter, serta perbedaan permukaan kasar, halus, dan mengkilap bersama Meteor Titan.',
    challengeSummary: '7 Pilihan Ganda (A–D) · Material, Tekstur & Pewarnaan 3D',
    mysteryBoxesCount: 3,
    npcQuestionsCount: 4,
    rewardXp: 210,
    playable: true,
    mapCoord: { x: 52, y: 63 },
    accentColor: '#F97316',
  },
  {
    levelNumber: 5,
    title: 'Misteri Gurun Mesir',
    regionName: 'Zona 5 · Gurun Mesir Kuno',
    biomeLabel: 'Padang Pasir, Oasis, Sphinx & Makam Firaun',
    description:
      'Jelajahi padang pasir keemasan di antara oasis, piramida, dan patung Sphinx. Taklukkan tantangan pengertian Rigging, fungsi tulang (Bone), pengenalan Armature, dan cara struktur tulang membantu gerakan karakter bersama Firaun.',
    challengeSummary: '7 Pilihan Ganda (A–D) · Rigging & Armature Karakter',
    mysteryBoxesCount: 3,
    npcQuestionsCount: 4,
    rewardXp: 240,
    playable: true,
    mapCoord: { x: 67, y: 77 },
    accentColor: '#F59E0B',
  },
  {
    levelNumber: 6,
    title: 'Blue Moon — Kutukan Bulan Merah',
    regionName: 'Zona 6 · Desa Kutukan Vampir',
    biomeLabel: 'Malam Bulan Merah, Hutan Angker & Kastil Vampir',
    description:
      'Masuki malam di bawah sinar Bulan Merah, lalu selesaikan tantangan teknik dasar animasi 3D: pengenalan Timeline dan Keyframe, perubahan posisi, rotasi, dan ukuran, serta pose berjalan, melompat, dan berputar bersama Raja Vampir.',
    challengeSummary: '7 Pilihan Ganda (A–D) · Teknik Dasar Animasi & Keyframe',
    mysteryBoxesCount: 3,
    npcQuestionsCount: 4,
    rewardXp: 280,
    playable: true,
    mapCoord: { x: 87, y: 74 },
    accentColor: '#DC2626',
  },
  {
    levelNumber: 7,
    title: 'Musim Dingin',
    regionName: 'Zona 7 · Desa Salju Pegunungan Fuji',
    biomeLabel: 'Malam Bersalju, Desa Tradisional & Kastil Salju',
    description:
      'Jelajahi desa tradisional bersalju di kaki Pegunungan Fuji. Taklukkan tantangan fungsi kamera dan sudut pandang, peran pencahayaan (Lighting), serta proses Rendering adegan 3D menjadi gambar atau video bersama Boneka Salju.',
    challengeSummary: '7 Pilihan Ganda (A–D) · Kamera, Pencahayaan & Rendering',
    mysteryBoxesCount: 3,
    npcQuestionsCount: 4,
    rewardXp: 320,
    playable: true,
    mapCoord: { x: 82, y: 44 },
    accentColor: '#38BDF8',
  },
  {
    levelNumber: 8,
    title: 'Musim Gugur — Hutan Senja',
    regionName: 'Zona 8 · Hutan Musim Gugur',
    biomeLabel: 'Hutan Daun Gugur, Akar Berduri & Hujan Biji Ek',
    description:
      'Jelajahi hutan musim gugur di tengah guguran daun senja. Tuntaskan tantangan alur lengkap pembuatan animasi 3D dari ide hingga video final, penerapannya di film, game, edukasi, iklan, serta peluang kreativitas masa depan.',
    challengeSummary: '7 Pilihan Ganda (A–D) · Proses Produksi & Penerapan 3D',
    mysteryBoxesCount: 3,
    npcQuestionsCount: 4,
    rewardXp: 340,
    playable: true,
    mapCoord: { x: 67, y: 28 },
    accentColor: '#EA580C',
  },
  {
    levelNumber: 9,
    title: 'Hutan Aurora',
    regionName: 'Zona 9 · Hutan Aurora',
    biomeLabel: 'Aurora Borealis, Gerhana Hitam & Hutan Pinus',
    description:
      'Jelajahi hutan pinus malam bermandikan cahaya Aurora Borealis. Tuntaskan ujian sintesis tahap awal produksi animasi 3D meliputi konsep 3D, wireframe karakter, modeling Blender, material, rigging tulang, hingga gerakan keyframe bersama Penjaga Hutan Aurora.',
    challengeSummary: '7 Pilihan Ganda (A–D) · Sintesis Aset, Rigging & Gerak',
    mysteryBoxesCount: 3,
    npcQuestionsCount: 4,
    rewardXp: 380,
    playable: true,
    mapCoord: { x: 48, y: 20 },
    accentColor: '#10B981',
  },
  {
    levelNumber: 10,
    title: 'Dragon Realm',
    regionName: 'Zona 10 · Kerajaan Naga',
    biomeLabel: 'Istana Tiongkok, Pulau Melayang & Jembatan Naga',
    description:
      'Masuki wilayah puncak DIMENSA di Kerajaan Naga. Taklukkan 3 Kotak Kuis dan hadapi ujian akhir sintesis seluruh alur produksi animasi 3D—dari Blender, material, rigging, keyframe, kamera, cahaya, hingga rendering dan penerapannya—bersama Dragon Knight.',
    challengeSummary: '7 Pilihan Ganda (A–D) · Sintesis Akhir Dunia Animasi 3D',
    mysteryBoxesCount: 3,
    npcQuestionsCount: 4,
    rewardXp: 500,
    playable: true,
    mapCoord: { x: 24, y: 17 },
    accentColor: '#EAB308',
  },
];

export const GOLD_PER_STAR = 50;

export function calculateStarGoldReward(starsEarned: number): number {
  const safeStars = Math.max(0, Math.min(3, Math.round(starsEarned)));
  return safeStars * GOLD_PER_STAR;
}

export function calculateCompletionStars(
  totalQuestionsCorrect: number,
  _livesRemaining?: number,
  mysteryBoxesCompleted?: number,
  totalMysteryBoxes = 3,
  totalQuestionsInLevel = 7
): number {
  const boxesDone = typeof mysteryBoxesCompleted === 'number' ? mysteryBoxesCompleted : 0;
  const allBoxesCompleted = totalMysteryBoxes > 0 ? boxesDone >= totalMysteryBoxes : true;
  const allQuizzesSolved = allBoxesCompleted && totalQuestionsCorrect >= totalQuestionsInLevel;

  if (allQuizzesSolved) return 3;
  if (allBoxesCompleted) return 2;
  return 1;
}

export function computeLevelStars(profile: PlayerProfile, levelNumber: number): number {
  const isCompleted = (profile.completedWorldLevels || []).includes(levelNumber);
  if (!isCompleted) return 0;

  let bestStars = 0;
  const recordedBest = profile.bestLevelStars?.[levelNumber];
  if (typeof recordedBest === 'number' && Number.isFinite(recordedBest) && recordedBest > 0) {
    bestStars = Math.max(bestStars, Math.min(3, Math.round(recordedBest)));
  }

  const states = Object.values(profile.levelQuestionStates || {}).filter(
    (st) => st.levelNumber === levelNumber && (st.completed || Boolean(st.completionSummary))
  );

  for (const st of states) {
    if (st.completionSummary) {
      const s =
        typeof st.completionSummary.starsEarned === 'number'
          ? st.completionSummary.starsEarned
          : calculateCompletionStars(
              st.completionSummary.totalQuestionsCorrect,
              st.completionSummary.livesRemaining,
              st.completionSummary.mysteryBoxesCompleted,
              st.completionSummary.totalMysteryBoxes ?? 3,
              st.completionSummary.totalQuestionsInLevel ?? 7
            );
      if (s > bestStars) bestStars = s;
    } else if (st.npcPassed) {
      const boxCount = Array.isArray(st.completedBoxes) ? st.completedBoxes.length : 0;
      const computed = calculateCompletionStars(
        Object.values(st.answers || {}).filter((a) => a.isCorrect).length,
        st.livesRemaining,
        boxCount,
        3,
        7
      );
      bestStars = Math.max(bestStars, computed);
    }
  }

  if (bestStars <= 0) {
    return 1;
  }
  return Math.min(3, Math.max(1, bestStars));
}
