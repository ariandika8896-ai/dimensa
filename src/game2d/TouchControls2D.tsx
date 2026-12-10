import React, { useRef } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, MessageSquare, Pause } from 'lucide-react';

interface TouchControls2DProps {
  onDirectionChange: (dir: -1 | 0 | 1) => void;
  onJumpPress: () => void;
  onJumpRelease: () => void;
  onDescendPress?: () => void;
  onDescendRelease?: () => void;
  ghostMode?: boolean;
  nearNpc: boolean;
  gateUnlocked: boolean;
  onInteractNpc: () => void;
  onPause: () => void;
}

export const TouchControls2D: React.FC<TouchControls2DProps> = ({
  onDirectionChange,
  onJumpPress,
  onJumpRelease,
  onDescendPress,
  onDescendRelease,
  ghostMode = false,
  nearNpc,
  gateUnlocked,
  onInteractNpc,
  onPause,
}) => {
  const activeLeftRef = useRef<number | null>(null);
  const activeRightRef = useRef<number | null>(null);
  const activeJumpRef = useRef<number | null>(null);
  const activeDescendRef = useRef<number | null>(null);

  const syncDirection = () => {
    const left = activeLeftRef.current !== null;
    const right = activeRightRef.current !== null;
    if (left && !right) onDirectionChange(-1);
    else if (right && !left) onDirectionChange(1);
    else onDirectionChange(0);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-end justify-between p-4 sm:p-5">
      {/* Left / Right Touch Directional Pad */}
      <div className="pointer-events-auto flex items-center gap-3">
        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            activeLeftRef.current = e.pointerId;
            syncDirection();
          }}
          onPointerUp={(e) => {
            if (activeLeftRef.current === e.pointerId) {
              activeLeftRef.current = null;
              syncDirection();
            }
          }}
          onPointerCancel={() => {
            activeLeftRef.current = null;
            syncDirection();
          }}
          className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-[#FFFFFF]/90 hover:bg-[#F0F8FF] active:scale-95 text-[#29445A] border-2 border-[#54BCEB]/80 shadow-xl backdrop-blur-sm flex items-center justify-center touch-none select-none"
          aria-label="Gerak ke kiri"
        >
          <ArrowLeft className="w-7 h-7" />
        </button>

        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            activeRightRef.current = e.pointerId;
            syncDirection();
          }}
          onPointerUp={(e) => {
            if (activeRightRef.current === e.pointerId) {
              activeRightRef.current = null;
              syncDirection();
            }
          }}
          onPointerCancel={() => {
            activeRightRef.current = null;
            syncDirection();
          }}
          className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-[#FFFFFF]/90 hover:bg-[#F0F8FF] active:scale-95 text-[#29445A] border-2 border-[#54BCEB]/80 shadow-xl backdrop-blur-sm flex items-center justify-center touch-none select-none"
          aria-label="Gerak ke kanan"
        >
          <ArrowRight className="w-7 h-7" />
        </button>
      </div>

      {/* Right: Mobile Pause + NPC Interact (if nearby) + Ghost Descend + Jump/Fly */}
      <div className="pointer-events-auto flex items-end gap-2.5 sm:gap-3">
        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            onPause();
          }}
          className="w-12 h-12 rounded-2xl bg-[#FFFFFF]/90 hover:bg-[#F0F8FF] active:scale-95 text-[#29445A] border border-[#54BCEB]/80 shadow-xl backdrop-blur-sm flex items-center justify-center touch-none select-none"
          aria-label="Jeda permainan"
        >
          <Pause className="w-5 h-5 text-[#1D82BA]" />
        </button>

        {nearNpc && (
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              onInteractNpc();
            }}
            className="px-4 py-3.5 rounded-2xl bg-[#EACB73] hover:bg-[#DFBC5B] active:scale-95 text-[#29445A] font-display font-extrabold text-sm border-2 border-white shadow-xl inline-flex items-center gap-2 touch-none select-none"
          >
            <MessageSquare className="w-5 h-5" />
            <span>{gateUnlocked ? 'Bicara NPC (E)' : 'Interaksi NPC (E)'}</span>
          </button>
        )}

        {ghostMode && (
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              e.currentTarget.setPointerCapture(e.pointerId);
              activeDescendRef.current = e.pointerId;
              onDescendPress?.();
            }}
            onPointerUp={(e) => {
              if (activeDescendRef.current === e.pointerId) {
                activeDescendRef.current = null;
                onDescendRelease?.();
              }
            }}
            onPointerCancel={() => {
              activeDescendRef.current = null;
              onDescendRelease?.();
            }}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-[#818CF8] to-[#4F46E5] active:scale-95 text-white font-display font-extrabold text-[10px] border-2 border-white shadow-2xl flex flex-col items-center justify-center gap-0.5 touch-none select-none"
            aria-label="Turun (Mode Hantu)"
          >
            <ArrowDown className="w-5 h-5" />
            <span>TURUN</span>
          </button>
        )}

        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            activeJumpRef.current = e.pointerId;
            onJumpPress();
          }}
          onPointerUp={(e) => {
            if (activeJumpRef.current === e.pointerId) {
              activeJumpRef.current = null;
              onJumpRelease();
            }
          }}
          onPointerCancel={() => {
            activeJumpRef.current = null;
            onJumpRelease();
          }}
          className={`w-20 h-20 rounded-full active:scale-95 text-white font-display font-extrabold text-xs border-2 border-white shadow-2xl flex flex-col items-center justify-center gap-0.5 touch-none select-none ${
            ghostMode
              ? 'bg-gradient-to-br from-[#A5B4FC] to-[#6366F1]'
              : 'bg-gradient-to-br from-[#54D6B0] to-[#25AFA7]'
          }`}
          aria-label={ghostMode ? 'Terbang naik' : 'Lompat'}
        >
          <ArrowUp className="w-6 h-6" />
          <span>{ghostMode ? 'TERBANG' : 'LOMPAT'}</span>
        </button>
      </div>
    </div>
  );
};
