import React, { useState } from 'react';
import { ArrowRight, Check, Compass } from 'lucide-react';
import { CategoryType, GradeLevel } from '../types/game';
import { AVATAR_OPTIONS } from '../data/avatars';
import { AvatarView } from './AvatarView';
import { BrandLogo } from './BrandLogo';
import { soundEngine } from '../utils/audio';

interface OnboardingFlowProps {
  onComplete: (data: {
    grade: GradeLevel;
    category: CategoryType;
    nickname: string;
    avatarId: string;
  }) => void;
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete }) => {
  const [nickname, setNickname] = useState('');
  const [avatarId, setAvatarId] = useState(AVATAR_OPTIONS[0].id);
  const [errorMsg, setErrorMsg] = useState('');

  const selectedAvatar = AVATAR_OPTIONS.find((av) => av.id === avatarId) || AVATAR_OPTIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nickname.trim();
    if (trimmed.length < 2) {
      soundEngine.playWrong();
      setErrorMsg('Masukkan nama panggilan minimal 2 karakter agar profilmu dapat dikenali.');
      return;
    }
    if (!AVATAR_OPTIONS.some((av) => av.id === avatarId)) {
      soundEngine.playWrong();
      setErrorMsg('Pilih satu avatar penjelajah terlebih dahulu.');
      return;
    }
    soundEngine.playClick();
    onComplete({
      grade: 'UMUM',
      category: 'UMUM',
      nickname: trimmed,
      avatarId,
    });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F0F8FF] py-8 sm:py-12 px-4 sm:px-6 flex items-center">
      <div className="max-w-4xl w-full mx-auto space-y-6">
        <div className="flex items-center justify-between gap-4">
          <BrandLogo size="sm" theme="mint" />
          <span className="text-xs sm:text-sm font-medium text-[#4B6B84]">
            Persiapan Profil Penjelajah
          </span>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-6 sm:p-8 shadow-[0_16px_38px_-16px_rgba(49,159,216,0.22)] space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2F2FA]">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1D82BA]">
                <Compass className="w-4 h-4 shrink-0" />
                <span>Profil Awal Pemain</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#29445A] [text-wrap:balance]">
                Buat Profil Penjelajah
              </h1>
              <p className="text-sm sm:text-base text-[#4B6B84]">
                Masukkan nama panggilan dan pilih avatar penjelajahmu untuk langsung masuk ke Dashboard.
              </p>
            </div>

            {/* Live Preview Card */}
            <div className="flex items-center gap-3.5 px-4 py-3 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8] shrink-0">
              <AvatarView avatarId={avatarId} size="md" theme="mint" />
              <div className="min-w-0">
                <p className="text-xs text-[#4B6B84]">Pratinjau Profil</p>
                <p className="font-display font-bold text-base text-[#29445A] truncate max-w-[160px]">
                  {nickname.trim() || 'Penjelajah Baru'}
                </p>
                <p className="text-xs font-medium text-[#1D82BA] truncate">
                  {selectedAvatar.name}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label
                htmlFor="nickname-input"
                className="block text-sm font-semibold text-[#29445A] mb-2"
              >
                Nama Panggilan (Nickname)
              </label>
              <input
                id="nickname-input"
                type="text"
                maxLength={24}
                value={nickname}
                onChange={(e) => {
                  setNickname(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Contoh: Aris_Explorer"
                autoFocus
                className="w-full sm:max-w-md px-4 py-3 rounded-xl border border-[#B6DFF4] bg-[#F0F8FF] text-[#29445A] placeholder-[#7C9BB3] focus:outline-none focus:border-[#319FD8] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#54BCEB]/40 transition-colors"
              />
              {errorMsg && (
                <p className="mt-2 text-sm text-[#C83E53] font-medium" role="alert">
                  {errorMsg}
                </p>
              )}
            </div>

            <div>
              <p className="block text-sm font-semibold text-[#29445A] mb-3">
                Pilih Avatar Penjelajah
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {AVATAR_OPTIONS.map((av) => {
                  const selected = avatarId === av.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setAvatarId(av.id);
                      }}
                      className={`p-3.5 rounded-xl border-2 text-left flex items-center justify-between gap-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#319FD8] ${
                        selected
                          ? 'border-[#319FD8] bg-[#E6F7FF] shadow-sm shadow-[#54BCEB]/20'
                          : 'border-[#D8EEFA] bg-[#F7FBFF] hover:border-[#54BCEB]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <AvatarView avatarId={av.id} size="md" theme="mint" />
                        <div className="min-w-0">
                          <p className="font-display font-bold text-sm text-[#29445A] truncate">
                            {av.name}
                          </p>
                          <p className="text-xs text-[#4B6B84] truncate">{av.role}</p>
                        </div>
                      </div>
                      {selected && (
                        <span className="w-6 h-6 rounded-full bg-[#319FD8] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E2F2FA] flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-[#319FD8] to-[#25AFA7] hover:from-[#268EC4] hover:to-[#1E9B94] text-white font-display font-semibold text-sm sm:text-base shadow-md shadow-[#319FD8]/25 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#319FD8]"
            >
              <span>Masuk ke Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
