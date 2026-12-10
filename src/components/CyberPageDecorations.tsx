import React from 'react';
import { GAME_IMAGES } from '../data/assets';

interface CyberPageDecorationsProps {
  variant: 'materials' | 'videos';
  slideNumber?: number;
}

interface BijuuWireframePairMeta {
  upperSrc: string;
  lowerSrc: string;
  mirrorUpper?: boolean;
  label: string;
}

const SLIDE_BIJUU_WIREFRAME_MAP: Record<number, BijuuWireframePairMeta> = {
  1: {
    upperSrc: GAME_IMAGES.wfShukakuP1,
    lowerSrc: GAME_IMAGES.wfShukakuP2,
    label: 'Sketsa Wireframe 3D Shukaku (Ichibi)',
  },
  2: {
    upperSrc: GAME_IMAGES.wfMatatabiP1,
    lowerSrc: GAME_IMAGES.wfMatatabiP2,
    mirrorUpper: true,
    label: 'Sketsa Wireframe 3D Matatabi (Nibi)',
  },
  3: {
    upperSrc: GAME_IMAGES.wfIsobuP1,
    lowerSrc: GAME_IMAGES.wfIsobuP2,
    mirrorUpper: true,
    label: 'Sketsa Wireframe 3D Isobu (Sanbi)',
  },
  4: {
    upperSrc: GAME_IMAGES.wfSonGokuP1,
    lowerSrc: GAME_IMAGES.wfSonGokuP2,
    label: 'Sketsa Wireframe 3D Son Goku (Yonbi)',
  },
  5: {
    upperSrc: GAME_IMAGES.wfSaikenP1,
    lowerSrc: GAME_IMAGES.wfSaikenP2,
    mirrorUpper: true,
    label: 'Sketsa Wireframe 3D Saiken (Rokubi)',
  },
  6: {
    upperSrc: GAME_IMAGES.wfChomeiP1,
    lowerSrc: GAME_IMAGES.wfChomeiP2,
    mirrorUpper: true,
    label: 'Sketsa Wireframe 3D Chomei (Nanabi)',
  },
  7: {
    upperSrc: GAME_IMAGES.wfGyukiP1,
    lowerSrc: GAME_IMAGES.wfGyukiP2,
    label: 'Sketsa Wireframe 3D Gyuki (Hachibi)',
  },
  8: {
    upperSrc: GAME_IMAGES.wfKuramaP1,
    lowerSrc: GAME_IMAGES.wfKuramaP2,
    label: 'Sketsa Wireframe 3D Kurama (Kyuubi)',
  },
};

interface WireframeSketchFigureProps {
  src: string;
  alt: string;
  mirror?: boolean;
  className?: string;
}

const WireframeSketchFigure: React.FC<WireframeSketchFigureProps> = ({
  src,
  alt,
  mirror = false,
  className = '',
}) => (
  <div className={`relative flex flex-col items-center justify-end ${className}`}>
    {/* Subtle pale-white ambient halo so white wireframe geometry integrates smoothly on #F0F8FF */}
    <div
      className="pointer-events-none absolute inset-1 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.58)_0%,rgba(240,248,255,0)_72%)]"
      aria-hidden="true"
    />
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      decoding="async"
      className={`relative w-full h-auto max-h-full object-contain select-none opacity-[0.88] saturate-[0.75] contrast-[0.94] brightness-[1.02] drop-shadow-[0_10px_18px_rgba(41,68,90,0.08)] transition-opacity duration-300 ${
        mirror ? '-scale-x-100' : ''
      }`}
    />
    {/* Soft ambient contact shadow */}
    <div
      className="relative -mt-1.5 h-2 w-3/5 rounded-full bg-[#29445A]/8 blur-[4px]"
      aria-hidden="true"
    />
  </div>
);

export const CyberPageDecorations: React.FC<CyberPageDecorationsProps> = ({
  variant,
  slideNumber = 1,
}) => {
  if (variant === 'videos') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      >
        {/* Left Gutters: Top-Left 3D Character Base Mesh Sketch & Bottom-Left 3D Modeling Tools */}
        <div className="hidden min-[1240px]:flex flex-col justify-between items-start absolute top-20 bottom-14 left-3 min-[1400px]:left-5 min-[1560px]:left-7 w-[124px] min-[1400px]:w-[164px] min-[1560px]:w-[196px]">
          <WireframeSketchFigure
            src={GAME_IMAGES.wfVideoCharSketch}
            alt="Sketsa dasar konstruksi wireframe karakter 3D tahap awal"
            className="w-full"
          />
          <WireframeSketchFigure
            src={GAME_IMAGES.wfVideoModelingTools}
            alt="Sketsa wireframe peralatan menggambar dan pemodelan 3D"
            className="w-full"
          />
        </div>

        {/* Right Gutters: Top-Right 3D Stylus & Drawing Tablet & Bottom-Right 3D Gizmo, Camera & Timeline */}
        <div className="hidden min-[1240px]:flex flex-col justify-between items-end absolute top-20 bottom-14 right-3 min-[1400px]:right-5 min-[1560px]:right-7 w-[124px] min-[1400px]:w-[164px] min-[1560px]:w-[196px]">
          <WireframeSketchFigure
            src={GAME_IMAGES.wfVideoStylusTablet}
            alt="Sketsa wireframe tablet gambar dan stylus pena digital 3D"
            className="w-full"
          />
          <WireframeSketchFigure
            src={GAME_IMAGES.wfVideoGizmoCamera}
            alt="Sketsa wireframe gizmo sumbu XYZ, kamera virtual, dan lintasan keyframe 3D"
            className="w-full"
          />
        </div>
      </div>
    );
  }

  const bijuu = SLIDE_BIJUU_WIREFRAME_MAP[slideNumber] || SLIDE_BIJUU_WIREFRAME_MAP[1];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Upper-Left Bijuu Wireframe (Pose 1): lowered slightly for balanced top alignment, scrolls naturally */}
      <div className="hidden lg:block absolute top-56 xl:top-60 min-[1400px]:top-64 left-2.5 xl:left-4 min-[1400px]:left-5 min-[1540px]:left-6 w-[92px] xl:w-[128px] min-[1400px]:w-[152px] min-[1540px]:w-[176px]">
        <WireframeSketchFigure
          key={`bijuu-wf-upper-left-${slideNumber}`}
          src={bijuu.upperSrc}
          alt={`${bijuu.label} pose berdiri`}
          mirror={bijuu.mirrorUpper}
          className="w-full"
        />
      </div>

      {/* Lower-Right Bijuu Wireframe (Pose 2): raised slightly from footer edge, staggered diagonally */}
      <div className="hidden lg:block absolute bottom-40 xl:bottom-44 min-[1400px]:bottom-48 right-2.5 xl:right-4 min-[1400px]:right-5 min-[1540px]:right-6 w-[92px] xl:w-[128px] min-[1400px]:w-[152px] min-[1540px]:w-[176px]">
        <WireframeSketchFigure
          key={`bijuu-wf-lower-right-${slideNumber}`}
          src={bijuu.lowerSrc}
          alt={`${bijuu.label} pose santai`}
          className="w-full"
        />
      </div>
    </div>
  );
};
