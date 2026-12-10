import React from 'react';
import { CyberDiagramKey } from '../types/game';
import { GAME_IMAGES } from '../data/assets';

interface DiagramMeta {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

const DIAGRAM_META: Record<CyberDiagramKey, DiagramMeta> = {
  animasi_2d_3d: {
    title: 'Perbandingan Karakter Animasi 2D dan 3D',
    subtitle: 'Bandingkan karakter 2D datar (sumbu X dan Y) dengan karakter 3D bervolume (sumbu X, Y, dan Z).',
    imageSrc: GAME_IMAGES.slide1AnimasiPerbandingan,
    imageAlt:
      'Ilustrasi perbandingan Gaara (Jinchūriki Shukaku) animasi 2D datar bersumbu X-Y dan Gaara animasi 3D bervolume bersumbu X-Y-Z',
  },
  karakter_wireframe: {
    title: 'Struktur Karakter 3D dan Wireframe (Mesh)',
    subtitle: 'Mengenal Vertex, Edge, Face, bentuk geometris dasar (primitive), serta transformasi gizmo 3D.',
    imageSrc: GAME_IMAGES.slide2KarakterWireframe,
    imageAlt:
      'Ilustrasi karakter Yugito Nii 3D dan struktur wireframe memperlihatkan Vertex, Edge, Face, bentuk dasar primitive, dan gizmo XYZ',
  },
  modeling_blender: {
    title: 'Dasar Pemodelan 3D di Software Blender',
    subtitle: 'Membentuk karakter 3D menggunakan teknik dasar pemodelan serta alat Move, Rotate, Scale di 3D Viewport.',
    imageSrc: GAME_IMAGES.slide3BlenderModeling,
    imageAlt:
      'Tampilan ruang kerja software pemodelan 3D Blender menampilkan Yagura Karatachi 3D dengan panah transformasi Move, Rotate, Scale dan Outliner',
  },
  material_tekstur: {
    title: 'Material, Tekstur, dan Pewarnaan Karakter 3D',
    subtitle: 'Bandingkan efek permukaan kasar, halus, logam mengilap, dan kaca bening pada karakter 3D yang sama.',
    imageSrc: GAME_IMAGES.slide4MaterialTekstur,
    imageAlt:
      'Empat patung karakter 3D Rōshi dengan variasi material: kasar matte kayu, halus warna matte, logam mengilap, dan kaca bening transparan',
  },
  rigging_armature: {
    title: 'Rigging & Armature: Kerangka Gerak Karakter 3D',
    subtitle: 'Memasang tulang digital (Bone) di dalam tubuh karakter sehingga lengan, kaki, dan kepala siap digerakkan.',
    imageSrc: GAME_IMAGES.slide5RiggingTulang,
    imageAlt:
      'Karakter 3D Utakata dengan tampilan X-ray semi-transparan memperlihatkan kerangka tulang anatomi manusia lengkap berwarna putih kebiruan (tengkorak, tulang belakang, rusuk, selangka, lengan, tangan, panggul, kaki) beserta cincin kontrol sendi kuning pada bahu, siku, pergelangan tangan, pinggul, lutut, dan pergelangan kaki',
  },
  teknik_animasi_keyframe: {
    title: 'Teknik Dasar Animasi: Pose Gerakan & Keyframe',
    subtitle: 'Merangkai pose melompat pada Timeline dengan merekam penanda Keyframe posisi, rotasi, dan ukuran.',
    imageSrc: GAME_IMAGES.slide6PoseKeyframe,
    imageAlt:
      'Karakter Fū 3D dalam tiga pose gerakan melompat sepanjang lintasan lengkung di atas Timeline berpenanda Keyframe wajik pada Frame 0, 15, dan 30',
  },
  kamera_lighting_render: {
    title: 'Kamera, Pencahayaan, dan Proses Rendering',
    subtitle: 'Menata sudut pandang kamera serta sorot lampu di panggung 3D sebelum menghasilkan visual/video final.',
    imageSrc: GAME_IMAGES.slide7KameraRender,
    imageAlt:
      'Diagram produksi 3D menghubungkan adegan Killer Bee dengan dua lampu sorot studio dan kamera virtual menuju monitor hasil render akhir di hutan cerah',
  },
  proses_penerapan_3d: {
    title: 'Alur Lengkap Produksi & Penerapan Animasi 3D',
    subtitle: 'Kolase 6 tahap pembuatan animasi 3D dari ide konsep hingga hasil render akhir beserta penerapannya di dunia nyata.',
    imageSrc: GAME_IMAGES.slide8ProsesAnimasi3d,
    imageAlt:
      'Kolase enam tahap proses pembuatan animasi 3D menggunakan karakter Naruto Uzumaki mulai dari sketsa konsep, pemodelan, material tekstur, kamera pencahayaan, keyframing animasi, hingga hasil render akhir',
  },
};

interface CyberSecurityDiagramProps {
  diagramKey: CyberDiagramKey;
  compact?: boolean;
  interactive?: boolean;
  caption?: string;
}

export const CyberSecurityDiagram: React.FC<CyberSecurityDiagramProps> = React.memo(({
  diagramKey,
  compact = false,
  caption,
}) => {
  const meta = DIAGRAM_META[diagramKey] || DIAGRAM_META.animasi_2d_3d;

  return (
    <div
      className={`rounded-2xl border border-[#38BDF8]/40 bg-[#08162B] text-white overflow-hidden shadow-[0_12px_30px_-14px_rgba(37,99,235,0.35)] ${
        compact ? 'p-3 space-y-2.5' : 'p-4 sm:p-5 space-y-3.5'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
            Ilustrasi Dunia Animasi 3D
          </p>
          <h3 className={`font-display font-bold text-white ${compact ? 'text-base' : 'text-base sm:text-lg'}`}>
            {meta.title}
          </h3>
          {!compact && (
            <p className="text-sm text-[#BAE6FD] mt-0.5 leading-relaxed">{meta.subtitle}</p>
          )}
        </div>
      </div>

      <div className="rounded-xl overflow-hidden border border-[#38BDF8]/25 bg-[#061224]">
        <img
          src={meta.imageSrc}
          alt={meta.imageAlt}
          referrerPolicy="no-referrer"
          decoding="async"
          className="w-full h-auto block object-cover"
        />
      </div>

      {caption && (
        <p className="text-sm text-[#BAE6FD] px-1 leading-relaxed">{caption}</p>
      )}
    </div>
  );
});
