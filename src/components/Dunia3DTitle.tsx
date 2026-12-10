import React from 'react';

export interface Dunia3DTitleProps {
  /**
   * - 'stacked': WelcomeView layout
   * - 'inline': HomeView layout
   */
  layout?: 'stacked' | 'inline';
  className?: string;
}

/**
 * Shared DUNIA ANIMASI 3D plain typographic heading used on WelcomeView and HomeView
 * with consistent DIMENSA font family, gradient palette, and balanced proportions.
 */
export const Dunia3DTitle: React.FC<Dunia3DTitleProps> = ({
  layout = 'stacked',
  className = '',
}) => {
  const isInline = layout === 'inline';

  const sizeClass = isInline
    ? 'text-[1.45rem] sm:text-[2.1rem] lg:text-[2.05rem] xl:text-[2.45rem] leading-[1.08]'
    : 'text-[1.65rem] sm:text-[2.3rem] lg:text-[2.25rem] xl:text-[2.65rem] leading-[1.08]';

  return (
    <h1
      className={`font-display font-extrabold uppercase tracking-[0.03em] bg-gradient-to-r from-[#06B6D4] via-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(255,255,255,0.88)] select-none [text-wrap:balance] ${sizeClass} ${className}`}
    >
      DUNIA ANIMASI 3D
    </h1>
  );
};
