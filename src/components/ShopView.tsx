import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Coins,
  Compass,
  Lock,
  ShoppingBag,
  Sparkles,
  Zap,
} from 'lucide-react';
import { PlayableCharacterId, PlayerProfile } from '../types/game';
import {
  getEquippedCharacterAndSkin,
  getNormalizedShopState,
  getShopCharacterById,
  getShopSkinById,
  getSkinsForCharacter,
  isCharacterOwned,
  isSkinOwned,
  SHOP_CHARACTERS,
  SHOP_SKINS,
} from '../data/shopCatalog';
import { CharacterSpritePreview } from './CharacterSpritePreview';
import { BrandWordmark } from './BrandLogo';
import { PlayerAnimState } from '../game2d/renderer2d';
import { soundEngine } from '../utils/audio';

interface ShopViewProps {
  profile: PlayerProfile;
  isTabActive?: boolean;
  onBuyCharacter: (characterId: PlayableCharacterId) => { ok: boolean; error?: string };
  onBuySkin: (skinId: string) => { ok: boolean; error?: string };
  onEquipCharacter: (characterId: PlayableCharacterId) => { ok: boolean; error?: string };
  onEquipSkin: (skinId: string) => { ok: boolean; error?: string };
  onBackToDashboard: () => void;
  onGoToWorldMap: () => void;
}

export const ShopView: React.FC<ShopViewProps> = React.memo(({
  profile,
  isTabActive = true,
  onBuyCharacter,
  onBuySkin,
  onEquipCharacter,
  onEquipSkin,
  onBackToDashboard,
  onGoToWorldMap,
}) => {
  const shopState = getNormalizedShopState(profile);
  const equipped = getEquippedCharacterAndSkin(profile);

  const [selectedCharId, setSelectedCharId] = useState<PlayableCharacterId>(
    equipped.characterId
  );
  const [previewPose, setPreviewPose] = useState<PlayerAnimState>('idle');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

  const selectedChar = getShopCharacterById(selectedCharId);
  const selectedCharOwned = isCharacterOwned(profile, selectedCharId);
  const selectedCharSkins = getSkinsForCharacter(selectedCharId);
  const activeSkinForSelectedChar =
    shopState.equippedSkins[selectedCharId] || selectedChar.defaultSkinId;
  const [previewSkinId, setPreviewSkinId] = useState<string>(activeSkinForSelectedChar);

  // Sync preview skin if selected character changes
  const resolvedPreviewSkin =
    getShopSkinById(previewSkinId, selectedCharId).characterId === selectedCharId
      ? getShopSkinById(previewSkinId, selectedCharId)
      : getShopSkinById(activeSkinForSelectedChar, selectedCharId);

  const equippedCharDef = getShopCharacterById(equipped.characterId);
  const equippedSkinDef = getShopSkinById(equipped.skinId, equipped.characterId);

  const totalOwnedChars = shopState.ownedCharacterIds.length;
  const totalPaidSkinsOwned = SHOP_SKINS.filter(
    (s) => s.tier !== 'base' && isSkinOwned(profile, s.id)
  ).length;

  const handleSelectCharacterTab = (charId: PlayableCharacterId) => {
    soundEngine.playClick();
    setSelectedCharId(charId);
    setPreviewSkinId(shopState.equippedSkins[charId] || getShopCharacterById(charId).defaultSkinId);
    setFeedback(null);
  };

  const handlePurchaseCharacter = (charId: PlayableCharacterId) => {
    const res = onBuyCharacter(charId);
    if (res.ok) {
      soundEngine.playLevelUp();
      const cDef = getShopCharacterById(charId);
      setSelectedCharId(charId);
      setPreviewSkinId(cDef.defaultSkinId);
      setFeedback({
        type: 'success',
        message: `${cDef.name} berhasil dibeli! Kamu bisa langsung memakainya atau membeli skinnya dengan XP.`,
      });
    } else {
      soundEngine.playWrong();
      setFeedback({
        type: 'error',
        message: res.error || 'Gagal membeli karakter.',
      });
    }
  };

  const handleEquipChar = (charId: PlayableCharacterId) => {
    const res = onEquipCharacter(charId);
    if (res.ok) {
      soundEngine.playCorrect();
      const cDef = getShopCharacterById(charId);
      setSelectedCharId(charId);
      setPreviewSkinId(shopState.equippedSkins[charId] || cDef.defaultSkinId);
      setFeedback({
        type: 'success',
        message: `${cDef.name} kini aktif untuk semua level Peta Dunia!`,
      });
    } else {
      soundEngine.playWrong();
      setFeedback({ type: 'error', message: res.error || 'Gagal memakai karakter.' });
    }
  };

  const handlePurchaseSkin = (skinId: string) => {
    const res = onBuySkin(skinId);
    if (res.ok) {
      soundEngine.playLevelUp();
      const sDef = getShopSkinById(skinId, selectedCharId);
      setPreviewSkinId(skinId);
      setFeedback({
        type: 'success',
        message: `Skin ${sDef.name} berhasil dibuka dengan XP! Skin tersimpan permanen dan langsung siap digunakan.`,
      });
    } else {
      soundEngine.playWrong();
      setFeedback({
        type: 'error',
        message: res.error || 'Gagal membeli skin.',
      });
    }
  };

  const handleEquipSkinClick = (skinId: string) => {
    const res = onEquipSkin(skinId);
    if (res.ok) {
      soundEngine.playCorrect();
      const sDef = getShopSkinById(skinId, selectedCharId);
      setPreviewSkinId(skinId);
      setFeedback({
        type: 'success',
        message: `Skin ${sDef.name} aktif dipakai untuk gameplay!`,
      });
    } else {
      soundEngine.playWrong();
      setFeedback({ type: 'error', message: res.error || 'Gagal memasang skin.' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header & Currency Bar */}
      <section className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-6 sm:p-7 space-y-5 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#9C7314]">
              <ShoppingBag className="w-4 h-4" />
              <span>Toko Karakter & Skin In-Game</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#29445A]">
              Shop <BrandWordmark className="text-3xl sm:text-[2.1rem]" />
            </h1>
            <p className="text-sm text-[#4B6B84] max-w-2xl">
              Gunakan <strong className="text-[#9C7314]">Gold</strong> untuk membuka karakter baru, dan gunakan <strong className="text-[#1D82BA]">XP</strong> dari permainan, Materi, maupun Video untuk membeli dan mengaktifkan berbagai skin alternatif karakter.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onBackToDashboard();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] text-[#29445A] text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Dashboard</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onGoToWorldMap();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#319FD8] to-[#25AFA7] hover:from-[#268EC4] hover:to-[#1E9B94] text-white font-semibold text-sm shadow-sm shadow-[#319FD8]/25 whitespace-nowrap shrink-0"
            >
              <Compass className="w-4 h-4" />
              <span>Uji di Peta Dunia</span>
            </button>
          </div>
        </div>

        {/* Balance & Active Loadout Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[#E2F2FA]">
          <div className="p-4 rounded-xl bg-[#FFFDF3] border border-[#EACB73]/80 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#7A5E18]">Saldo Gold (Beli Karakter)</p>
              <p className="font-mono tabular-nums text-2xl font-bold text-[#9C7314] mt-0.5">
                {profile.gold} Gold
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F5DE96] to-[#EACB73] flex items-center justify-center text-[#29445A] shadow-sm">
              <Coins className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F0F8FF] border border-[#54BCEB]/60 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#1D82BA]">Saldo XP (Beli Skin)</p>
              <p className="font-mono tabular-nums text-2xl font-bold text-[#1D82BA] mt-0.5">
                {profile.xp} XP
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#54BCEB] to-[#319FD8] flex items-center justify-center text-white shadow-sm">
              <Zap className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#EFFCF8] border border-[#54D6B0]/65">
            <p className="text-xs font-medium text-[#187B74]">Karakter & Skin Aktif</p>
            <p className="font-display text-base font-bold text-[#29445A] mt-0.5 truncate">
              {equippedCharDef.name}
            </p>
            <p className="text-xs font-semibold text-[#16847D] truncate mt-0.5">
              Skin: {equippedSkinDef.name}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F5FAFF] border border-[#CFEAF8]">
            <p className="text-xs font-medium text-[#4B6B84]">Koleksi Permanen</p>
            <p className="font-mono tabular-nums text-base font-bold text-[#29445A] mt-0.5">
              {totalOwnedChars}/{SHOP_CHARACTERS.length} Karakter
            </p>
            <p className="font-mono tabular-nums text-xs text-[#4B6B84] mt-0.5">
              {totalPaidSkinsOwned}/6 Skin Tambahan Terbuka
            </p>
          </div>
        </div>

        {feedback && (
          <div
            role="status"
            className={`p-3.5 rounded-xl border flex items-center gap-2.5 text-sm font-medium ${
              feedback.type === 'success'
                ? 'border-[#54D6B0] bg-[#EFFCF8] text-[#16847D]'
                : 'border-[#F4A3B0] bg-[#FFF1F3] text-[#C83E53]'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 text-[#16847D]" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0 text-[#C83E53]" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}
      </section>

      {/* Section 1: 3 Playable Characters (Purchased with Gold) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#29445A]">
              1. Koleksi Karakter Game
            </h2>
            <p className="text-sm text-[#4B6B84]">
              Setiap karakter memiliki animasi jalan, lari, lompat, interaksi, dan 2 skin tambahan.
            </p>
          </div>
          <span className="text-xs text-[#9C7314] font-semibold">
            Pembelian Karakter menggunakan Gold
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SHOP_CHARACTERS.map((char) => {
            const owned = isCharacterOwned(profile, char.id);
            const isEquipped = equipped.characterId === char.id;
            const isInspecting = selectedCharId === char.id;
            const charActiveSkinId = shopState.equippedSkins[char.id] || char.defaultSkinId;
            const charActiveSkin = getShopSkinById(charActiveSkinId, char.id);
            const canAfford = profile.gold >= char.priceGold;

            return (
              <div
                key={char.id}
                className={`rounded-2xl border-2 p-5 flex flex-col justify-between gap-4 transition-all shadow-[0_10px_28px_-14px_rgba(49,159,216,0.18)] ${
                  isInspecting
                    ? 'border-[#319FD8] bg-[#FFFFFF] shadow-lg shadow-[#54BCEB]/25'
                    : 'border-[#CBE6F5] bg-[#FFFFFF] hover:border-[#54BCEB]'
                }`}
              >
                <div className="space-y-4">
                  {/* Top metadata line */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#4B6B84]">{char.genderLabel}</span>
                    {isEquipped ? (
                      <span className="font-bold text-[#16847D] flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>Sedang Dipakai</span>
                      </span>
                    ) : owned ? (
                      <span className="font-bold text-[#1D82BA]">Dimiliki</span>
                    ) : (
                      <span className="font-mono tabular-nums font-bold text-[#9C7314]">
                        {char.priceGold} Gold
                      </span>
                    )}
                  </div>

                  {/* Live 2D Sprite Showcase */}
                  <button
                    type="button"
                    onClick={() => handleSelectCharacterTab(char.id)}
                    className="w-full rounded-xl border border-[#CFEAF8] bg-gradient-to-b from-[#F8FBFF] to-[#EEF6FC] py-3 flex flex-col items-center justify-center hover:border-[#54BCEB] transition-colors"
                  >
                    <CharacterSpritePreview
                      characterId={char.id}
                      skinId={charActiveSkin.id}
                      anim={isInspecting ? previewPose : 'idle'}
                      animate={isInspecting}
                      isTabActive={isTabActive}
                      width={116}
                      height={128}
                    />
                    <span className="text-[11px] font-medium text-[#4B6B84] mt-1">
                      Tampilan: {charActiveSkin.name}
                    </span>
                  </button>

                  <div>
                    <h3 className="font-display text-lg font-bold text-[#29445A]">{char.name}</h3>
                    <p className="text-xs text-[#1D82BA] font-semibold mt-0.5">{char.roleLabel}</p>
                    <p className="text-xs sm:text-sm text-[#4B6B84] mt-2 leading-relaxed">
                      {char.description}
                    </p>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="pt-3 border-t border-[#E2F2FA] flex items-center gap-2">
                  {owned ? (
                    <button
                      type="button"
                      disabled={isEquipped}
                      onClick={() => handleEquipChar(char.id)}
                      className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                        isEquipped
                          ? 'bg-[#EFFCF8] text-[#16847D] border border-[#54D6B0] cursor-default'
                          : 'bg-gradient-to-r from-[#54BCEB] to-[#319FD8] hover:from-[#3EB0E5] hover:to-[#248EC6] text-white shadow-sm'
                      }`}
                    >
                      {isEquipped ? 'Aktif di Game' : 'Gunakan Karakter'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handlePurchaseCharacter(char.id)}
                      className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                        canAfford
                          ? 'bg-gradient-to-r from-[#F5DE96] to-[#EACB73] hover:from-[#F2D57E] hover:to-[#DFBC5B] text-[#29445A] shadow-sm'
                          : 'bg-[#E8F3FB] hover:bg-[#DCEEFB] text-[#52728A] border border-[#CBE6F5]'
                      }`}
                    >
                      {canAfford
                        ? `Beli (${char.priceGold} Gold)`
                        : `Butuh ${char.priceGold} Gold`}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleSelectCharacterTab(char.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap ${
                      isInspecting
                        ? 'border-[#319FD8] bg-[#E6F7FF] text-[#1D82BA]'
                        : 'border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] text-[#29445A]'
                    }`}
                  >
                    Lihat Skin
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Character Skin Gallery (Purchased with Gold) */}
      <section className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-6 space-y-6 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2F2FA] pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1D82BA]">
              <Sparkles className="w-4 h-4" />
              <span>Pembelian Skin menggunakan XP</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#29445A] mt-0.5">
              2. Koleksi Skin: {selectedChar.name}
            </h2>
            <p className="text-sm text-[#4B6B84] mt-0.5">
              {selectedCharId === 'default_explorer'
                ? 'Skin 1 (Recolor · 120 XP) mengubah palet warna, sedangkan Skin 2 (Premium · 250 XP) menghadirkan desain futuristik baru.'
                : selectedCharId === 'adventurer_male'
                  ? 'Pilih setelan Ekspedisi Klasik, Skin 1 unggulan Soul Reaper dengan jubah dark fantasy dan sabit, atau Skin 2 Arcane Wanderer dengan ponco zamrud dan tongkat kristal.'
                  : 'Pilih setelan Jas Lab Standar, Skin 1 unggulan Crystal Ranger bertema kristal futuristik, atau Skin 2 Celestial Researcher dengan jubah putih-emas dan astrolab kosmik.'}
            </p>
          </div>

          {/* Character Selector Tabs */}
          <div className="flex flex-wrap gap-2">
            {SHOP_CHARACTERS.map((c) => {
              const active = c.id === selectedCharId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectCharacterTab(c.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#319FD8] bg-[#319FD8] text-white shadow-sm'
                      : 'border-[#B6DFF4] bg-[#F0F8FF] text-[#29445A] hover:bg-[#E1F2FE]'
                  }`}
                >
                  {c.name.replace('Karakter ', '')}
                </button>
              );
            })}
          </div>
        </div>

        {!selectedCharOwned && (
          <div className="p-4 rounded-xl border border-[#EACB73] bg-[#FFFDF3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#29445A]">
            <div className="flex items-center gap-2.5">
              <Lock className="w-4 h-4 text-[#9C7314] shrink-0" />
              <span>
                Kamu belum memiliki <strong>{selectedChar.name}</strong>. Beli karakter dengan{' '}
                <strong className="text-[#9C7314]">{selectedChar.priceGold} Gold</strong> terlebih dahulu agar skinnya dapat dipakai di dalam game.
              </span>
            </div>
            <button
              type="button"
              onClick={() => handlePurchaseCharacter(selectedChar.id)}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#F5DE96] to-[#EACB73] hover:from-[#F2D57E] hover:to-[#DFBC5B] text-[#29445A] font-bold text-xs whitespace-nowrap shrink-0"
            >
              Beli Karakter ({selectedChar.priceGold} Gold)
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Large Interactive Sprite Inspector */}
          <div className="lg:col-span-4 rounded-2xl border border-[#CFEAF8] bg-[#F0F8FF] p-5 flex flex-col items-center text-center space-y-4">
            <div className="w-full flex items-center justify-between text-xs text-[#4B6B84]">
              <span className="font-medium">Pratinjau In-Game</span>
              <span className="text-[#1D82BA] font-bold">{resolvedPreviewSkin.tierLabel}</span>
            </div>

            <div className="w-full py-4 rounded-xl bg-gradient-to-b from-[#FFFFFF] to-[#F4F9FD] border border-[#DCEBFA] flex items-center justify-center">
              <CharacterSpritePreview
                characterId={selectedCharId}
                skinId={resolvedPreviewSkin.id}
                anim={previewPose}
                animate={true}
                isTabActive={isTabActive}
                width={152}
                height={176}
              />
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-[#29445A]">
                {resolvedPreviewSkin.name}
              </h3>
              <p className="text-xs text-[#4B6B84] mt-1 leading-relaxed">
                {resolvedPreviewSkin.description}
              </p>
            </div>

            {/* Pose Switcher */}
            <div className="w-full pt-2 border-t border-[#D8EEFA]">
              <p className="text-[11px] font-medium text-[#4B6B84] mb-2">Uji Animasi Gerakan</p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'idle', label: 'Diam' },
                    { id: 'walk', label: 'Jalan' },
                    { id: 'jump', label: 'Lompat' },
                  ] as { id: PlayerAnimState; label: string }[]
                ).map((pose) => (
                  <button
                    key={pose.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setPreviewPose(pose.id);
                    }}
                    className={`py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      previewPose === pose.id
                        ? 'border-[#319FD8] bg-[#319FD8] text-white'
                        : 'border-[#B6DFF4] bg-[#FFFFFF] text-[#29445A] hover:bg-[#E6F7FF]'
                    }`}
                  >
                    {pose.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Skin Cards for Selected Character */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {selectedCharSkins.map((skin) => {
              const owned = isSkinOwned(profile, skin.id);
              const isEquippedSkin =
                equipped.characterId === selectedCharId && equipped.skinId === skin.id;
              const isActiveOnThisChar = activeSkinForSelectedChar === skin.id;
              const isSelectedPreview = resolvedPreviewSkin.id === skin.id;
              const canAffordXp = profile.xp >= skin.priceXp;

              return (
                <div
                  key={skin.id}
                  className={`rounded-2xl border-2 p-4 flex flex-col justify-between gap-4 transition-all ${
                    isSelectedPreview
                      ? 'border-[#319FD8] bg-[#FFFFFF] shadow-md shadow-[#54BCEB]/20'
                      : 'border-[#D8EEFA] bg-[#F7FBFF] hover:border-[#54BCEB]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={`font-bold ${
                          skin.tier === 'premium'
                            ? 'text-[#16847D]'
                            : skin.tier === 'recolor'
                              ? 'text-[#1D82BA]'
                              : 'text-[#4B6B84]'
                        }`}
                      >
                        {skin.tierLabel}
                      </span>
                      {skin.priceXp === 0 ? (
                        <span className="text-[#16847D] font-bold">Gratis</span>
                      ) : owned ? (
                        <span className="text-[#16847D] font-bold">Dimiliki</span>
                      ) : (
                        <span className="font-mono tabular-nums text-[#1D82BA] font-bold">
                          {skin.priceXp} XP
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setPreviewSkinId(skin.id);
                      }}
                      className="w-full rounded-xl border border-[#DCEBFA] bg-[#FFFFFF] py-2 flex items-center justify-center hover:border-[#54BCEB] transition-colors"
                    >
                      <CharacterSpritePreview
                        characterId={selectedCharId}
                        skinId={skin.id}
                        anim={isSelectedPreview ? previewPose : 'idle'}
                        width={96}
                        height={108}
                        animate={isSelectedPreview}
                        isTabActive={isTabActive}
                      />
                    </button>

                    <div>
                      <h4 className="font-display text-base font-bold text-[#29445A]">{skin.name}</h4>
                      <p className="text-xs text-[#4B6B84] mt-1 leading-relaxed">
                        {skin.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E2F2FA]">
                    {skin.tier === 'base' ? (
                      <button
                        type="button"
                        disabled={!selectedCharOwned || isEquippedSkin}
                        onClick={() => handleEquipSkinClick(skin.id)}
                        className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                          !selectedCharOwned
                            ? 'bg-[#E8F3FB] text-[#7C9BB3] cursor-not-allowed'
                            : isEquippedSkin
                              ? 'bg-[#EFFCF8] text-[#16847D] border border-[#54D6B0] cursor-default'
                              : 'bg-gradient-to-r from-[#54BCEB] to-[#319FD8] hover:from-[#3EB0E5] hover:to-[#248EC6] text-white'
                        }`}
                      >
                        {!selectedCharOwned
                          ? 'Buka Karakter Dulu'
                          : isEquippedSkin
                            ? 'Sedang Dipakai'
                            : isActiveOnThisChar
                              ? 'Aktifkan Karakter Ini'
                              : 'Pakai Bawaan'}
                      </button>
                    ) : owned ? (
                      <button
                        type="button"
                        disabled={isEquippedSkin}
                        onClick={() => handleEquipSkinClick(skin.id)}
                        className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                          isEquippedSkin
                            ? 'bg-[#EFFCF8] text-[#16847D] border border-[#54D6B0] cursor-default'
                            : 'bg-gradient-to-r from-[#54BCEB] to-[#319FD8] hover:from-[#3EB0E5] hover:to-[#248EC6] text-white'
                        }`}
                      >
                        {isEquippedSkin ? 'Sedang Dipakai' : 'Gunakan Skin'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePurchaseSkin(skin.id)}
                        className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                          selectedCharOwned && canAffordXp
                            ? skin.tier === 'premium'
                              ? 'bg-gradient-to-r from-[#25AFA7] to-[#319FD8] hover:from-[#1E9B94] hover:to-[#268EC4] text-white shadow-sm'
                              : 'bg-gradient-to-r from-[#54BCEB] to-[#319FD8] hover:from-[#3EB0E5] hover:to-[#248EC6] text-white shadow-sm'
                            : 'bg-[#E8F3FB] hover:bg-[#DCEEFB] text-[#52728A] border border-[#CBE6F5]'
                        }`}
                      >
                        {!selectedCharOwned
                          ? `Beli (${skin.priceXp} XP)`
                          : canAffordXp
                            ? `Beli (${skin.priceXp} XP)`
                            : `Butuh ${skin.priceXp} XP`}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
});
