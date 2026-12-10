import {
  PlayableCharacterId,
  PlayerProfile,
  ShopCharacterDef,
  ShopSkinDef,
} from '../types/game';

export const DEFAULT_CHARACTER_ID: PlayableCharacterId = 'default_explorer';

export const SHOP_CHARACTERS: ShopCharacterDef[] = [
  {
    id: 'default_explorer',
    name: 'Karakter Default',
    genderLabel: 'Penjelajah Klasik',
    roleLabel: 'Gratis Permanen',
    description:
      'Karakter utama petualang DIMENSA dengan syal oranye ikonik, jaket biru akademi, dan ransel ekspedisi.',
    priceGold: 0,
    isDefault: true,
    accentColor: '#38BDF8',
    defaultSkinId: 'default_base',
  },
  {
    id: 'adventurer_male',
    name: 'Karakter Petualang',
    genderLabel: 'Laki-laki',
    roleLabel: 'Penjelajah Rimba',
    description:
      'Karakter laki-laki berpakaian petualang lengkap dengan topi safari, rompi lapangan, tali selempang kompas, dan ransel gulung.',
    priceGold: 250,
    isDefault: false,
    accentColor: '#F59E0B',
    defaultSkinId: 'adventurer_base',
  },
  {
    id: 'researcher_female',
    name: 'Karakter Peneliti',
    genderLabel: 'Perempuan',
    roleLabel: 'Peneliti Laboratorium',
    description:
      'Karakter perempuan berpakaian jas laboratorium rapi dengan kacamata analisis, rambut kuncir panjang, dan modul riset.',
    priceGold: 350,
    isDefault: false,
    accentColor: '#2DD4BF',
    defaultSkinId: 'researcher_base',
  },
];

export const SHOP_SKINS: ShopSkinDef[] = [
  // Karakter Default
  {
    id: 'default_base',
    characterId: 'default_explorer',
    name: 'Standar Klasik',
    tier: 'base',
    tierLabel: 'Bawaan',
    description: 'Penampilan standar Penjelajah Akademi dengan jaket biru dan syal oranye.',
    priceXp: 0,
    accentColor: '#0284C7',
  },
  {
    id: 'default_biru_muda',
    characterId: 'default_explorer',
    name: 'Biru Muda',
    tier: 'recolor',
    tierLabel: 'Skin 1 · Recolor',
    description:
      'Model pakaian tetap sama dengan paduan warna jaket biru muda cerah, rambut cokelat aksen biru es, dan syal kuning keemasan.',
    priceXp: 120,
    accentColor: '#7DD3FC',
  },
  {
    id: 'default_neo_explorer',
    characterId: 'default_explorer',
    name: 'Neo Explorer',
    tier: 'premium',
    tierLabel: 'Skin 2 · Premium',
    description:
      'Desain futuristik istimewa dengan visor siber menyala, jaket berlapis inti energi cyan, jubah holo kembar, dan rambut bergaya runcing modern.',
    priceXp: 250,
    accentColor: '#22D3EE',
  },

  // Karakter Petualang (Urutan kartu: Bawaan -> Skin 2 Arcane Wanderer -> Skin 1 Soul Reaper)
  {
    id: 'adventurer_base',
    characterId: 'adventurer_male',
    name: 'Ekspedisi Klasik',
    tier: 'base',
    tierLabel: 'Bawaan',
    description:
      'Setelan penjelajah klasik dengan topi safari, rompi lapangan, syal merah, ransel gulung, dan tongkat petualang kayu.',
    priceXp: 0,
    accentColor: '#D97706',
  },
  {
    id: 'adventurer_shadow_trekker',
    characterId: 'adventurer_male',
    name: 'Arcane Wanderer',
    tier: 'premium',
    tierLabel: 'Skin 2 · Alternatif',
    description:
      'Pengembara fantasi berponco hijau zamrud, tudung bulu emas, selempang botol mana, kompas rune, dan tongkat cabang bercahaya kristal alam.',
    priceXp: 250,
    accentColor: '#10B981',
  },
  {
    id: 'adventurer_explorer_green',
    characterId: 'adventurer_male',
    name: 'Soul Reaper',
    tier: 'recolor',
    tierLabel: 'Skin 1 · Unggulan',
    description:
      'Skin unggulan Petualang bertema dark fantasy dengan jubah sayap gelap, tudung reaper bertanduk, lentera roh berantai, dan sabit besar Grim Reaper.',
    priceXp: 120,
    accentColor: '#A855F7',
  },

  // Karakter Peneliti (Urutan: Klasik/Bawaan -> Skin Alternatif 1 -> Skin Alternatif 2)
  {
    id: 'researcher_base',
    characterId: 'researcher_female',
    name: 'Jas Lab Standar',
    tier: 'base',
    tierLabel: 'Bawaan',
    description:
      'Jas laboratorium putih bersih dengan kuncir kuda rapi, kacamata analisis, buku catatan riset, dan kaca pembesar.',
    priceXp: 0,
    accentColor: '#14B8A6',
  },
  {
    id: 'researcher_lab_blue',
    characterId: 'researcher_female',
    name: 'Crystal Ranger',
    tier: 'recolor',
    tierLabel: 'Skin 1 · Unggulan',
    description:
      'Skin unggulan Peneliti dengan mantel zirah safir, pelindung bahu kristal, visor holografik cyan, pemindai energi, dan tombak kristal resonansi.',
    priceXp: 120,
    accentColor: '#0EA5E9',
  },
  {
    id: 'researcher_quantum_tech',
    characterId: 'researcher_female',
    name: 'Celestial Researcher',
    tier: 'premium',
    tierLabel: 'Skin 2 · Alternatif',
    description:
      'Peneliti kosmik berjubah putih-emas dengan mahkota halo selestial, selendang sayap cahaya, gulungan peta bintang, dan tongkat astrolab kosmik.',
    priceXp: 250,
    accentColor: '#F59E0B',
  },
];

export function getShopCharacterById(characterId?: string): ShopCharacterDef {
  return SHOP_CHARACTERS.find((c) => c.id === characterId) || SHOP_CHARACTERS[0];
}

export function getSkinsForCharacter(characterId: PlayableCharacterId): ShopSkinDef[] {
  return SHOP_SKINS.filter((s) => s.characterId === characterId);
}

export function getShopSkinById(skinId?: string, characterId?: PlayableCharacterId): ShopSkinDef {
  const byId = SHOP_SKINS.find((s) => s.id === skinId);
  if (byId && (!characterId || byId.characterId === characterId)) {
    return byId;
  }
  const fallbackChar = getShopCharacterById(characterId);
  return (
    SHOP_SKINS.find((s) => s.id === fallbackChar.defaultSkinId) || SHOP_SKINS[0]
  );
}

export function getNormalizedShopState(profile: PlayerProfile): {
  ownedCharacterIds: PlayableCharacterId[];
  ownedSkinIds: string[];
  equippedCharacterId: PlayableCharacterId;
  equippedSkins: Record<PlayableCharacterId, string>;
} {
  const rawChars = Array.isArray(profile.ownedCharacterIds) ? profile.ownedCharacterIds : [];
  const validChars = rawChars.filter((id): id is PlayableCharacterId =>
    SHOP_CHARACTERS.some((c) => c.id === id)
  );
  const ownedCharacterIds: PlayableCharacterId[] = Array.from(
    new Set<PlayableCharacterId>([DEFAULT_CHARACTER_ID, ...validChars])
  );

  const rawSkins = Array.isArray(profile.ownedSkinIds) ? profile.ownedSkinIds : [];
  const baseSkinsForOwned = ownedCharacterIds.map((cId) => getShopCharacterById(cId).defaultSkinId);
  const validPaidSkins = rawSkins.filter((id) => SHOP_SKINS.some((s) => s.id === id));
  const ownedSkinIds = Array.from(new Set<string>([...baseSkinsForOwned, ...validPaidSkins]));

  const candidateChar = profile.equippedCharacterId;
  const equippedCharacterId: PlayableCharacterId =
    candidateChar && ownedCharacterIds.includes(candidateChar)
      ? candidateChar
      : DEFAULT_CHARACTER_ID;

  const equippedSkins: Record<PlayableCharacterId, string> = {
    default_explorer: 'default_base',
    adventurer_male: 'adventurer_base',
    researcher_female: 'researcher_base',
  };

  SHOP_CHARACTERS.forEach((charDef) => {
    const candidateSkin = profile.equippedSkins?.[charDef.id];
    const resolved = getShopSkinById(candidateSkin, charDef.id);
    equippedSkins[charDef.id] = ownedSkinIds.includes(resolved.id)
      ? resolved.id
      : charDef.defaultSkinId;
  });

  return {
    ownedCharacterIds,
    ownedSkinIds,
    equippedCharacterId,
    equippedSkins,
  };
}

export function isCharacterOwned(profile: PlayerProfile, characterId: PlayableCharacterId): boolean {
  return getNormalizedShopState(profile).ownedCharacterIds.includes(characterId);
}

export function isSkinOwned(profile: PlayerProfile, skinId: string): boolean {
  const skin = SHOP_SKINS.find((s) => s.id === skinId);
  if (!skin) return false;
  const state = getNormalizedShopState(profile);
  if (skin.tier === 'base') {
    return state.ownedCharacterIds.includes(skin.characterId);
  }
  return state.ownedSkinIds.includes(skinId);
}

export function getEquippedCharacterAndSkin(profile: PlayerProfile): {
  characterId: PlayableCharacterId;
  skinId: string;
} {
  const state = getNormalizedShopState(profile);
  return {
    characterId: state.equippedCharacterId,
    skinId: state.equippedSkins[state.equippedCharacterId],
  };
}

export interface ShopTransactionResult {
  ok: boolean;
  error?: string;
  profile: PlayerProfile;
}

export function purchaseShopCharacter(
  profile: PlayerProfile,
  characterId: PlayableCharacterId
): ShopTransactionResult {
  const charDef = SHOP_CHARACTERS.find((c) => c.id === characterId);
  if (!charDef) {
    return { ok: false, error: 'Karakter tidak ditemukan.', profile };
  }

  const shopState = getNormalizedShopState(profile);
  if (shopState.ownedCharacterIds.includes(characterId)) {
    return { ok: false, error: `${charDef.name} sudah kamu miliki.`, profile };
  }

  const currentGold = Number.isFinite(profile.gold) ? profile.gold : 0;
  if (currentGold < charDef.priceGold) {
    return {
      ok: false,
      error: `Gold tidak mencukupi untuk membeli ${charDef.name}. Dibutuhkan ${charDef.priceGold} Gold (saldo kamu ${currentGold} Gold).`,
      profile,
    };
  }

  const nextGold = Math.max(0, currentGold - charDef.priceGold);
  const nextOwnedChars: PlayableCharacterId[] = [...shopState.ownedCharacterIds, characterId];
  const nextOwnedSkins = Array.from(
    new Set([...shopState.ownedSkinIds, charDef.defaultSkinId])
  );

  const nextProfile: PlayerProfile = {
    ...profile,
    gold: nextGold,
    ownedCharacterIds: nextOwnedChars,
    ownedSkinIds: nextOwnedSkins,
    equippedCharacterId: shopState.equippedCharacterId,
    equippedSkins: {
      ...shopState.equippedSkins,
      [characterId]: charDef.defaultSkinId,
    },
    activityHistory: [
      {
        id: `log_${Date.now()}_shop_char`,
        timestamp: new Date().toISOString(),
        title: `Membeli Karakter: ${charDef.name}`,
        detail: `Transaksi Shop (-${charDef.priceGold} Gold)`,
        xpEarned: 0,
        pointsEarned: 0,
        kind: 'shop' as const,
      },
      ...(profile.activityHistory || []),
    ].slice(0, 40),
  };

  return { ok: true, profile: nextProfile };
}

export function purchaseShopSkin(
  profile: PlayerProfile,
  skinId: string
): ShopTransactionResult {
  const skinDef = SHOP_SKINS.find((s) => s.id === skinId);
  if (!skinDef) {
    return { ok: false, error: 'Skin tidak ditemukan.', profile };
  }

  const parentChar = getShopCharacterById(skinDef.characterId);
  const shopState = getNormalizedShopState(profile);

  if (!shopState.ownedCharacterIds.includes(skinDef.characterId)) {
    return {
      ok: false,
      error: `Beli ${parentChar.name} dengan Gold terlebih dahulu sebelum membeli skin ${skinDef.name}.`,
      profile,
    };
  }

  if (skinDef.tier === 'base' || shopState.ownedSkinIds.includes(skinId)) {
    return { ok: false, error: `Skin ${skinDef.name} sudah kamu miliki.`, profile };
  }

  const currentXp = Number.isFinite(profile.xp) ? profile.xp : 0;
  if (currentXp < skinDef.priceXp) {
    return {
      ok: false,
      error: `XP kamu belum mencukupi untuk membeli skin ${skinDef.name}. Dibutuhkan ${skinDef.priceXp} XP (saldo XP kamu ${currentXp} XP).`,
      profile,
    };
  }

  const nextXp = Math.max(0, currentXp - skinDef.priceXp);
  const nextLifetimeXp = Math.max(profile.lifetimeXp ?? 0, currentXp);
  const nextOwnedSkins = Array.from(new Set([...shopState.ownedSkinIds, skinId]));

  const nextProfile: PlayerProfile = {
    ...profile,
    xp: nextXp,
    lifetimeXp: nextLifetimeXp,
    ownedCharacterIds: shopState.ownedCharacterIds,
    ownedSkinIds: nextOwnedSkins,
    equippedCharacterId: shopState.equippedCharacterId,
    equippedSkins: shopState.equippedSkins,
    activityHistory: [
      {
        id: `log_${Date.now()}_shop_skin`,
        timestamp: new Date().toISOString(),
        title: `Membeli Skin: ${skinDef.name}`,
        detail: `${parentChar.name} · ${skinDef.tierLabel} (-${skinDef.priceXp} XP)`,
        xpEarned: 0,
        pointsEarned: 0,
        kind: 'shop' as const,
      },
      ...(profile.activityHistory || []),
    ].slice(0, 40),
  };

  return { ok: true, profile: nextProfile };
}

export function equipShopCharacter(
  profile: PlayerProfile,
  characterId: PlayableCharacterId
): ShopTransactionResult {
  const charDef = SHOP_CHARACTERS.find((c) => c.id === characterId);
  if (!charDef) {
    return { ok: false, error: 'Karakter tidak ditemukan.', profile };
  }
  const shopState = getNormalizedShopState(profile);
  if (!shopState.ownedCharacterIds.includes(characterId)) {
    return { ok: false, error: `Kamu belum memiliki ${charDef.name}.`, profile };
  }

  return {
    ok: true,
    profile: {
      ...profile,
      ownedCharacterIds: shopState.ownedCharacterIds,
      ownedSkinIds: shopState.ownedSkinIds,
      equippedCharacterId: characterId,
      equippedSkins: shopState.equippedSkins,
    },
  };
}

export function equipShopSkin(profile: PlayerProfile, skinId: string): ShopTransactionResult {
  const skinDef = SHOP_SKINS.find((s) => s.id === skinId);
  if (!skinDef) {
    return { ok: false, error: 'Skin tidak ditemukan.', profile };
  }
  const parentChar = getShopCharacterById(skinDef.characterId);
  const shopState = getNormalizedShopState(profile);

  if (!shopState.ownedCharacterIds.includes(skinDef.characterId)) {
    return {
      ok: false,
      error: `Kamu belum memiliki ${parentChar.name}.`,
      profile,
    };
  }
  if (skinDef.tier !== 'base' && !shopState.ownedSkinIds.includes(skinId)) {
    return {
      ok: false,
      error: `Beli skin ${skinDef.name} terlebih dahulu untuk menggunakannya.`,
      profile,
    };
  }

  return {
    ok: true,
    profile: {
      ...profile,
      ownedCharacterIds: shopState.ownedCharacterIds,
      ownedSkinIds: shopState.ownedSkinIds,
      equippedCharacterId: skinDef.characterId,
      equippedSkins: {
        ...shopState.equippedSkins,
        [skinDef.characterId]: skinDef.id,
      },
    },
  };
}
