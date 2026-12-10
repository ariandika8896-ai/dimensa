import { GAME_IMAGES } from './assets';

export interface AvatarOption {
  id: string;
  name: string;
  role: string;
  gender: 'Laki-laki' | 'Perempuan';
  imageSrc?: string;
  accentColor: string;
  monogram: string;
}

export const AVATAR_OPTIONS: AvatarOption[] = [
  {
    id: 'astra_scholar',
    name: 'Aris Astra',
    role: 'Penjelajah Siber',
    gender: 'Laki-laki',
    imageSrc: GAME_IMAGES.avatarAstra,
    accentColor: '#06B6D4',
    monogram: 'AA',
  },
  {
    id: 'aurora_navigator',
    name: 'Kira Aurora',
    role: 'Navigator Digital',
    gender: 'Perempuan',
    imageSrc: GAME_IMAGES.avatarKiraAurora,
    accentColor: '#14B8A6',
    monogram: 'KA',
  },
  {
    id: 'prism_analyst',
    name: 'Damar Prisma',
    role: 'Analis Data',
    gender: 'Laki-laki',
    imageSrc: GAME_IMAGES.avatarDamarPrisma,
    accentColor: '#A78BFA',
    monogram: 'DP',
  },
  {
    id: 'cyber_scientist',
    name: 'Nadia Quantum',
    role: 'Peneliti Keamanan',
    gender: 'Perempuan',
    imageSrc: GAME_IMAGES.avatarCyber,
    accentColor: '#8B5CF6',
    monogram: 'NQ',
  },
  {
    id: 'helix_guardian',
    name: 'Bima Helix',
    role: 'Penjaga Sistem',
    gender: 'Laki-laki',
    imageSrc: GAME_IMAGES.avatarBimaHelix,
    accentColor: '#10B981',
    monogram: 'BH',
  },
  {
    id: 'sentinel_defender',
    name: 'Tara Sentinel',
    role: 'Pelindung Jaringan',
    gender: 'Perempuan',
    imageSrc: GAME_IMAGES.avatarTaraSentinel,
    accentColor: '#3B82F6',
    monogram: 'TS',
  },
];

export function getAvatarById(id: string): AvatarOption {
  if (id === 'orbit_navigator') {
    return AVATAR_OPTIONS.find((item) => item.id === 'astra_scholar') || AVATAR_OPTIONS[0];
  }
  if (id === 'nexus_strategist') {
    return AVATAR_OPTIONS.find((item) => item.id === 'sentinel_defender') || AVATAR_OPTIONS[0];
  }
  return AVATAR_OPTIONS.find((item) => item.id === id) || AVATAR_OPTIONS[0];
}
