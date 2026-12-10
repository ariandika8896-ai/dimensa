import React from 'react';
import { Award, Sparkles, X } from 'lucide-react';

export interface RewardNotification {
  id: string;
  title: string;
  subtitle: string;
  kind: 'xp' | 'level' | 'badge';
}

interface RewardToastProps {
  items: RewardNotification[];
  theme?: 'dark' | 'mint';
  topOffsetClass?: string;
  onDismiss: (id: string) => void;
}

export const RewardToast: React.FC<RewardToastProps> = ({
  items,
  theme = 'mint',
  topOffsetClass = 'top-20',
  onDismiss,
}) => {
  if (items.length === 0) return null;
  const isMint = theme === 'mint';

  return (
    <div
      className={`pointer-events-none fixed ${topOffsetClass} left-2.5 sm:left-4 z-50 flex flex-col gap-3 max-w-[290px] sm:max-w-sm w-[calc(100%-1.25rem)] sm:w-auto`}
      aria-live="polite"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className={`pointer-events-auto rounded-xl backdrop-blur-md p-4 flex items-start justify-between gap-3 ${
            isMint
              ? 'border border-[#54BCEB]/50 bg-[#FFFFFF]/95 shadow-xl shadow-[#319FD8]/15'
              : 'border border-cyan-400/50 bg-[#0B132B]/95 shadow-2xl'
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                isMint
                  ? 'bg-[#E6F7FF] border border-[#54BCEB]/45 text-[#319FD8]'
                  : 'bg-cyan-500/20 border border-cyan-400/40 text-cyan-300'
              }`}
            >
              {item.kind === 'badge' ? (
                <Award className={`w-5 h-5 ${isMint ? 'text-[#C2911C]' : 'text-amber-300'}`} />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
            </div>
            <div>
              <p className={`font-display font-bold text-sm ${isMint ? 'text-[#29445A]' : 'text-white'}`}>
                {item.title}
              </p>
              <p className={`text-xs mt-0.5 ${isMint ? 'text-[#4B6B84]' : 'text-slate-300'}`}>
                {item.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onDismiss(item.id)}
            className={`p-1 ${
              isMint ? 'text-[#52728A] hover:text-[#29445A]' : 'text-slate-400 hover:text-white'
            }`}
            aria-label="Tutup notifikasi"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
