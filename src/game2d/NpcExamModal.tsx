import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  KeyRound,
  Lock,
  RotateCcw,
  Shield,
  X,
  XCircle,
} from 'lucide-react';
import {
  CategoryType,
  GradeLevel,
  LiveQuizSession,
  NpcActiveAttemptState,
  NpcAttemptQuestionRecord,
} from '../types/game';
import {
  applyOptionOrderToQuestion,
  getQuestionCorrectSummary,
  NpcExamPayload,
} from './questionBank';
import { formatGradeCategoryLabel, getLevelMechanism } from './levelMechanisms';
import { ActivityChallengeWidget, ActivityEvaluationResult } from './ActivityChallengeWidget';
import { soundEngine } from '../utils/audio';
import { saveLiveQuizSession } from '../utils/storage';

interface NpcExamModalProps {
  exam: NpcExamPayload;
  attemptState: NpcActiveAttemptState;
  accountId: string;
  nickname: string;
  levelNumber: number;
  bankId: string;
  grade: GradeLevel;
  category: CategoryType;
  runCount?: number;
  gateAlreadyUnlocked: boolean;
  availableTokenClues?: number;
  onConsumeTokenClue?: () => boolean;
  onClose: () => void;
  onAnswerQuestion: (record: NpcAttemptQuestionRecord, nextIndex: number) => void;
  onRetryFailedExam: (failedSummary: { correctCount: number; totalCount: number }) => void;
  onExamSuccess: (summary: {
    correctCount: number;
    totalCount: number;
    scorePercent: number;
    xpEarned: number;
    pointsEarned: number;
    records: NpcAttemptQuestionRecord[];
  }) => void;
}

function getNpcQuestionFeedback(
  levelNumber: number,
  npcName: string,
  isCorrect: boolean
): { title: string; message: string } {
  if (isCorrect) {
    switch (levelNumber) {
      case 1:
        return {
          title: 'LUAR BIASA! FONDASI ANIMASI 3D KOKOH!',
          message: `${npcName}: "Pemahamanmu terhadap konsep animasi tiga dimensi (3D), perbedaan 2D vs 3D, dan ciri khasnya sangat tepat!"`,
        };
      case 2:
        return {
          title: 'HEBAT! STRUKTUR KARAKTER TERKUASAI!',
          message: `${npcName}: "Kamu jeli memahami bentuk dasar objek 3D serta unsur Vertex, Edge, dan Face pada karakter!"`,
        };
      case 3:
        return {
          title: 'PEMODELAN BLENDER MANTAP!',
          message: `${npcName}: "Penguasaanmu atas dasar 3D modeling, Extrude, Move, Rotate, Scale, serta ruang kerja Blender mengagumkan!"`,
        };
      case 4:
        return {
          title: 'MATERIAL & TEKSTUR TAJAM!',
          message: `${npcName}: "Kamu mengerti fungsi tekstur, pewarnaan, serta permukaan kasar, halus, dan mengkilap dengan cermat!"`,
        };
      case 5:
        return {
          title: 'RIGGING & ARMATURE DIPAHAMI!',
          message: `${npcName}: "Penjelasanmu mengenai Rigging, fungsi tulang Bone, serta hierarki Armature sudah tepat sasaran!"`,
        };
      case 6:
        return {
          title: 'TEKNIK ANIMASI & KEYFRAME LANCAR!',
          message: `${npcName}: "Kamu mahir merangkai gerakan karakter memakai Timeline, Keyframe, posisi, rotasi, dan ukuran!"`,
        };
      case 7:
        return {
          title: 'KAMERA, CAHAYA & RENDER TEPAT!',
          message: `${npcName}: "Pemahamanmu terhadap sudut pandang kamera, pencahayaan adegan, dan proses Rendering sangat akurat!"`,
        };
      case 8:
        return {
          title: 'ALUR PRODUKSI 3D MENGAGUMKAN!',
          message: `${npcName}: "Kamu menguasai tahapan pembuatan animasi 3D dari awal hingga akhir beserta peluang kreatifnya!"`,
        };
      case 9:
        return {
          title: 'SINTESIS ASET & GERAKAN HEBAT!',
          message: `${npcName}: "Paduan konsep karakter, modeling, material, rigging, hingga keyframe berhasil kamu kuasai!"`,
        };
      case 10:
        return {
          title: 'KREATOR ANIMASI 3D SEJATI!',
          message: `${npcName}: "Penguasaan seluruh materi Dunia Animasi Tiga Dimensi (3D)-mu menaklukkan Kerajaan Naga!"`,
        };
      default:
        return {
          title: 'LUAR BIASA! JAWABANMU BENAR!',
          message: `${npcName}: "Jawabanmu tepat sasaran. Pertahankan fokusmu!"`,
        };
    }
  }

  return {
    title: 'JAWABAN BELUM TEPAT!',
    message: `${npcName}: "Jawabanmu kali ini belum benar. Cermati pembahasan dan referensinya agar lebih tepat!"`,
  };
}

const PixelGuardianPortrait: React.FC = () => (
  <svg viewBox="0 0 24 26" shapeRendering="crispEdges" className="w-24 h-26 sm:w-28 sm:h-30 mx-auto" aria-hidden="true">
    <rect x="0" y="0" width="24" height="26" fill="#0F172A" />
    <rect x="1" y="1" width="22" height="24" fill="#172554" />
    <rect x="2" y="6" width="2" height="20" fill="#D97706" />
    <rect x="1" y="3" width="4" height="4" fill="#FACC15" />
    <rect x="2" y="4" width="2" height="2" fill="#38BDF8" />
    <rect x="15" y="1" width="3" height="2" fill="#38BDF8" />
    <rect x="16" y="0" width="2" height="1" fill="#7DD3FC" />
    <rect x="7" y="2" width="10" height="2" fill="#1E293B" />
    <rect x="5" y="4" width="14" height="2" fill="#0F172A" />
    <rect x="6" y="5" width="12" height="1" fill="#FACC15" />
    <rect x="8" y="6" width="8" height="7" fill="#FDE68A" />
    <rect x="9" y="8" width="2" height="2" fill="#0F172A" />
    <rect x="13" y="8" width="2" height="2" fill="#0F172A" />
    <rect x="10" y="11" width="4" height="1" fill="#B45309" />
    <rect x="8" y="12" width="8" height="4" fill="#E2E8F0" />
    <rect x="9" y="15" width="6" height="2" fill="#CBD5E1" />
    <rect x="6" y="16" width="12" height="9" fill="#1E3A8A" />
    <rect x="10" y="16" width="4" height="9" fill="#FACC15" />
    <rect x="11" y="17" width="2" height="7" fill="#0284C7" />
    <rect x="5" y="17" width="2" height="6" fill="#1D4ED8" />
    <rect x="17" y="17" width="2" height="6" fill="#1D4ED8" />
    <rect x="6" y="21" width="12" height="1" fill="#F59E0B" />
  </svg>
);

const PixelScarecrowPortrait: React.FC = () => (
  <svg viewBox="0 0 24 26" shapeRendering="crispEdges" className="w-24 h-26 sm:w-28 sm:h-30 mx-auto" aria-hidden="true">
    <rect x="0" y="0" width="24" height="26" fill="#064E3B" />
    <rect x="1" y="1" width="22" height="24" fill="#14532D" />
    <rect x="2" y="6" width="2" height="20" fill="#78350F" />
    <rect x="1" y="4" width="4" height="3" fill="#FACC15" />
    <rect x="2" y="5" width="2" height="1" fill="#FEF08A" />
    <rect x="10" y="1" width="4" height="1" fill="#CA8A04" />
    <rect x="8" y="2" width="8" height="2" fill="#FDE047" />
    <rect x="6" y="4" width="12" height="2" fill="#FBBF24" />
    <rect x="4" y="5" width="16" height="1" fill="#92400E" />
    <rect x="8" y="6" width="8" height="2" fill="#FACC15" />
    <rect x="8" y="8" width="8" height="6" fill="#FDE68A" />
    <rect x="9" y="9" width="2" height="2" fill="#0F172A" />
    <rect x="13" y="9" width="2" height="2" fill="#0F172A" />
    <rect x="9" y="12" width="6" height="1" fill="#78350F" />
    <rect x="7" y="11" width="1" height="2" fill="#FB7185" />
    <rect x="6" y="14" width="12" height="10" fill="#B45309" />
    <rect x="7" y="15" width="4" height="4" fill="#0EA5E9" />
    <rect x="13" y="18" width="4" height="4" fill="#10B981" />
    <rect x="6" y="20" width="12" height="1" fill="#78350F" />
    <rect x="4" y="15" width="2" height="4" fill="#D97706" />
    <rect x="18" y="15" width="2" height="4" fill="#D97706" />
    <rect x="3" y="16" width="1" height="3" fill="#FACC15" />
    <rect x="20" y="16" width="1" height="3" fill="#FACC15" />
    <rect x="8" y="24" width="3" height="2" fill="#FACC15" />
    <rect x="13" y="24" width="3" height="2" fill="#FACC15" />
  </svg>
);

const PixelScarecrowKingPortrait: React.FC = () => (
  <svg viewBox="0 0 24 26" shapeRendering="crispEdges" className="w-24 h-26 sm:w-28 sm:h-30 mx-auto" aria-hidden="true">
    <rect x="0" y="0" width="24" height="26" fill="#2A1008" />
    <rect x="1" y="1" width="22" height="24" fill="#581C0C" />
    <rect x="2" y="7" width="2" height="19" fill="#78350F" />
    <rect x="1" y="4" width="4" height="4" fill="#EA580C" />
    <rect x="2" y="5" width="2" height="2" fill="#FEF08A" />
    <rect x="9" y="0" width="2" height="2" fill="#FACC15" />
    <rect x="12" y="0" width="2" height="2" fill="#FACC15" />
    <rect x="15" y="0" width="2" height="2" fill="#FACC15" />
    <rect x="8" y="2" width="8" height="2" fill="#FACC15" />
    <rect x="11" y="1" width="2" height="2" fill="#EF4444" />
    <rect x="5" y="4" width="14" height="2" fill="#78350F" />
    <rect x="7" y="6" width="10" height="7" fill="#EA580C" />
    <rect x="9" y="6" width="6" height="7" fill="#F97316" />
    <rect x="8" y="8" width="2" height="2" fill="#FEF08A" />
    <rect x="14" y="8" width="2" height="2" fill="#FEF08A" />
    <rect x="9" y="11" width="6" height="1" fill="#FEF08A" />
    <rect x="7" y="13" width="10" height="2" fill="#FACC15" />
    <rect x="5" y="15" width="14" height="10" fill="#991B1B" />
    <rect x="7" y="15" width="10" height="8" fill="#14532D" />
    <rect x="8" y="16" width="3" height="3" fill="#D97706" />
    <rect x="13" y="19" width="3" height="3" fill="#EA580C" />
    <rect x="6" y="20" width="12" height="2" fill="#F59E0B" />
    <rect x="11" y="20" width="2" height="2" fill="#FEF08A" />
    <rect x="4" y="16" width="2" height="4" fill="#FACC15" />
    <rect x="18" y="16" width="2" height="4" fill="#FACC15" />
    <rect x="8" y="24" width="3" height="2" fill="#FACC15" />
    <rect x="13" y="24" width="3" height="2" fill="#FACC15" />
  </svg>
);

const PixelReaperPortrait: React.FC = () => (
  <svg viewBox="0 0 24 26" shapeRendering="crispEdges" className="w-24 h-26 sm:w-28 sm:h-30 mx-auto" aria-hidden="true">
    <rect x="0" y="0" width="24" height="26" fill="#020617" />
    <rect x="1" y="1" width="22" height="24" fill="#052E16" />
    <rect x="2" y="2" width="20" height="22" fill="#0B132B" />
    <rect x="3" y="4" width="2" height="22" fill="#475569" />
    <rect x="4" y="2" width="11" height="3" fill="#94A3B8" />
    <rect x="13" y="4" width="3" height="3" fill="#64748B" />
    <rect x="5" y="4" width="10" height="1" fill="#4ADE80" />
    <rect x="14" y="6" width="2" height="2" fill="#BEF264" />
    <rect x="2" y="2" width="3" height="3" fill="#22C55E" />
    <rect x="8" y="4" width="10" height="2" fill="#0F172A" />
    <rect x="7" y="6" width="12" height="8" fill="#1E293B" />
    <rect x="9" y="7" width="8" height="6" fill="#020617" />
    <rect x="10" y="9" width="2" height="2" fill="#4ADE80" />
    <rect x="14" y="9" width="2" height="2" fill="#4ADE80" />
    <rect x="10" y="9" width="1" height="1" fill="#ECFCCB" />
    <rect x="14" y="9" width="1" height="1" fill="#ECFCCB" />
    <rect x="6" y="14" width="14" height="11" fill="#0F172A" />
    <rect x="8" y="15" width="10" height="9" fill="#1E293B" />
    <rect x="11" y="16" width="4" height="2" fill="#64748B" />
    <rect x="12" y="19" width="2" height="2" fill="#4ADE80" />
    <rect x="4" y="23" width="16" height="2" fill="#14532D" />
    <rect x="7" y="24" width="10" height="1" fill="#22C55E" />
  </svg>
);

const PixelMeteorTitanPortrait: React.FC = () => (
  <svg viewBox="0 0 24 26" shapeRendering="crispEdges" className="w-24 h-26 sm:w-28 sm:h-30 mx-auto" aria-hidden="true">
    <rect x="0" y="0" width="24" height="26" fill="#090512" />
    <rect x="1" y="1" width="22" height="24" fill="#2A0C12" />
    <rect x="2" y="2" width="20" height="22" fill="#431407" />
    <rect x="2" y="3" width="2" height="2" fill="#F97316" />
    <rect x="19" y="4" width="2" height="2" fill="#FACC15" />
    <rect x="7" y="2" width="2" height="3" fill="#44403C" />
    <rect x="15" y="2" width="2" height="3" fill="#44403C" />
    <rect x="8" y="4" width="8" height="7" fill="#1C1917" />
    <rect x="9" y="5" width="6" height="5" fill="#292524" />
    <rect x="9" y="6" width="2" height="2" fill="#F97316" />
    <rect x="13" y="6" width="2" height="2" fill="#F97316" />
    <rect x="10" y="6" width="1" height="1" fill="#FEF08A" />
    <rect x="13" y="6" width="1" height="1" fill="#FEF08A" />
    <rect x="3" y="11" width="5" height="6" fill="#44403C" />
    <rect x="16" y="11" width="5" height="6" fill="#44403C" />
    <rect x="6" y="11" width="12" height="12" fill="#1C1917" />
    <rect x="7" y="12" width="10" height="10" fill="#292524" />
    <rect x="10" y="14" width="4" height="4" fill="#F97316" />
    <rect x="11" y="15" width="2" height="2" fill="#FEF08A" />
    <rect x="7" y="13" width="2" height="1" fill="#EA580C" />
    <rect x="15" y="15" width="2" height="1" fill="#EA580C" />
    <rect x="2" y="18" width="4" height="5" fill="#292524" />
    <rect x="18" y="18" width="4" height="5" fill="#292524" />
    <rect x="3" y="20" width="2" height="1" fill="#F97316" />
    <rect x="19" y="20" width="2" height="1" fill="#F97316" />
    <rect x="5" y="23" width="14" height="2" fill="#EA580C" />
    <rect x="8" y="24" width="8" height="1" fill="#FACC15" />
  </svg>
);

const PixelPharaohPortrait: React.FC = () => (
  <svg viewBox="0 0 24 26" shapeRendering="crispEdges" className="w-24 h-26 sm:w-28 sm:h-30 mx-auto" aria-hidden="true">
    <rect x="0" y="0" width="24" height="26" fill="#1C1206" />
    <rect x="1" y="1" width="22" height="24" fill="#451A03" />
    <rect x="2" y="2" width="20" height="22" fill="#78350F" />
    <rect x="2" y="6" width="2" height="19" fill="#FACC15" />
    <rect x="1" y="3" width="4" height="4" fill="#FDE047" />
    <rect x="2" y="4" width="2" height="2" fill="#0284C7" />
    <rect x="7" y="2" width="10" height="3" fill="#FACC15" />
    <rect x="9" y="2" width="6" height="1" fill="#1D4ED8" />
    <rect x="11" y="1" width="2" height="3" fill="#FDE047" />
    <rect x="11" y="3" width="2" height="1" fill="#EF4444" />
    <rect x="5" y="5" width="3" height="11" fill="#1D4ED8" />
    <rect x="6" y="7" width="2" height="2" fill="#FACC15" />
    <rect x="6" y="11" width="2" height="2" fill="#FACC15" />
    <rect x="16" y="5" width="3" height="11" fill="#1D4ED8" />
    <rect x="16" y="7" width="2" height="2" fill="#FACC15" />
    <rect x="16" y="11" width="2" height="2" fill="#FACC15" />
    <rect x="8" y="5" width="8" height="8" fill="#D97706" />
    <rect x="9" y="6" width="6" height="6" fill="#F59E0B" />
    <rect x="9" y="8" width="2" height="2" fill="#0F172A" />
    <rect x="13" y="8" width="2" height="2" fill="#0F172A" />
    <rect x="10" y="11" width="4" height="1" fill="#78350F" />
    <rect x="11" y="13" width="2" height="4" fill="#0F172A" />
    <rect x="11" y="14" width="2" height="1" fill="#FACC15" />
    <rect x="6" y="16" width="12" height="9" fill="#FEFCE8" />
    <rect x="7" y="15" width="10" height="3" fill="#FACC15" />
    <rect x="8" y="16" width="2" height="2" fill="#0284C7" />
    <rect x="11" y="16" width="2" height="2" fill="#10B981" />
    <rect x="14" y="16" width="2" height="2" fill="#0284C7" />
    <rect x="10" y="21" width="4" height="4" fill="#FACC15" />
  </svg>
);

const PixelVampireKingPortrait: React.FC = () => (
  <svg viewBox="0 0 24 26" shapeRendering="crispEdges" className="w-24 h-26 sm:w-28 sm:h-30 mx-auto" aria-hidden="true">
    <rect x="0" y="0" width="24" height="26" fill="#07040F" />
    <rect x="1" y="1" width="22" height="24" fill="#160B29" />
    <rect x="2" y="2" width="20" height="22" fill="#1E1136" />
    <rect x="16" y="2" width="6" height="6" fill="#B91C1C" />
    <rect x="17" y="3" width="4" height="4" fill="#EF4444" />
    <rect x="2" y="6" width="2" height="19" fill="#475569" />
    <rect x="1" y="3" width="4" height="4" fill="#FACC15" />
    <rect x="2" y="4" width="2" height="2" fill="#EF4444" />
    <rect x="8" y="1" width="2" height="3" fill="#FACC15" />
    <rect x="11" y="0" width="2" height="4" fill="#FDE047" />
    <rect x="14" y="1" width="2" height="3" fill="#FACC15" />
    <rect x="8" y="3" width="8" height="2" fill="#D97706" />
    <rect x="11" y="2" width="2" height="2" fill="#EF4444" />
    <rect x="5" y="9" width="3" height="8" fill="#090710" />
    <rect x="16" y="9" width="3" height="8" fill="#090710" />
    <rect x="6" y="10" width="2" height="6" fill="#B91C1C" />
    <rect x="16" y="10" width="2" height="6" fill="#B91C1C" />
    <rect x="8" y="5" width="8" height="3" fill="#09090B" />
    <rect x="8" y="7" width="8" height="7" fill="#E2E8F0" />
    <rect x="11" y="7" width="2" height="2" fill="#09090B" />
    <rect x="9" y="9" width="2" height="2" fill="#DC2626" />
    <rect x="13" y="9" width="2" height="2" fill="#DC2626" />
    <rect x="9" y="9" width="1" height="1" fill="#FEF08A" />
    <rect x="13" y="9" width="1" height="1" fill="#FEF08A" />
    <rect x="10" y="12" width="4" height="1" fill="#18181B" />
    <rect x="10" y="13" width="1" height="1" fill="#FFFFFF" />
    <rect x="13" y="13" width="1" height="1" fill="#FFFFFF" />
    <rect x="5" y="15" width="14" height="10" fill="#090710" />
    <rect x="7" y="15" width="10" height="9" fill="#7F1D1D" />
    <rect x="10" y="15" width="4" height="9" fill="#18181B" />
    <rect x="11" y="16" width="2" height="3" fill="#FACC15" />
    <rect x="11" y="17" width="2" height="1" fill="#EF4444" />
  </svg>
);

const PixelSnowmanPortrait: React.FC = () => (
  <svg viewBox="0 0 24 26" shapeRendering="crispEdges" className="w-24 h-26 sm:w-28 sm:h-30 mx-auto" aria-hidden="true">
    <rect x="0" y="0" width="24" height="26" fill="#040B1C" />
    <rect x="1" y="1" width="22" height="24" fill="#0B1A3B" />
    <rect x="2" y="2" width="20" height="22" fill="#132954" />
    <rect x="17" y="2" width="4" height="4" fill="#E0F2FE" />
    <rect x="3" y="4" width="1" height="1" fill="#FFFFFF" />
    <rect x="6" y="7" width="1" height="1" fill="#BAE6FD" />
    <rect x="19" y="9" width="1" height="1" fill="#FFFFFF" />
    <rect x="11" y="1" width="2" height="2" fill="#FFFFFF" />
    <rect x="8" y="3" width="8" height="3" fill="#1E40AF" />
    <rect x="8" y="5" width="8" height="1" fill="#BAE6FD" />
    <rect x="7" y="6" width="10" height="2" fill="#1D4ED8" />
    <rect x="8" y="8" width="8" height="7" fill="#E2E8F0" />
    <rect x="9" y="8" width="6" height="6" fill="#FFFFFF" />
    <rect x="9" y="9" width="2" height="1" fill="#64748B" />
    <rect x="13" y="9" width="2" height="1" fill="#64748B" />
    <rect x="9" y="10" width="2" height="2" fill="#0284C7" />
    <rect x="13" y="10" width="2" height="2" fill="#0284C7" />
    <rect x="10" y="10" width="1" height="1" fill="#67E8F9" />
    <rect x="14" y="10" width="1" height="1" fill="#67E8F9" />
    <rect x="11" y="12" width="4" height="1" fill="#F97316" />
    <rect x="14" y="12" width="2" height="1" fill="#EA580C" />
    <rect x="7" y="15" width="10" height="2" fill="#DC2626" />
    <rect x="10" y="15" width="2" height="2" fill="#FACC15" />
    <rect x="14" y="17" width="2" height="5" fill="#B91C1C" />
    <rect x="6" y="17" width="12" height="8" fill="#CBD5E1" />
    <rect x="7" y="17" width="10" height="7" fill="#F8FAFC" />
    <rect x="11" y="18" width="2" height="2" fill="#1E293B" />
    <rect x="11" y="21" width="2" height="2" fill="#1E293B" />
    <rect x="3" y="17" width="3" height="1" fill="#78350F" />
    <rect x="2" y="16" width="1" height="2" fill="#78350F" />
    <rect x="18" y="18" width="3" height="1" fill="#78350F" />
    <rect x="21" y="17" width="1" height="2" fill="#78350F" />
  </svg>
);

const PixelFogKeeperPortrait: React.FC = () => (
  <svg viewBox="0 0 24 26" shapeRendering="crispEdges" className="w-24 h-26 sm:w-28 sm:h-30 mx-auto" aria-hidden="true">
    <rect x="0" y="0" width="24" height="26" fill="#030712" />
    <rect x="1" y="1" width="22" height="24" fill="#07131D" />
    <rect x="2" y="2" width="14" height="3" fill="#14B8A6" opacity="0.45" />
    <rect x="5" y="3" width="10" height="2" fill="#A855F7" opacity="0.35" />
    <rect x="17" y="2" width="4" height="4" fill="#99F6E4" />
    <rect x="18" y="3" width="2" height="2" fill="#020617" />
    <rect x="7" y="4" width="10" height="8" fill="#0B132B" />
    <rect x="8" y="5" width="8" height="6" fill="#162447" />
    <rect x="9" y="6" width="6" height="5" fill="#030712" />
    <rect x="10" y="8" width="1" height="1" fill="#5EEAD4" />
    <rect x="13" y="8" width="1" height="1" fill="#5EEAD4" />
    <rect x="6" y="12" width="12" height="13" fill="#0B132B" />
    <rect x="7" y="12" width="10" height="12" fill="#162447" />
    <rect x="11" y="13" width="2" height="11" fill="#14B8A6" />
    <rect x="3" y="8" width="1" height="17" fill="#64748B" />
    <rect x="2" y="8" width="3" height="1" fill="#94A3B8" />
    <rect x="1" y="10" width="4" height="4" fill="#14B8A6" opacity="0.45" />
    <rect x="2" y="11" width="2" height="2" fill="#CCFBF1" />
  </svg>
);

const PixelDragonKnightPortrait: React.FC = () => (
  <svg viewBox="0 0 24 26" shapeRendering="crispEdges" className="w-24 h-26 sm:w-28 sm:h-30 mx-auto" aria-hidden="true">
    <rect x="0" y="0" width="24" height="26" fill="#0B041E" />
    <rect x="1" y="1" width="22" height="24" fill="#1D0F47" />
    <rect x="16" y="2" width="5" height="5" fill="#FDE047" opacity="0.85" />
    <rect x="2" y="3" width="2" height="16" fill="#E2E8F0" />
    <rect x="2" y="3" width="1" height="15" fill="#F8FAFC" />
    <rect x="1" y="18" width="4" height="2" fill="#FACC15" />
    <rect x="2" y="20" width="2" height="4" fill="#991B1B" />
    <rect x="6" y="1" width="2" height="4" fill="#FACC15" />
    <rect x="16" y="1" width="2" height="4" fill="#FACC15" />
    <rect x="7" y="4" width="10" height="8" fill="#B45309" />
    <rect x="8" y="4" width="8" height="7" fill="#F59E0B" />
    <rect x="10" y="2" width="4" height="3" fill="#DC2626" />
    <rect x="9" y="7" width="6" height="3" fill="#0F172A" />
    <rect x="9" y="8" width="2" height="1" fill="#FEF08A" />
    <rect x="13" y="8" width="2" height="1" fill="#FEF08A" />
    <rect x="5" y="12" width="14" height="13" fill="#7F1D1D" />
    <rect x="7" y="12" width="10" height="11" fill="#D97706" />
    <rect x="8" y="13" width="8" height="8" fill="#FACC15" />
    <rect x="11" y="14" width="2" height="4" fill="#DC2626" />
    <rect x="7" y="19" width="10" height="2" fill="#991B1B" />
  </svg>
);

export const NpcExamModal: React.FC<NpcExamModalProps> = ({
  exam,
  attemptState,
  accountId,
  nickname,
  levelNumber,
  bankId,
  grade,
  category,
  runCount = 0,
  gateAlreadyUnlocked,
  availableTokenClues = 0,
  onConsumeTokenClue,
  onClose,
  onAnswerQuestion,
  onRetryFailedExam,
  onExamSuccess,
}) => {
  const answeredCount = Object.keys(attemptState.answers || {}).length;
  const totalQuestions = exam.questions.length;
  const mechanism = getLevelMechanism(levelNumber, grade, category);
  const trackLabel = formatGradeCategoryLabel(grade, category);

  const initialStage: 'dialogue' | 'quiz' | 'result' =
    !gateAlreadyUnlocked && answeredCount >= totalQuestions && totalQuestions > 0
      ? 'result'
      : !gateAlreadyUnlocked && answeredCount > 0
        ? 'quiz'
        : 'dialogue';

  const [stage, setStage] = useState<'dialogue' | 'quiz' | 'result'>(initialStage);
  const [dialogueStep, setDialogueStep] = useState<0 | 1>(0);
  const [qIndex, setQIndex] = useState(() =>
    Math.min(Math.max(0, attemptState.currentIndex || 0), Math.max(0, totalQuestions - 1))
  );
  const [forceTimeoutTick, setForceTimeoutTick] = useState(0);

  const prevAttemptNumberRef = useRef(attemptState.attemptNumber);

  useEffect(() => {
    if (prevAttemptNumberRef.current !== attemptState.attemptNumber) {
      prevAttemptNumberRef.current = attemptState.attemptNumber;
      setQIndex(0);
      setForceTimeoutTick(0);
    }
  }, [attemptState.attemptNumber]);

  const currentQuestion = exam.questions[qIndex];
  const currentRecord = currentQuestion ? attemptState.answers?.[currentQuestion.id] : undefined;
  const answeredCurrent = Boolean(currentRecord);

  // Determine per-question timer limit (L7: 60s, L8: 65s, L9: 75s, L10: 90s)
  const questionTimeLimit = (() => {
    if (!currentQuestion || stage !== 'quiz') return null;
    return mechanism.npcTimerSeconds;
  })();

  const [timeLeft, setTimeLeft] = useState<number | null>(questionTimeLimit);

  useEffect(() => {
    if (stage !== 'quiz' || !currentQuestion || answeredCurrent || questionTimeLimit === null) {
      setTimeLeft(questionTimeLimit);
      return undefined;
    }
    setTimeLeft(questionTimeLimit);
    const intervalId = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          window.clearInterval(intervalId);
          setForceTimeoutTick((t) => t + 1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [stage, currentQuestion?.id, attemptState.attemptNumber, answeredCurrent, questionTimeLimit]);

  const records: NpcAttemptQuestionRecord[] = exam.questions
    .map((q) => attemptState.answers?.[q.id])
    .filter((r): r is NpcAttemptQuestionRecord => Boolean(r));

  const correctCount = records.filter((r) => r.isCorrect).length;
  const wrongCount = records.length - correctCount;
  const scorePercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  // Minimal 3 dari 4 jawaban benar (3/4 or 4/4 = LULUS)
  const passed = correctCount >= exam.passScoreRequired && totalQuestions > 0;
  const stabilityPercent = Math.min(100, correctCount * 25);

  const xpAccum = records.reduce((acc, r) => acc + (r.isCorrect ? r.xpEarned : 0), 0);
  const pointsAccum = records.reduce((acc, r) => acc + (r.isCorrect ? r.pointsEarned : 0), 0);

  const buildNpcSessionBase = (): Omit<LiveQuizSession, 'updatedAt'> | null => {
    if (!currentQuestion) return null;
    const qOptOrder = exam.optionOrders?.[currentQuestion.id];
    const resolved = applyOptionOrderToQuestion(currentQuestion, qOptOrder);
    return {
      accountId,
      nickname,
      grade,
      category,
      levelNumber,
      bankId,
      mode: 'npc_exam',
      questionIndex: qIndex + 1,
      questionId: currentQuestion.id,
      questionType: currentQuestion.type,
      questionPrompt: currentQuestion.prompt,
      options: resolved.options,
      correctIndex: resolved.correctIndex,
      correctSummary: getQuestionCorrectSummary(currentQuestion, qOptOrder),
      attemptNumber: attemptState.attemptNumber,
    };
  };

  useEffect(() => {
    if (stage !== 'quiz' || !currentQuestion) return;
    const base = buildNpcSessionBase();
    if (!base) return;
    const existingIdx =
      base.options && currentRecord
        ? base.options.findIndex((o) => {
            const stripped = currentRecord.userSummary.replace(/^[A-D]\.\s*/i, '');
            return o === currentRecord.userSummary || o === stripped;
          })
        : -1;
    saveLiveQuizSession({
      ...base,
      selectedOptionIndex: existingIdx >= 0 ? existingIdx : undefined,
      selectedSummary: currentRecord?.userSummary,
      submitted: Boolean(currentRecord),
      isCorrect: currentRecord?.isCorrect,
      updatedAt: new Date().toISOString(),
    });
  }, [
    stage,
    qIndex,
    currentQuestion?.id,
    attemptState.attemptNumber,
    currentRecord?.isCorrect,
    currentRecord?.userSummary,
    accountId,
    nickname,
    grade,
    category,
    levelNumber,
    bankId,
  ]);

  const handleEvaluated = (res: ActivityEvaluationResult) => {
    if (!currentQuestion) return;
    const base = buildNpcSessionBase();
    if (base) {
      const submittedIdx = base.options
        ? base.options.findIndex((o) => {
            const stripped = res.userSummary.replace(/^[A-D]\.\s*/i, '');
            return o === res.userSummary || o === stripped;
          })
        : -1;
      saveLiveQuizSession({
        ...base,
        selectedOptionIndex: submittedIdx >= 0 ? submittedIdx : undefined,
        selectedSummary: res.userSummary,
        correctSummary: res.correctSummary,
        submitted: true,
        isCorrect: res.isCorrect,
        updatedAt: new Date().toISOString(),
      });
    }
    const record: NpcAttemptQuestionRecord = {
      questionId: currentQuestion.id,
      questionPrompt: currentQuestion.prompt,
      isCorrect: res.isCorrect,
      userSummary: res.userSummary,
      correctSummary: res.correctSummary,
      explanation: res.explanation,
      xpEarned: res.isCorrect ? res.xp : 0,
      pointsEarned: res.isCorrect ? res.points : 0,
    };
    const nextIdx = qIndex + 1 < totalQuestions ? qIndex + 1 : qIndex;
    onAnswerQuestion(record, nextIdx);
  };

  if (stage === 'dialogue') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:p-6 bg-[#1B3A4B]/40 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="npc-exam-title"
      >
        <div className="w-full max-w-3xl rounded-2xl bg-[#FFFFFF] border-2 border-[#EACB73] shadow-[0_24px_60px_-15px_rgba(27,58,75,0.28)] p-4 sm:p-5 space-y-4 text-[#29445A]">
          <div className="flex items-center justify-between gap-3 border-b border-[#E3F3FC] pb-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2.5 py-1 rounded-lg bg-[#EACB73] text-[#29445A] font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-wider border border-[#DFBC5B] truncate">
                {exam.npcRole}
              </span>
              <h2 id="npc-exam-title" className="font-mono text-base sm:text-xl font-extrabold text-[#29445A] tracking-tight shrink-0">
                {exam.npcName}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              className="p-1.5 rounded-lg bg-[#F0F8FF] border border-[#B6DFF4] text-[#4B6B84] hover:text-[#29445A] hover:bg-[#E3F3FC] transition-colors shrink-0"
              aria-label="Tutup dialog NPC"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch gap-4">
            <div className="sm:w-36 shrink-0 rounded-xl bg-[#E6F7FF] border-2 border-[#54BCEB] p-2 flex flex-col items-center justify-center shadow-inner">
              {exam.npcPortrait === 'dragon_knight' ? (
                <PixelDragonKnightPortrait />
              ) : exam.npcPortrait === 'fog_keeper' ? (
                <PixelFogKeeperPortrait />
              ) : exam.npcPortrait === 'scarecrow_king' ? (
                <PixelScarecrowKingPortrait />
              ) : exam.npcPortrait === 'snowman' ? (
                <PixelSnowmanPortrait />
              ) : exam.npcPortrait === 'vampire_king' ? (
                <PixelVampireKingPortrait />
              ) : exam.npcPortrait === 'pharaoh' ? (
                <PixelPharaohPortrait />
              ) : exam.npcPortrait === 'meteor_titan' ? (
                <PixelMeteorTitanPortrait />
              ) : exam.npcPortrait === 'reaper' ? (
                <PixelReaperPortrait />
              ) : exam.npcPortrait === 'scarecrow' ? (
                <PixelScarecrowPortrait />
              ) : (
                <PixelGuardianPortrait />
              )}
              <span className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#9C7314]">
                Ujian #{attemptState.attemptNumber}
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-between gap-3 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8] p-4">
              {gateAlreadyUnlocked ? (
                <div className="rounded-xl bg-[#EFFCF8] border-2 border-[#54D6B0] p-3.5 space-y-1.5 shadow-sm">
                  <p className="font-mono text-xs sm:text-sm font-black uppercase tracking-wide text-[#16847D]">
                    ★ LUAR BIASA! MISI {exam.npcName.toUpperCase()} SELESAI! ★
                  </p>
                  <p className="font-sans text-sm text-[#29445A] leading-relaxed font-medium">
                    Ujian {exam.npcName} sudah lulus! Langkahkan kakimu melewati Bendera FINISH untuk menuntaskan level ini.
                  </p>
                </div>
              ) : dialogueStep === 0 ? (
                <div className="space-y-2">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1D82BA]">
                    Dialog Penjaga · Langkah 1/2
                  </p>
                  <p className="font-sans text-sm sm:text-base text-[#29445A] leading-relaxed font-semibold">
                    &quot;{exam.openingDialogue}&quot;
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1D82BA]">
                    Aturan Ujian · Langkah 2/2
                  </p>
                  <p className="font-sans text-sm text-[#29445A] leading-relaxed">
                    {exam.examExplanation}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#CFEAF8]">
                      <p className="text-[#4B6B84] font-mono text-[10px] uppercase">Jumlah Soal</p>
                      <p className="font-mono font-bold text-[#29445A] mt-0.5">{totalQuestions} Soal</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#EFFCF8] border border-[#54D6B0]/70">
                      <p className="text-[#4B6B84] font-mono text-[10px] uppercase">Syarat Lulus</p>
                      <p className="font-mono font-bold text-[#16847D] mt-0.5">
                        Min. {exam.passScoreRequired}/{totalQuestions} Benar
                      </p>
                    </div>
                    {mechanism.usesTokenClues ? (
                      <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-[#FFFDF3] border border-[#EACB73]">
                        <p className="text-[#7A5E18] font-mono text-[10px] uppercase">Token Clue</p>
                        <p className="font-mono font-bold text-[#9C7314] mt-0.5">
                          {availableTokenClues} Tersedia
                        </p>
                      </div>
                    ) : (
                      <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-[#FFFFFF] border border-[#CFEAF8]">
                        <p className="text-[#4B6B84] font-mono text-[10px] uppercase">Timer</p>
                        <p className="font-mono font-bold text-[#1D82BA] mt-0.5">
                          {mechanism.npcTimerSeconds ? `${mechanism.npcTimerSeconds} dtk/soal` : 'Bebas'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onClose();
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-[#B6DFF4] text-[#29445A] hover:bg-[#E3F3FC] font-mono text-xs font-bold uppercase transition-colors"
                >
                  Tutup
                </button>

                {!gateAlreadyUnlocked && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playNpcTalk();
                      if (dialogueStep === 0) {
                        setDialogueStep(1);
                      } else {
                        setStage('quiz');
                      }
                    }}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#F5DE96] to-[#EACB73] hover:from-[#F2D57E] hover:to-[#DFBC5B] text-[#29445A] border border-[#DFBC5B] shadow-md shadow-[#EACB73]/30 active:translate-y-0.5 font-mono font-extrabold text-xs sm:text-sm uppercase inline-flex items-center gap-2 transition-all"
                  >
                    <span>{dialogueStep === 0 ? 'Lanjutkan' : 'Mulai Ujian'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B3A4B]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="npc-exam-title"
    >
      <div className="w-full max-w-xl rounded-2xl border-2 border-[#54BCEB] bg-[#FFFFFF] p-4 sm:p-6 shadow-[0_24px_60px_-15px_rgba(27,58,75,0.28)] max-h-[88vh] overflow-y-auto space-y-4 text-[#29445A]">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E3F3FC]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FFFDF3] border border-[#EACB73] flex items-center justify-center text-[#9C7314] shrink-0 shadow-sm">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <p className="font-mono text-xs text-[#1D82BA] font-semibold">
                {exam.npcRole} · Percobaan #{attemptState.attemptNumber}
              </p>
              <h2 id="npc-exam-title" className="font-display text-xl sm:text-2xl font-bold text-[#29445A]">
                {exam.npcName}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="p-2 rounded-xl border border-[#B6DFF4] bg-[#F0F8FF] text-[#4B6B84] hover:text-[#29445A] hover:bg-[#E3F3FC] transition-colors"
            aria-label="Tutup dialog NPC"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stage 2: 4 Questions one-by-one */}
        {stage === 'quiz' && currentQuestion && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B6B84]">
              <span>
                Ujian {exam.npcName} · {trackLabel}
              </span>
              <div className="flex items-center gap-2">
                {mechanism.usesTokenClues && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFFDF3] border border-[#EACB73] text-[#9C7314] font-mono font-bold">
                    <KeyRound className="w-3 h-3" />
                    <span>{availableTokenClues}</span>
                  </span>
                )}
                {questionTimeLimit !== null && !answeredCurrent && (
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md font-mono tabular-nums font-bold border ${
                      (timeLeft ?? 0) <= 6
                        ? 'bg-[#FFF1F3] border-[#F4A3B0] text-[#C83E53] animate-pulse'
                        : 'bg-[#FFFDF3] border-[#EACB73] text-[#9C7314]'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>{timeLeft ?? questionTimeLimit} dtk</span>
                  </span>
                )}
                <span className="font-mono tabular-nums font-bold text-[#1D82BA]">
                  Soal {qIndex + 1}/{totalQuestions} · Benar: {correctCount}
                </span>
              </div>
            </div>

            {/* Level 5 Stability Meter */}
            {mechanism.usesStabilityMeter && (
              <div className="p-3 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8] space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-[#1D82BA]">
                    <Activity className="w-3.5 h-3.5" />
                    <span>Meter Stabilitas Pemecahan Masalah</span>
                  </span>
                  <span className="font-mono tabular-nums text-[#16847D] font-bold">
                    {stabilityPercent}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[#E3F3FC] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#54BCEB] via-[#54D6B0] to-[#25AFA7] transition-all duration-300"
                    style={{ width: `${Math.max(4, stabilityPercent)}%` }}
                  />
                </div>
              </div>
            )}

            <ActivityChallengeWidget
              key={`${currentQuestion.id}_att${attemptState.attemptNumber}_idx${qIndex}`}
              activity={currentQuestion}
              optionOrder={exam.optionOrders?.[currentQuestion.id]}
              attemptSeed={`pkg_${bankId}_l${levelNumber}_npc`}
              persistedRecord={currentRecord}
              isNpcExam
              availableTokenClues={availableTokenClues}
              onConsumeTokenClue={onConsumeTokenClue}
              forceTimeoutTick={forceTimeoutTick}
              submitLabel="Kunci Jawaban"
              onSelectionPreview={(preview) => {
                const base = buildNpcSessionBase();
                if (!base) return;
                saveLiveQuizSession({
                  ...base,
                  selectedOptionIndex: preview.selectedOptionIndex,
                  selectedSummary: preview.selectedSummary,
                  submitted: false,
                  updatedAt: new Date().toISOString(),
                });
              }}
              onEvaluated={handleEvaluated}
            />

            {answeredCurrent && currentRecord && (
              <div
                className={`p-3.5 sm:p-4 rounded-xl border-2 flex items-start gap-3 transition-all ${
                  currentRecord.isCorrect
                    ? 'border-[#16A34A] bg-[#DCFCE7]'
                    : 'border-[#DC2626] bg-[#FEE2E2]'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                    currentRecord.isCorrect
                      ? 'bg-[#FFFFFF] border-[#16A34A] text-[#16A34A]'
                      : 'bg-[#FFFFFF] border-[#DC2626] text-[#DC2626]'
                  }`}
                >
                  {currentRecord.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <XCircle className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0 flex-1 space-y-1 text-xs sm:text-sm">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-md font-mono text-[10px] font-black uppercase tracking-wider border ${
                      currentRecord.isCorrect
                        ? 'bg-[#16A34A] text-white border-[#16A34A]'
                        : 'bg-[#DC2626] text-white border-[#DC2626]'
                    }`}
                  >
                    {currentRecord.isCorrect
                      ? `UCAPAN SELAMAT · ${exam.npcName.toUpperCase()}`
                      : `RESPON · ${exam.npcName.toUpperCase()}`}
                  </span>
                  <p
                    className={`font-mono font-extrabold tracking-wide ${
                      currentRecord.isCorrect ? 'text-[#15803D]' : 'text-[#B91C1C]'
                    }`}
                  >
                    {getNpcQuestionFeedback(levelNumber, exam.npcName, currentRecord.isCorrect).title}
                  </p>
                  <p className="text-[#29445A] leading-relaxed">
                    {getNpcQuestionFeedback(levelNumber, exam.npcName, currentRecord.isCorrect).message}
                  </p>
                </div>
              </div>
            )}

            {answeredCurrent && (
              <div className="flex justify-end pt-2 border-t border-[#E3F3FC]">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    if (qIndex + 1 < totalQuestions) {
                      setQIndex((i) => i + 1);
                    } else {
                      setStage('result');
                    }
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#319FD8] to-[#25AFA7] hover:from-[#268EC4] hover:to-[#1E9B94] text-white font-semibold text-sm inline-flex items-center gap-2 shadow-md shadow-[#319FD8]/20 transition-all"
                >
                  <span>
                    {qIndex + 1 < totalQuestions ? 'Soal Berikutnya' : 'Lihat Hasil Ujian'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Stage 3: >= 3/4 Pass/Fail Result */}
        {stage === 'result' && (
          <div className="space-y-5">
            <div
              className={`p-4 rounded-2xl border-2 text-center space-y-2 ${
                passed ? 'border-[#16A34A] bg-[#DCFCE7]' : 'border-[#DC2626] bg-[#FEE2E2]'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center mx-auto ${
                  passed
                    ? 'bg-[#FFFFFF] border-[#16A34A] text-[#16A34A] shadow-sm'
                    : 'bg-[#FFFFFF] border-[#DC2626] text-[#DC2626]'
                }`}
              >
                {passed ? (
                  <CheckCircle2 className="w-7 h-7 text-[#16A34A]" />
                ) : (
                  <Lock className="w-7 h-7 text-[#DC2626]" />
                )}
              </div>
              <h3
                className={`font-mono text-lg sm:text-xl font-black uppercase tracking-wide ${
                  passed ? 'text-[#15803D]' : 'text-[#B91C1C]'
                }`}
              >
                {passed
                  ? 'HEBAT! KAMU BERHASIL MENYELESAIKAN MISI!'
                  : 'JAWABAN BELUM CUKUP TEPAT — COBA LAGI'}
              </h3>
              <p className="text-sm text-[#29445A] max-w-lg mx-auto leading-relaxed">
                {passed
                  ? `${exam.npcName}: "Luar biasa! Kamu menjawab ${correctCount} dari ${totalQuestions} soal dengan benar (syarat minimal ${exam.passScoreRequired}). Lanjutkan petualanganmu melewati Bendera FINISH!"`
                  : `${exam.npcName}: "Kamu baru menjawab ${correctCount} dari ${totalQuestions} soal dengan benar. Diperlukan minimal ${exam.passScoreRequired} jawaban benar untuk membuka jalan ke Bendera FINISH. Ulangi ujian dengan susunan soal baru!"`}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8]">
                <p className="text-xs text-[#4B6B84]">Status</p>
                <p
                  className={`font-display text-lg font-bold mt-0.5 ${
                    passed ? 'text-[#15803D]' : 'text-[#B91C1C]'
                  }`}
                >
                  {passed ? 'LULUS' : 'GAGAL'}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#DCFCE7] border border-[#16A34A]/60">
                <p className="text-xs text-[#15803D]">Jawaban Benar</p>
                <p className="font-mono tabular-nums text-xl font-bold text-[#15803D] mt-0.5">
                  {correctCount}/{totalQuestions}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#FEE2E2] border border-[#DC2626]/60">
                <p className="text-xs text-[#B91C1C]">Jawaban Salah</p>
                <p className="font-mono tabular-nums text-xl font-bold text-[#B91C1C] mt-0.5">
                  {wrongCount}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {records.map((rec, idx) => (
                <div
                  key={rec.questionId}
                  className={`p-3.5 rounded-xl border-2 text-xs sm:text-sm space-y-1.5 ${
                    rec.isCorrect
                      ? 'border-[#16A34A] bg-[#DCFCE7]'
                      : 'border-[#DC2626] bg-[#FEE2E2]'
                  }`}
                >
                  <p className="font-semibold text-[#29445A] flex items-center gap-1.5">
                    {rec.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />
                    )}
                    <span>
                      {idx + 1}. {rec.questionPrompt}
                    </span>
                  </p>
                  <p className={rec.isCorrect ? 'text-[#15803D] font-semibold' : 'text-[#B91C1C] font-semibold'}>
                    Status: {rec.isCorrect ? 'Benar' : 'Salah'} · Jawabanmu: {rec.userSummary}
                  </p>
                  {!rec.isCorrect && (
                    <p className="text-[#92400E] font-semibold">Jawaban Benar: {rec.correctSummary}</p>
                  )}
                  <p className="text-[#4B6B84] leading-relaxed">{rec.explanation}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-1">
              {passed ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playGateOpen();
                    onExamSuccess({
                      correctCount,
                      totalCount: totalQuestions,
                      scorePercent,
                      xpEarned: xpAccum + 90,
                      pointsEarned: pointsAccum + 120,
                      records,
                    });
                  }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#54D6B0] to-[#319FD8] hover:from-[#42C69F] hover:to-[#248EC6] text-white font-display font-bold text-sm inline-flex items-center gap-2 shadow-md shadow-[#319FD8]/20 transition-all"
                >
                  <span>Lanjutkan ke Bendera Finis</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onClose();
                    }}
                    className="px-4 py-2.5 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] text-[#29445A] hover:bg-[#F0F8FF] text-sm font-semibold transition-colors"
                  >
                    Tutup Dulu
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playNpcTalk();
                      onRetryFailedExam({ correctCount, totalCount: totalQuestions });
                      setQIndex(0);
                      setStage('quiz');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5DE96] to-[#EACB73] hover:from-[#F2D57E] hover:to-[#DFBC5B] text-[#29445A] font-bold text-sm inline-flex items-center gap-2 shadow-sm transition-all"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Ulangi Ujian NPC</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
