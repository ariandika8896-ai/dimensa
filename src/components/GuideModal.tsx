import React, { useEffect } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Compass,
  HelpCircle,
  PlayCircle,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BrandWordmark } from './BrandLogo';
import { soundEngine } from '../utils/audio';

interface GuideModalProps {
  open: boolean;
  onClose: () => void;
}

const GUIDE_SECTIONS = [
  {
    number: '1',
    title: 'Materi',
    description:
      'Mempelajari 8 slide materi Mengenal Dunia Animasi Tiga Dimensi (3D): pengenalan, karakter & wireframe, modeling Blender, material, rigging, keyframe, kamera & rendering.',
    icon: BookOpen,
    iconBoxClass: 'bg-[#E6F7FF] text-[#2563EB] border-[#B6DFF4]',
  },
  {
    number: '2',
    title: 'Video',
    description:
      'Menonton video pembelajaran yang membantu memahami konsep dunia animasi tiga dimensi dan teknik animasi melalui penjelasan visual.',
    icon: PlayCircle,
    iconBoxClass: 'bg-[#EFFCF8] text-[#0891B2] border-[#99E2D8]',
  },
  {
    number: '3',
    title: 'Peta Dunia',
    description:
      'Menjelajahi peta dunia yang terdiri dari berbagai wilayah dengan tema dan tantangan seputar Dunia Animasi Tiga Dimensi (3D).',
    icon: Compass,
    iconBoxClass: 'bg-[#E6F7FF] text-[#1D7FB4] border-[#B6DFF4]',
  },
  {
    number: '4',
    title: 'Shop',
    description:
      'Mengunjungi toko yang menyediakan berbagai item, karakter, dan skin menggunakan koin Gold yang tersedia di dalam platform.',
    icon: ShoppingBag,
    iconBoxClass: 'bg-[#FFFDF4] text-[#9C7314] border-[#EACB73]/80',
  },
];

export const GuideModal: React.FC<GuideModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#15283B]/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dimensa-guide-title"
    >
      {/* Clickable backdrop */}
      <div
        className="fixed inset-0"
        onClick={() => {
          soundEngine.playClick();
          onClose();
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-[#CBE6F5] bg-[#FFFFFF] shadow-[0_24px_60px_-18px_rgba(37,99,235,0.28)] max-h-[86vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#E3F3FC] bg-gradient-to-r from-[#F4FAFF] via-[#FFFFFF] to-[#F5F3FF] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] via-[#319FD8] to-[#7C3AED] text-white flex items-center justify-center shrink-0 shadow-sm">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="dimensa-guide-title"
                className="font-display text-lg sm:text-xl font-bold text-[#16293A] leading-tight"
              >
                Petunjuk Penggunaan <BrandWordmark theme="mint" className="text-lg sm:text-xl ml-0.5" />
              </h2>
              <p className="text-xs sm:text-sm text-[#4B6B84] truncate">
                Panduan singkat fitur utama website DUNIA ANIMASI 3D
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="p-2 rounded-lg border border-[#CBE6F5] bg-[#F0F8FF] text-[#29445A] hover:bg-[#E1F2FE] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#319FD8]"
            aria-label="Tutup jendela petunjuk"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Structured Guide Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-3">
          {GUIDE_SECTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.number}
                className="rounded-xl border border-[#D8EEFA] bg-[#F8FCFF] p-3.5 sm:p-4 flex items-start gap-3.5"
              >
                <div
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${item.iconBoxClass}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#16293A]">
                    {item.number}. {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#4B6B84] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Back / Close Action */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-[#E3F3FC] bg-[#F8FCFF] flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#319FD8] to-[#7C3AED] hover:from-[#1D4ED8] hover:via-[#268EC4] hover:to-[#6D28D9] text-white font-display font-semibold text-sm shadow-md shadow-[#319FD8]/20 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#319FD8]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali</span>
          </button>
        </div>
      </div>
    </div>
  );
};
