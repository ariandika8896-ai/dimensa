import React, { useEffect, useRef, useState } from 'react';
import { PlayableCharacterId } from '../types/game';
import { drawIllustratedHero } from '../game2d/assets2d';
import { PlayerAnimState } from '../game2d/renderer2d';

interface CharacterSpritePreviewProps {
  characterId: PlayableCharacterId;
  skinId: string;
  anim?: PlayerAnimState;
  facing?: 1 | -1;
  width?: number;
  height?: number;
  animate?: boolean;
  isTabActive?: boolean;
  className?: string;
}

export const CharacterSpritePreview: React.FC<CharacterSpritePreviewProps> = React.memo(({
  characterId,
  skinId,
  anim = 'idle',
  facing,
  width = 112,
  height = 132,
  animate = true,
  isTabActive = true,
  className = '',
}) => {
  const resolvedFacing: 1 | -1 = facing ?? 1;
  const useFrontStance = facing === undefined && anim === 'idle';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isInViewport, setIsInViewport] = useState<boolean>(true);
  const [isDocVisible, setIsDocVisible] = useState<boolean>(() =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const onVisChange = () => {
      setIsDocVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInViewport(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const shouldRunLoop = animate && isTabActive && isInViewport && isDocVisible;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW) canvas.width = targetW;
    if (canvas.height !== targetH) canvas.height = targetH;

    let rafId = 0;
    const startTime = performance.now();
    let lastDrawTime = 0;

    const drawFrame = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const scale = Math.min(width / 76, height / 98);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.imageSmoothingEnabled = false;

      // Subtle grounded pixel stage plinth
      const plinthW = Math.round(52 * scale);
      const plinthX = Math.round((width - plinthW) / 2);
      const plinthY = Math.round(height - 14 * scale);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.fillRect(plinthX, plinthY, plinthW, Math.max(4, Math.round(6 * scale)));
      ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.fillRect(plinthX + 4, plinthY, Math.max(8, plinthW - 8), 2);

      // Translate and scale so drawIllustratedHero (36x64 logical px, hat/hair up to -80) sits centered
      ctx.translate(width / 2, plinthY - 4 * scale);
      ctx.scale(scale, scale);

      const animPhase =
        anim === 'walk'
          ? elapsed * 8.5
          : anim === 'run'
            ? elapsed * 13
            : elapsed * 3;

      drawIllustratedHero(
        ctx,
        {
          x: -18,
          y: -64,
          w: 36,
          h: 64,
          facing: resolvedFacing,
          anim,
          animPhase,
          invulnTimer: 0,
          hurtTimer: 0,
          collectFlashTimer: 0,
          characterId,
          skinId,
          frontStance: useFrontStance,
          showCatalogVfx: true,
        },
        elapsed
      );

      ctx.restore();
    };

    const tick = (now: number) => {
      // Cap idle sprite preview at ~30fps to save CPU/GPU while keeping motion crisp
      if (now - lastDrawTime >= 32) {
        lastDrawTime = now;
        drawFrame(now);
      }
      if (shouldRunLoop) {
        rafId = requestAnimationFrame(tick);
      }
    };

    drawFrame(startTime);
    if (shouldRunLoop) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [characterId, skinId, anim, resolvedFacing, useFrontStance, width, height, shouldRunLoop]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: `${width}px`, height: `${height}px` }}
      className={`block select-none ${className}`}
      aria-label={`Pratinjau karakter ${characterId} skin ${skinId}`}
    />
  );
});
