import React from 'react';
import welcomeWireframePortrait from '../assets/images/sasuke_pure_wireframe_vs_3d.webp';

export const CyberWelcomeIllustration: React.FC = () => {
  return (
    <div
      className="relative w-full max-w-[440px] sm:max-w-[470px] lg:max-w-[495px] mx-auto select-none"
      aria-label="Ilustrasi Dunia Tiga Dimensi DIMENSA menampilkan perbandingan tahap produksi 3D Sasuke Uchiha antara hasil render 3D realistis final dengan Sharingan merah menyala di sisi kiri dan konstruksi wireframe mesh 3D murni putih kebiruan dengan Rinnegan ungu bertomoe di sisi kanan"
    >
      {/* Soft luminous ambient backdrop (blue / cyan / purple) matching landing page */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[2.25rem] opacity-75 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.28), rgba(37, 175, 167, 0.16) 48%, rgba(124, 58, 237, 0.14) 82%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Balanced Portrait Frame */}
      <div className="relative z-10 aspect-square w-full overflow-hidden rounded-[2rem] border-2 border-[#CBE6F5] bg-gradient-to-br from-white via-[#F0F9FF] to-[#E0F7FA] shadow-[0_22px_50px_-14px_rgba(37,99,235,0.22),0_0_28px_-6px_rgba(6,182,212,0.18)]">
        <img
          src={welcomeWireframePortrait}
          alt="Pembagian 50:50 vertikal Sasuke Uchiha antara render 3D realistis final dengan Sharingan merah menyala di sisi kiri dan konstruksi topologi wireframe 3D murni tanpa tekstur berwarna putih kebiruan dengan Rinnegan ungu bertomoe di sisi kanan"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />

        {/* Subtle inner white-cyan edge highlight for seamless integration */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/70"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
