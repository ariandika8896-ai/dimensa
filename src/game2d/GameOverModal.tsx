import React from 'react';
import { Compass, RotateCcw, Skull } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface GameOverModalProps {
  levelNumber: number;
  coinsCollectedInRun: number;
  mysteryCompleted: number;
  totalMysteryBlocks: number;
  onRetryLevel: () => void;
  onExitToWorldMap: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  levelNumber,
  coinsCollectedInRun,
  mysteryCompleted,
  totalMysteryBlocks,
  onRetryLevel,
  onExitToWorldMap,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B3A4B]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-over-title"
    >
      <div className="w-full max-w-md rounded-2xl border-2 border-[#F4A3B0] bg-[#FFFFFF] p-6 sm:p-8 text-center space-y-5 shadow-[0_24px_60px_-15px_rgba(27,58,75,0.28)] text-[#29445A]">
        <div className="w-20 h-20 rounded-2xl bg-[#FFF1F3] border border-[#F4A3B0] flex items-center justify-center mx-auto">
          <Skull className="w-10 h-10 text-[#C83E53]" />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#C83E53]">
            NYAWA HABIS (0 / 3)
          </p>
          <h2
            id="game-over-title"
            className="font-display text-3xl font-extrabold text-[#29445A] mt-1"
          >
            GAME OVER
          </h2>
          <p className="text-sm text-[#4B6B84] mt-2 leading-relaxed">
            Seluruh nyawa petualangmu di Level {levelNumber} telah habis. Jangan menyerah — perhatikan jarak lompatan jurang dan rintangan!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-left">
          <div className="p-3 rounded-xl bg-[#FFFDF3] border border-[#EACB73]/80">
            <p className="text-xs text-[#7A5E18]">Gold Terkumpul</p>
            <p className="font-mono tabular-nums text-lg font-bold text-[#9C7314] mt-0.5">
              +{coinsCollectedInRun * 10} Gold
            </p>
          </div>
          <div className="p-3 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
            <p className="text-xs text-[#4B6B84]">Kotak Misteri</p>
            <p className="font-mono tabular-nums text-lg font-bold text-[#1D82BA] mt-0.5">
              {mysteryCompleted}/{totalMysteryBlocks}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onRetryLevel();
            }}
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#54D6B0] to-[#319FD8] hover:from-[#42C69F] hover:to-[#248EC6] text-white font-display font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-md shadow-[#319FD8]/20 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ulangi Level</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onExitToWorldMap();
            }}
            className="flex-1 py-3 px-4 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] text-[#29445A] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Compass className="w-4 h-4 text-[#1D82BA]" />
            <span>Kembali ke Peta Dunia</span>
          </button>
        </div>
      </div>
    </div>
  );
};
