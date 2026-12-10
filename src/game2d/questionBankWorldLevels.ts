export interface WorldLevelQuizBlueprint {
  levelNumber: number;
  npcName: string;
  npcRoleTitle: string;
  npcPortrait:
    | 'guardian'
    | 'scarecrow'
    | 'reaper'
    | 'meteor_titan'
    | 'pharaoh'
    | 'vampire_king'
    | 'snowman'
    | 'scarecrow_king'
    | 'fog_keeper'
    | 'dragon_knight';
  openingDialogue: string;
}

export const WORLD_LEVEL_QUIZ_BLUEPRINTS: Record<number, WorldLevelQuizBlueprint> = {
  1: {
    levelNumber: 1,
    npcName: 'Penjaga Astra',
    npcRoleTitle: 'Penjaga Lembah Akademi Nusantara',
    npcPortrait: 'guardian',
    openingDialogue:
      'Selamat datang di gerbang Lembah Akademi, Penjelajah! Buktikan pemahaman dasarmu melalui 4 soal ujian sebelum melintasi Bendera Finis.',
  },
  2: {
    levelNumber: 2,
    npcName: 'Penjaga Sawah',
    npcRoleTitle: 'Orang-orangan Sawah Musim Panen Raya',
    npcPortrait: 'scarecrow',
    openingDialogue:
      'Selamat datang di Kebun Panen Raya! Aku Penjaga Sawah. Selesaikan 4 tantangan kebijaksanaan panen dan tata air sebelum melintasi Bendera Finis!',
  },
  3: {
    levelNumber: 3,
    npcName: 'Dewa Kematian',
    npcRoleTitle: 'Penjaga Akhir Jembatan Hujan Asam',
    npcPortrait: 'reaper',
    openingDialogue:
      'Selamat tiba di ujung Jembatan Beracun, Penjelajah... Jawab minimal 3 dari 4 soal ujian jika ingin kuloloskan ke Bendera Finis!',
  },
  4: {
    levelNumber: 4,
    npcName: 'Meteor Titan',
    npcRoleTitle: 'Penguasa Inti Meteor',
    npcPortrait: 'meteor_titan',
    openingDialogue:
      'Guntur langit dan pijar inti meteor mengujimu, Penjelajah! Buktikan ketajaman nalarmu dalam 4 tantangan sebelum melangkah melewati Bendera Finis.',
  },
  5: {
    levelNumber: 5,
    npcName: 'Firaun Ramses',
    npcRoleTitle: 'Penjaga Makam Gurun Mesir',
    npcPortrait: 'pharaoh',
    openingDialogue:
      'Kau telah melewati teriknya gurun, oasis, monster padang pasir, hingga badai pasir menerjang! Sekarang jawab 4 pertanyaan ujian di hadapanku agar Bendera Finis terbuka bagimu.',
  },
  6: {
    levelNumber: 6,
    npcName: 'Raja Vampir',
    npcRoleTitle: 'Penguasa Kastil Bulan Merah',
    npcPortrait: 'vampire_king',
    openingDialogue:
      'Kau berani melangkah di bawah sinar Bulan Merah, melewati ayunan kampak besi, Pengantin Arwah, hingga gerbang kastilku! Jawab 4 pertanyaan ujianku jika ingin mematahkan kutukan dan mengibarkan Bendera Finis.',
  },
  7: {
    levelNumber: 7,
    npcName: 'Boneka Salju',
    npcRoleTitle: 'Penjaga Kastil Salju Gunung Fuji',
    npcPortrait: 'snowman',
    openingDialogue:
      'Dinginnya malam pegunungan tidak mampu menghentikan tekadmu! Jawab 4 pertanyaan penjaga salju ini untuk membuktikan ketangguhanmu menuju Bendera Finis!',
  },
  8: {
    levelNumber: 8,
    npcName: 'Raja Orang-orangan Sawah',
    npcRoleTitle: 'Raja Penjaga Hutan Musim Gugur',
    npcPortrait: 'scarecrow_king',
    openingDialogue:
      'Selamat datang di Hutan Musim Gugur, Petualang! Aku Raja Orang-orangan Sawah. Jawab 4 pertanyaanku dengan tenang agar jalan menuju Bendera Finis terbuka untukmu!',
  },
  9: {
    levelNumber: 9,
    npcName: 'Penjaga Hutan Aurora',
    npcRoleTitle: 'Penjaga Hutan Aurora',
    npcPortrait: 'fog_keeper',
    openingDialogue:
      'Selamat datang di Hutan Aurora di bawah langit cahaya hijau, biru, dan ungu. Selesaikan 4 tantangan penjaga sebelum melangkah menuju Bendera Finis!',
  },
  10: {
    levelNumber: 10,
    npcName: 'Dragon Knight',
    npcRoleTitle: 'Kesatria Penjaga Kerajaan Naga',
    npcPortrait: 'dragon_knight',
    openingDialogue:
      'Selamat datang di gerbang agung Dragon Realm, Penjelajah! Akulah Dragon Knight. Buktikan kejernihan ilmu dan kebijaksanaanmu dalam 4 tantangan ujian terakhir Kerajaan Naga untuk menuntaskan petualangan besar DIMENSA!',
  },
};
