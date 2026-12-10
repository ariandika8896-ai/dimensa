import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  Monitor,
  RefreshCw,
  ShieldAlert,
  UserCheck,
  XCircle,
} from 'lucide-react';
import {
  ActivityQuestion,
  ActivityType,
  CategoryType,
  GradeLevel,
  LiveQuizSession,
  PlayerProfile,
} from '../types/game';
import {
  getLevelAssignmentKey,
  getQuestionBankForLevel,
  getQuestionCorrectSummary,
  NPC_PASS_SCORE_REQUIRED,
  NPC_QUESTIONS_PER_LEVEL,
  TOTAL_QUESTIONS_PER_LEVEL,
} from '../game2d/questionBank';
import {
  formatGradeCategoryLabel,
  getDefaultCategoryForGrade,
  getLevelMechanism,
} from '../game2d/levelMechanisms';
import { WORLD_LEVEL_QUIZ_BLUEPRINTS } from '../game2d/questionBankWorldLevels';
import { auditAllKnockBanks } from '../game2d/banks';
import { BrandWordmark } from './BrandLogo';
import { CyberSecurityDiagram } from './CyberSecurityDiagram';
import {
  LIVE_QUIZ_SESSION_STORAGE_KEY,
  LIVE_SYNC_EVENT,
  loadLiveQuizSession,
  loadSavedAccounts,
  readActiveProfileSnapshot,
} from '../utils/storage';
import { soundEngine } from '../utils/audio';

interface ModeratorViewProps {
  activeProfile: PlayerProfile | null;
  onBack: () => void;
}

const LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
const GRADES: GradeLevel[] = ['X', 'XI', 'XII', 'UMUM'];
const CATEGORIES: CategoryType[] = ['IPA', 'IPS', 'UMUM'];
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const QUESTION_TYPE_LABELS: Record<ActivityType, string> = {
  multiple_choice: 'Pilihan Ganda (A–D)',
  resource_allocate: 'Simulasi Alokasi Sumber Daya',
  simulation: 'Pengambilan Keputusan Berbasis Skenario',
  code_lock: 'Teka-Teki Kode Kombinasi',
  image_identify: 'Interpretasi Diagram dan Informasi Visual',
  visual_hotspot: 'Visual Discovery / Click-to-Identify',
  true_false: 'Kuis Benar atau Salah',
  ordering: 'Susun Kata atau Frasa',
};

function mergeAccounts(
  saved: PlayerProfile[],
  current: PlayerProfile | null
): PlayerProfile[] {
  const map = new Map<string, PlayerProfile>();
  if (current) {
    map.set(current.id, current);
  }
  saved.forEach((acc) => {
    const existing = map.get(acc.id);
    if (!existing || new Date(acc.updatedAt).getTime() > new Date(existing.updatedAt).getTime()) {
      map.set(acc.id, acc);
    }
  });
  return Array.from(map.values()).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

function formatClockTime(iso?: string): string {
  if (!iso) return '--:--:--';
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return '--:--:--';
  return dt.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function isMultipleChoiceQuestion(q: ActivityQuestion): boolean {
  return (
    (q.type === 'multiple_choice' || q.type === 'image_identify') &&
    Array.isArray(q.options) &&
    q.options.length > 0
  );
}

function getDisplayQuestionTypeLabel(q: ActivityQuestion): string {
  return QUESTION_TYPE_LABELS[q.type];
}

export const ModeratorView: React.FC<ModeratorViewProps> = ({ activeProfile, onBack }) => {
  const [accounts, setAccounts] = useState<PlayerProfile[]>(() =>
    mergeAccounts(loadSavedAccounts(), activeProfile ?? readActiveProfileSnapshot())
  );
  const [liveSession, setLiveSession] = useState<LiveQuizSession | null>(() =>
    loadLiveQuizSession()
  );
  const [lastSyncedAt, setLastSyncedAt] = useState<string>(() => new Date().toISOString());

  const [activeTab, setActiveTab] = useState<'live' | 'inspector'>(() =>
    mergeAccounts(loadSavedAccounts(), activeProfile ?? readActiveProfileSnapshot()).length > 0
      ? 'live'
      : 'inspector'
  );

  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(() => {
    const live = loadLiveQuizSession();
    if (live?.accountId) return live.accountId;
    if (activeProfile?.id) return activeProfile.id;
    const initialList = mergeAccounts(loadSavedAccounts(), readActiveProfileSnapshot());
    return initialList[0]?.id ?? null;
  });

  const [selectedStudentLevel, setSelectedStudentLevel] = useState<number>(() => {
    const live = loadLiveQuizSession();
    return live?.levelNumber && live.levelNumber >= 1 && live.levelNumber <= 10
      ? live.levelNumber
      : 1;
  });

  // Inspector controls
  const [inspLevel, setInspLevel] = useState<number>(1);
  const [inspGrade, setInspGrade] = useState<GradeLevel>(activeProfile?.grade ?? 'X');
  const [inspCategory, setInspCategory] = useState<CategoryType>(activeProfile?.category ?? 'IPA');

  const syncFromStorage = useCallback(() => {
    const nextLive = loadLiveQuizSession();
    const current = readActiveProfileSnapshot();
    const merged = mergeAccounts(loadSavedAccounts(), current ?? activeProfile);
    setAccounts(merged);
    setLiveSession(nextLive);
    setLastSyncedAt(new Date().toISOString());

    if (nextLive && (nextLive.mode === 'mystery_box' || nextLive.mode === 'npc_exam')) {
      setSelectedAccountId((prev) => prev || nextLive.accountId);
      if (nextLive.levelNumber >= 1 && nextLive.levelNumber <= 10) {
        setSelectedStudentLevel(nextLive.levelNumber);
      }
    }
  }, [activeProfile]);

  useEffect(() => {
    syncFromStorage();

    const onCustomSync = () => syncFromStorage();
    const onStorageChange = (e: StorageEvent) => {
      if (
        !e.key ||
        e.key === LIVE_QUIZ_SESSION_STORAGE_KEY ||
        e.key === 'kq_player_profile_v1' ||
        e.key === 'kq_saved_accounts_v1'
      ) {
        syncFromStorage();
      }
    };

    window.addEventListener(LIVE_SYNC_EVENT, onCustomSync);
    window.addEventListener('storage', onStorageChange);
    const intervalId = window.setInterval(syncFromStorage, 600);

    return () => {
      window.removeEventListener(LIVE_SYNC_EVENT, onCustomSync);
      window.removeEventListener('storage', onStorageChange);
      window.clearInterval(intervalId);
    };
  }, [syncFromStorage]);

  const focusedStudent = useMemo(() => {
    if (accounts.length === 0) return null;
    if (selectedAccountId) {
      const found = accounts.find((a) => a.id === selectedAccountId);
      if (found) return found;
    }
    if (liveSession?.accountId) {
      const fromLive = accounts.find((a) => a.id === liveSession.accountId);
      if (fromLive) return fromLive;
    }
    return accounts[0];
  }, [accounts, selectedAccountId, liveSession]);

  const liveMatchesStudent = Boolean(
    focusedStudent && liveSession && liveSession.accountId === focusedStudent.id
  );
  const liveActiveQuestion = Boolean(
    liveMatchesStudent &&
      liveSession &&
      (liveSession.mode === 'mystery_box' || liveSession.mode === 'npc_exam') &&
      liveSession.questionPrompt
  );

  // Resolve the canonical 7 questions for the focused student's inspected level
  const studentLevelBank = useMemo(() => {
    if (!focusedStudent) return null;
    return getQuestionBankForLevel(
      selectedStudentLevel,
      focusedStudent.grade,
      focusedStudent.category
    );
  }, [focusedStudent, selectedStudentLevel]);

  const studentAssignment = useMemo(() => {
    if (!focusedStudent) return undefined;
    const key = getLevelAssignmentKey(
      selectedStudentLevel,
      focusedStudent.grade,
      focusedStudent.category
    );
    return focusedStudent.levelQuestionStates?.[key];
  }, [focusedStudent, selectedStudentLevel]);

  const studentSevenQuestions = useMemo(() => {
    if (!studentLevelBank) return [];
    const boxList = studentLevelBank.boxQuestions.slice(0, 3).map((q, idx) => ({
      slotLabel: `Kotak Kuis #${idx + 1}`,
      slotKind: 'Kotak' as const,
      question: q,
    }));
    const npcList = studentLevelBank.npcQuestions
      .slice(0, NPC_QUESTIONS_PER_LEVEL)
      .map((q, idx) => ({
        slotLabel: `Ujian NPC #${idx + 1}`,
        slotKind: 'NPC' as const,
        question: q,
      }));
    return [...boxList, ...npcList];
  }, [studentLevelBank]);

  const effectiveInspCategory = getDefaultCategoryForGrade(inspGrade, inspCategory);

  // Inspector bank (Levels 1-10 × 10 tracks: SMA X/XI/XII, UMUM)
  const inspectedBank = useMemo(
    () => getQuestionBankForLevel(inspLevel, inspGrade, effectiveInspCategory),
    [inspLevel, inspGrade, effectiveInspCategory]
  );

  const inspectedSevenQuestions = useMemo(() => {
    const boxList = inspectedBank.boxQuestions.slice(0, 3).map((q, idx) => ({
      slotLabel: `Kotak Kuis #${idx + 1}`,
      question: q,
    }));
    const npcList = inspectedBank.npcQuestions
      .slice(0, NPC_QUESTIONS_PER_LEVEL)
      .map((q, idx) => ({
        slotLabel: `Ujian NPC #${idx + 1}`,
        question: q,
      }));
    return [...boxList, ...npcList];
  }, [inspectedBank]);

  const studentAccuracy = focusedStudent && focusedStudent.totalQuestionsAnswered > 0
    ? Math.round((focusedStudent.totalCorrectAnswers / focusedStudent.totalQuestionsAnswered) * 100)
    : 0;

  const bankHealth = useMemo(() => {
    const report = auditAllKnockBanks();
    const errorCount =
      report.duplicateIds.length +
      report.duplicatePromptsGlobally.length +
      report.invalidQuestions.length;
    return {
      ...report,
      isValid: errorCount === 0,
      errorCount,
    };
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F0F8FF] text-[#29445A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Top Bar Header */}
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#CFEAF8]">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-[#4B6B84]">
              <BrandWordmark className="text-sm" />
              <span aria-hidden="true">·</span>
              <span>Konsol Moderator</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums font-semibold text-[#1D82BA]">
                Sinkronisasi {formatClockTime(lastSyncedAt)}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#29445A] tracking-tight [text-wrap:balance]">
              Pemantauan Moderator & Inspeksi Bank Soal
            </h1>
            <p className="text-sm text-[#4B6B84]">
              Menampilkan soal identik, format permainan tiap level, kunci jawaban, dan respons siswa secara real-time untuk Level 1–10.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex items-center gap-1 p-1 bg-[#E3F3FC] border border-[#CFEAF8] rounded-xl">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTab('live');
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 ${
                  activeTab === 'live'
                    ? 'bg-[#319FD8] text-white font-semibold shadow-sm'
                    : 'text-[#4B6B84] hover:text-[#29445A]'
                }`}
              >
                <Monitor className="w-4 h-4" />
                <span>Pemantauan Langsung</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTab('inspector');
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 ${
                  activeTab === 'inspector'
                    ? 'bg-[#319FD8] text-white font-semibold shadow-sm'
                    : 'text-[#4B6B84] hover:text-[#29445A]'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Inspektor Bank Soal</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                syncFromStorage();
              }}
              className="px-3.5 py-2 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F7FBFF] text-[#29445A] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm transition-colors"
              aria-label="Segarkan data moderator"
            >
              <RefreshCw className="w-4 h-4 text-[#1D82BA]" />
              <span>Segarkan</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onBack();
              }}
              className="px-4 py-2 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F7FBFF] text-[#29445A] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#1D82BA]" />
              <span>Kembali</span>
            </button>
          </div>
        </header>

        {/* TAB 1: LIVE STUDENT MONITORING */}
        {activeTab === 'live' && (
          <>
            {accounts.length === 0 ? (
              <section className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-8 text-center space-y-4 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
                <UserCheck className="w-10 h-10 text-[#1D82BA] mx-auto" />
                <div className="space-y-1 max-w-lg mx-auto">
                  <h2 className="font-display text-xl font-bold text-[#29445A]">
                    Belum Ada Akun Siswa Aktif
                  </h2>
                  <p className="text-sm text-[#4B6B84]">
                    Saat siswa mulai bermain di browser ini (atau di tab lain pada browser yang sama), jawaban dan soal aktif mereka akan otomatis tersinkronisasi di sini.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveTab('inspector');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#319FD8] to-[#25AFA7] hover:from-[#268EC4] hover:to-[#1E9B94] text-white font-semibold text-sm whitespace-nowrap shrink-0 shadow-sm"
                  >
                    Periksa Bank Soal Level 1–10
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onBack();
                    }}
                    className="px-4 py-2.5 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] text-[#29445A] hover:bg-[#F0F8FF] text-sm font-semibold whitespace-nowrap shrink-0"
                  >
                    Kembali ke Beranda
                  </button>
                </div>
              </section>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Sidebar: Student Roster */}
                <aside className="lg:col-span-4 rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] overflow-hidden shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
                  <div className="px-4 py-3.5 border-b border-[#E3F3FC] flex items-center justify-between gap-2 bg-[#F7FBFF]">
                    <div>
                      <h2 className="font-display text-base font-bold text-[#29445A]">
                        Daftar Akun Siswa
                      </h2>
                      <p className="text-xs text-[#4B6B84] font-mono tabular-nums">
                        {accounts.length} akun tersimpan lokal
                      </p>
                    </div>
                  </div>

                  <div className="divide-y divide-[#E3F3FC] max-h-[540px] overflow-y-auto">
                    {accounts.map((acc) => {
                      const isSelected = focusedStudent?.id === acc.id;
                      const isLiveHere =
                        liveSession?.accountId === acc.id &&
                        (liveSession.mode === 'mystery_box' ||
                          liveSession.mode === 'npc_exam' ||
                          liveSession.mode === 'exploring');

                      return (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setSelectedAccountId(acc.id);
                            if (liveSession?.accountId === acc.id && liveSession.levelNumber <= 10) {
                              setSelectedStudentLevel(liveSession.levelNumber);
                            }
                          }}
                          className={`w-full px-4 py-3.5 text-left transition-colors flex items-start justify-between gap-3 ${
                            isSelected
                              ? 'bg-[#E6F7FF] text-[#29445A]'
                              : 'hover:bg-[#F7FBFF] text-[#29445A]'
                          }`}
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm truncate">
                                {acc.nickname}
                              </span>
                            </div>
                            <p className="text-xs text-[#4B6B84]">
                              {formatGradeCategoryLabel(acc.grade, acc.category)} · Akun Level{' '}
                              <span className="font-mono tabular-nums">{acc.level}</span>
                            </p>
                            {isLiveHere && (
                              <p className="text-xs font-semibold text-[#1D82BA]">
                                Aktif di Level {liveSession?.levelNumber}
                                {liveSession?.mode === 'mystery_box'
                                  ? ` · Kotak #${liveSession.blockOrder}`
                                  : liveSession?.mode === 'npc_exam'
                                    ? ` · Ujian NPC (${liveSession.questionIndex}/${NPC_QUESTIONS_PER_LEVEL})`
                                    : ' · Menjelajah'}
                              </p>
                            )}
                          </div>

                          <div className="text-right shrink-0 font-mono tabular-nums text-xs">
                            <p className="text-[#9C7314] font-bold">{acc.xp} XP</p>
                            <p className="text-[#4B6B84]">
                              {acc.totalCorrectAnswers}/{acc.totalQuestionsAnswered} benar
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </aside>

                {/* Right Main Viewport: Live Session + 7-Question Matrix */}
                {focusedStudent && (
                  <section className="lg:col-span-8 space-y-6">
                    {/* Summary KPI Row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#C5E7F7] rounded-2xl bg-[#FFFFFF] divide-y sm:divide-y-0 sm:divide-x divide-[#E3F3FC] overflow-hidden shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
                      <div className="p-4 space-y-1">
                        <p className="text-xs text-[#4B6B84]">Siswa Terpantau</p>
                        <p className="font-display text-base font-bold text-[#29445A] truncate">
                          {focusedStudent.nickname}
                        </p>
                      </div>
                      <div className="p-4 space-y-1">
                        <p className="text-xs text-[#4B6B84]">Jalur Belajar</p>
                        <p className="font-display text-sm sm:text-base font-bold text-[#1D82BA]">
                          {formatGradeCategoryLabel(focusedStudent.grade, focusedStudent.category)}
                        </p>
                      </div>
                      <div className="p-4 space-y-1">
                        <p className="text-xs text-[#4B6B84]">Status Sesi</p>
                        <p className="text-sm font-semibold text-[#29445A]">
                          {liveMatchesStudent && liveSession?.mode === 'mystery_box'
                            ? `Kotak #${liveSession.blockOrder} (Lvl ${liveSession.levelNumber})`
                            : liveMatchesStudent && liveSession?.mode === 'npc_exam'
                              ? `Ujian NPC #${liveSession.attemptNumber || 1} (Lvl ${liveSession.levelNumber})`
                              : liveMatchesStudent && liveSession?.mode === 'exploring'
                                ? `Menjelajah Level ${liveSession.levelNumber}`
                                : 'Di Menu / Siaga'}
                        </p>
                      </div>
                      <div className="p-4 space-y-1">
                        <p className="text-xs text-[#4B6B84]">Akurasi Keseluruhan</p>
                        <p className="font-mono tabular-nums text-base font-bold text-[#16847D]">
                          {studentAccuracy}% ({focusedStudent.totalCorrectAnswers}/
                          {focusedStudent.totalQuestionsAnswered})
                        </p>
                      </div>
                    </div>

                    {/* Active Real-Time Question Card */}
                    <div className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] overflow-hidden shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
                      <div className="px-5 py-3.5 border-b border-[#E3F3FC] bg-[#F7FBFF] flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Eye className="w-4 h-4 text-[#1D82BA] shrink-0" />
                          <h2 className="font-display text-base font-bold text-[#29445A]">
                            Soal Sedang Dikerjakan (Real-Time)
                          </h2>
                        </div>
                        {liveMatchesStudent && liveSession && (
                          <span className="font-mono tabular-nums text-xs text-[#4B6B84]">
                            {liveSession.bankId} · Pembaruan {formatClockTime(liveSession.updatedAt)}
                          </span>
                        )}
                      </div>

                      {liveActiveQuestion && liveSession ? (
                        <div className="p-5 space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B6B84]">
                            <span>
                              Level {liveSession.levelNumber} ·{' '}
                              {liveSession.mode === 'mystery_box'
                                ? `Kotak Kuis #${liveSession.blockOrder}`
                                : `Ujian NPC Penjaga · Soal ${liveSession.questionIndex}/${NPC_QUESTIONS_PER_LEVEL} · Percobaan #${liveSession.attemptNumber || 1}`}
                              {' · '}
                              {liveSession.questionType
                                ? QUESTION_TYPE_LABELS[liveSession.questionType]
                                : 'Tantangan'}
                            </span>

                            <span
                              className={`inline-flex items-center gap-1.5 font-semibold ${
                                !liveSession.submitted
                                  ? 'text-[#1D82BA]'
                                  : liveSession.isCorrect
                                    ? 'text-[#16847D]'
                                    : 'text-[#C83E53]'
                              }`}
                            >
                              {!liveSession.submitted ? (
                                <>
                                  <Clock className="w-4 h-4" />
                                  <span>
                                    {liveSession.selectedSummary
                                      ? 'Siswa Sedang Memilih Jawaban'
                                      : 'Menunggu Siswa Memilih'}
                                  </span>
                                </>
                              ) : liveSession.isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4" />
                                  <span>Benar</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-4 h-4" />
                                  <span>Salah</span>
                                </>
                              )}
                            </span>
                          </div>

                          <p className="text-sm sm:text-base font-semibold text-[#29445A] leading-relaxed">
                            {liveSession.questionPrompt}
                          </p>

                          {/* Exact A-D Options matching student view */}
                          {liveSession.options && liveSession.options.length > 0 && (
                            <div className="space-y-2">
                              {liveSession.options.map((opt, idx) => {
                                const isKey = liveSession.correctIndex === idx;
                                const isChosen =
                                  liveSession.selectedOptionIndex === idx ||
                                  (liveSession.selectedSummary &&
                                    liveSession.selectedSummary === opt);

                                let rowClass =
                                  'border-[#CFEAF8] bg-[#F7FBFF] text-[#29445A]';
                                if (isChosen && liveSession.submitted) {
                                  rowClass = liveSession.isCorrect
                                    ? 'border-[#25AFA7] bg-[#EFFCF8] text-[#16847D]'
                                    : 'border-[#F4A3B0] bg-[#FFF1F3] text-[#C83E53]';
                                } else if (isChosen) {
                                  rowClass =
                                    'border-[#319FD8] bg-[#E6F7FF] text-[#1D82BA]';
                                } else if (isKey) {
                                  rowClass =
                                    'border-[#54D6B0] bg-[#EFFCF8] text-[#16847D]';
                                }

                                return (
                                  <div
                                    key={idx}
                                    className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-start justify-between gap-3 ${rowClass}`}
                                  >
                                    <span>
                                      <strong className="font-mono mr-2">
                                        {OPTION_LETTERS[idx] || idx + 1}.
                                      </strong>
                                      {opt}
                                    </span>
                                    <span className="shrink-0 font-semibold text-right whitespace-nowrap">
                                      {isChosen && liveSession.submitted
                                        ? liveSession.isCorrect
                                          ? 'Jawaban Siswa · Benar'
                                          : 'Jawaban Siswa · Salah'
                                        : isChosen
                                          ? 'Dipilih Siswa'
                                          : isKey
                                            ? 'Kunci Jawaban'
                                            : ''}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E3F3FC] text-xs sm:text-sm">
                            <div>
                              <p className="text-[#4B6B84] mb-0.5">Kunci Jawaban</p>
                              <p className="font-semibold text-[#16847D]">
                                {liveSession.correctSummary || '-'}
                              </p>
                            </div>
                            <div>
                              <p className="text-[#4B6B84] mb-0.5">
                                {liveSession.submitted
                                  ? 'Jawaban Siswa (Terkirim)'
                                  : 'Pilihan Siswa Saat Ini'}
                              </p>
                              <p
                                className={`font-semibold ${
                                  !liveSession.submitted
                                    ? 'text-[#1D82BA]'
                                    : liveSession.isCorrect
                                      ? 'text-[#16847D]'
                                      : 'text-[#C83E53]'
                                }`}
                              >
                                {liveSession.selectedSummary || 'Belum memilih opsi'}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="p-5 text-sm text-[#4B6B84] flex items-start gap-3">
                          <Clock className="w-5 h-5 text-[#1D82BA] shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-[#29445A]">
                              {liveMatchesStudent && liveSession?.mode === 'exploring'
                                ? `${focusedStudent.nickname} sedang menjelajah Level ${liveSession.levelNumber}.`
                                : `${focusedStudent.nickname} belum membuka Kotak Misteri atau Ujian NPC saat ini.`}
                            </p>
                            <p className="text-xs text-[#4B6B84] mt-1">
                              Begitu siswa menyentuh Kotak Misteri atau memulai Ujian NPC, soal dan pilihan jawabannya muncul otomatis di sini.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 7-Question Level Matrix for Focused Student */}
                    <div className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] overflow-hidden shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
                      <div className="px-5 py-3.5 border-b border-[#E3F3FC] bg-[#F7FBFF] flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h2 className="font-display text-base font-bold text-[#29445A]">
                            Matriks {TOTAL_QUESTIONS_PER_LEVEL} Soal & Jawaban Siswa · Level {selectedStudentLevel}
                          </h2>
                          <p className="text-xs text-[#4B6B84]">
                            {studentLevelBank?.bankId} · {getLevelMechanism(selectedStudentLevel, focusedStudent.grade, focusedStudent.category).name} ·{' '}
                            <span className="font-mono tabular-nums">
                              Kotak {studentAssignment?.completedBoxes.length ?? 0}/3
                            </span>
                            {' · '}
                            <span>
                              NPC: {studentAssignment?.npcPassed ? 'Lulus' : 'Belum Lulus'}
                            </span>
                          </p>
                        </div>

                        {/* Level Selector Tabs */}
                        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#E3F3FC] border border-[#CFEAF8] rounded-xl">
                          {LEVELS.map((lvl) => (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => {
                                soundEngine.playClick();
                                setSelectedStudentLevel(lvl);
                              }}
                              className={`px-2.5 py-1 rounded-lg text-xs font-mono tabular-nums font-semibold transition-colors whitespace-nowrap shrink-0 ${
                                selectedStudentLevel === lvl
                                  ? 'bg-[#319FD8] text-white shadow-sm'
                                  : 'text-[#4B6B84] hover:text-[#29445A]'
                              }`}
                            >
                              L{lvl}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="divide-y divide-[#E3F3FC]">
                        {studentSevenQuestions.map(({ slotLabel, question }) => {
                          const savedAns = studentAssignment?.answers?.[question.id];
                          const liveOnThisQuestion =
                            liveActiveQuestion &&
                            liveSession?.levelNumber === selectedStudentLevel &&
                            liveSession?.questionId === question.id;

                          const isCorrectState = savedAns
                            ? savedAns.isCorrect
                            : liveOnThisQuestion && liveSession?.submitted
                              ? liveSession.isCorrect
                              : undefined;

                          const studentAnswerText =
                            savedAns?.userSummary ||
                            (liveOnThisQuestion ? liveSession?.selectedSummary : undefined);

                          const correctAnswerText = getQuestionCorrectSummary(question);

                          return (
                            <div key={question.id} className="p-4 sm:p-5 space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="font-semibold text-[#1D82BA]">
                                  {slotLabel} · {getDisplayQuestionTypeLabel(question)}
                                </span>
                                {isCorrectState === true ? (
                                  <span className="inline-flex items-center gap-1 font-semibold text-[#16847D]">
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span>Benar</span>
                                  </span>
                                ) : isCorrectState === false ? (
                                  <span className="inline-flex items-center gap-1 font-semibold text-[#C83E53]">
                                    <XCircle className="w-4 h-4" />
                                    <span>Salah</span>
                                  </span>
                                ) : liveOnThisQuestion ? (
                                  <span className="inline-flex items-center gap-1 font-semibold text-[#1D82BA]">
                                    <Eye className="w-4 h-4" />
                                    <span>Sedang Dikerjakan</span>
                                  </span>
                                ) : (
                                  <span className="text-[#6B8BA4]">Belum Dijawab</span>
                                )}
                              </div>

                              <p className="text-sm font-semibold text-[#29445A] leading-relaxed">
                                {question.prompt}
                              </p>

                              {isMultipleChoiceQuestion(question) && question.options && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                                  {question.options.map((opt, idx) => {
                                    const isKey = question.correctIndex === idx;
                                    return (
                                      <div
                                        key={idx}
                                        className={`px-2.5 py-1.5 rounded-lg border ${
                                          isKey
                                            ? 'border-[#54D6B0] bg-[#EFFCF8] text-[#16847D]'
                                            : 'border-[#CFEAF8] bg-[#F7FBFF] text-[#4B6B84]'
                                        }`}
                                      >
                                        <span className="font-mono font-semibold mr-1.5">
                                          {OPTION_LETTERS[idx] || idx + 1}.
                                        </span>
                                        <span>{opt}</span>
                                        {isKey && (
                                          <span className="ml-1.5 font-semibold text-[#16847D]">
                                            (Kunci)
                                          </span>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                                <div>
                                  <span className="text-[#4B6B84]">Kunci Jawaban: </span>
                                  <span className="font-semibold text-[#16847D]">
                                    {correctAnswerText}
                                  </span>
                                </div>
                                <div>
                                  <span className="text-[#4B6B84]">Jawaban Siswa: </span>
                                  <span
                                    className={`font-semibold ${
                                      isCorrectState === true
                                        ? 'text-[#16847D]'
                                        : isCorrectState === false
                                          ? 'text-[#C83E53]'
                                          : liveOnThisQuestion
                                            ? 'text-[#1D82BA]'
                                            : 'text-[#6B8BA4]'
                                    }`}
                                  >
                                    {studentAnswerText || 'Belum ada jawaban'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {studentAssignment?.npcAttemptHistory &&
                        studentAssignment.npcAttemptHistory.length > 0 && (
                          <div className="px-5 py-4 border-t border-[#E3F3FC] bg-[#F7FBFF] space-y-2">
                            <p className="text-xs font-semibold text-[#29445A]">
                              Riwayat Percobaan Ujian NPC (Level {selectedStudentLevel})
                            </p>
                            <div className="overflow-x-auto">
                              <table className="w-full text-xs text-left">
                                <thead className="text-[#4B6B84] border-b border-[#CFEAF8]">
                                  <tr>
                                    <th className="py-1.5 pr-4 font-medium">Percobaan</th>
                                    <th className="py-1.5 pr-4 font-medium">Skor Benar</th>
                                    <th className="py-1.5 pr-4 font-medium">Hasil</th>
                                    <th className="py-1.5 font-medium text-right">Waktu</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E3F3FC]">
                                  {studentAssignment.npcAttemptHistory.map((h) => (
                                    <tr key={`${h.attemptNumber}_${h.timestamp}`}>
                                      <td className="py-1.5 pr-4 font-mono tabular-nums text-[#29445A]">
                                        #{h.attemptNumber}
                                      </td>
                                      <td className="py-1.5 pr-4 font-mono tabular-nums text-[#29445A]">
                                        {h.correctCount}/{h.totalCount}
                                      </td>
                                      <td
                                        className={`py-1.5 pr-4 font-semibold ${
                                          h.passed ? 'text-[#16847D]' : 'text-[#C83E53]'
                                        }`}
                                      >
                                        {h.passed ? 'Lulus' : 'Gagal'}
                                      </td>
                                      <td className="py-1.5 text-right font-mono tabular-nums text-[#4B6B84]">
                                        {formatClockTime(h.timestamp)}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}
                    </div>
                  </section>
                )}
              </div>
            )}
          </>
        )}

        {/* TAB 2: BANK SOAL INSPECTOR (ALL LEVELS 1-10 × 9 TRACKS) */}
        {activeTab === 'inspector' && (
          <div className="space-y-6">
            {/* Filter Toolbar */}
            <section className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
              <div className="flex flex-wrap items-center gap-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#4B6B84]">Level Petualangan</p>
                  <div className="flex flex-wrap items-center gap-1 p-1 bg-[#E3F3FC] border border-[#CFEAF8] rounded-xl">
                    {LEVELS.map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setInspLevel(lvl);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono tabular-nums font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          inspLevel === lvl
                            ? 'bg-[#319FD8] text-white shadow-sm'
                            : 'text-[#4B6B84] hover:text-[#29445A]'
                        }`}
                      >
                        Level {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#4B6B84]">Jenjang / Kelas (SMA · Umum)</p>
                  <div className="flex flex-wrap items-center gap-1 p-1 bg-[#E3F3FC] border border-[#CFEAF8] rounded-xl">
                    {GRADES.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setInspGrade(g);
                          if (g === 'UMUM') {
                            setInspCategory('UMUM');
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          inspGrade === g
                            ? 'bg-[#319FD8] text-white shadow-sm'
                            : 'text-[#4B6B84] hover:text-[#29445A]'
                        }`}
                      >
                        {g === 'UMUM' ? 'Umum' : `Kelas ${g}`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#4B6B84]">Kategori Bidang</p>
                  <div className="flex items-center gap-1 p-1 bg-[#E3F3FC] border border-[#CFEAF8] rounded-xl">
                    {CATEGORIES.map((c) => {
                      const disabledForUmum = inspGrade === 'UMUM' && c !== 'UMUM';
                      return (
                        <button
                          key={c}
                          type="button"
                          disabled={disabledForUmum}
                          onClick={() => {
                            soundEngine.playClick();
                            setInspCategory(c);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            effectiveInspCategory === c
                              ? 'bg-[#25AFA7] text-white shadow-sm'
                              : disabledForUmum
                                ? 'text-[#9AB5C9] cursor-not-allowed opacity-60'
                                : 'text-[#4B6B84] hover:text-[#29445A]'
                          }`}
                        >
                          {c}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="text-xs text-[#4B6B84] space-y-0.5 text-left sm:text-right">
                <p className="font-mono text-[#1D82BA] font-bold">{inspectedBank.bankId}</p>
                <p className="text-[#29445A] font-semibold">
                  Mekanisme: {getLevelMechanism(inspLevel, inspGrade, effectiveInspCategory).name}
                </p>
                <p className="text-[#4B6B84]">
                  Penjaga: {WORLD_LEVEL_QUIZ_BLUEPRINTS[inspLevel]?.npcName} · {TOTAL_QUESTIONS_PER_LEVEL} Soal (3 Kotak + {NPC_QUESTIONS_PER_LEVEL} NPC · Lulus ≥ {NPC_PASS_SCORE_REQUIRED}/{NPC_QUESTIONS_PER_LEVEL})
                </p>
              </div>
            </section>

            {/* Canonical 7 Questions List */}
            <section className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] divide-y divide-[#E3F3FC] overflow-hidden shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)]">
              {inspectedSevenQuestions.map(({ slotLabel, question }, index) => (
                <div key={question.id} className="p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#1D82BA]">
                      <span className="font-mono tabular-nums mr-1.5">0{index + 1}.</span>
                      {slotLabel} · {getDisplayQuestionTypeLabel(question)}
                      {question.materiTitle ? ` · ${question.materiTitle}` : ''}
                      {question.submateri ? ` (${question.submateri})` : ''}
                    </span>
                    <span className="font-mono tabular-nums text-[#4B6B84]">
                      ID: {question.id}
                      {question.difficultyLevel ? ` · ${question.difficultyLevel}` : ''} · +
                      {question.xpReward} XP
                    </span>
                  </div>

                  {(question.context || question.clueText) && (
                    <div className="p-3 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8] text-xs text-[#29445A] space-y-1">
                      {question.context && (
                        <p>
                          <strong className="text-[#1D82BA]">Konteks:</strong> {question.context}
                        </p>
                      )}
                      {question.clueText && (
                        <p>
                          <strong className="text-[#16847D]">Petunjuk / Premis:</strong> {question.clueText}
                        </p>
                      )}
                    </div>
                  )}

                  {question.cyberDiagramKey && (
                    <div className="max-w-xl">
                      <CyberSecurityDiagram
                        diagramKey={question.cyberDiagramKey}
                        compact
                        interactive={false}
                        caption={question.visualCaption}
                      />
                    </div>
                  )}

                  <p className="text-sm sm:text-base font-semibold text-[#29445A] leading-relaxed">
                    {question.prompt}
                  </p>

                  {isMultipleChoiceQuestion(question) && question.options && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm">
                      {question.options.map((opt, idx) => {
                        const isKey = question.correctIndex === idx;
                        return (
                          <div
                            key={idx}
                            className={`px-3 py-2 rounded-xl border flex items-start justify-between gap-2 ${
                              isKey
                                ? 'border-[#54D6B0] bg-[#EFFCF8] text-[#16847D]'
                                : 'border-[#CFEAF8] bg-[#F7FBFF] text-[#4B6B84]'
                            }`}
                          >
                            <span>
                              <strong className="font-mono mr-1.5">
                                {OPTION_LETTERS[idx] || idx + 1}.
                              </strong>
                              {opt}
                            </span>
                            {isKey && (
                              <span className="shrink-0 inline-flex items-center gap-1 font-semibold text-[#16847D]">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Kunci</span>
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="text-xs sm:text-sm space-y-1 pt-1">
                    <p>
                      <span className="text-[#4B6B84]">Kunci Jawaban: </span>
                      <span className="font-semibold text-[#16847D]">
                        {getQuestionCorrectSummary(question)}
                      </span>
                    </p>
                    <p className="text-[#4B6B84] leading-relaxed">
                      <span className="text-[#29445A] font-medium">Pembahasan: </span>
                      {question.explanation}
                    </p>
                    {question.reference && (
                      <p className="text-xs text-[#1D82BA]">
                        <span className="font-medium">Referensi: </span>
                        {question.reference}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </section>

            {/* Footer Note */}
            <div className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4B6B84] shadow-sm">
              <div className="flex items-center gap-3 min-w-0">
                <ShieldAlert className="w-4 h-4 text-[#1D82BA] shrink-0" />
                <span>
                  Semua Level 1–10 menggunakan bank soal Pilihan Ganda (A–D) yang tersinkronisasi langsung dengan 8 Slide Materi Mengenal Dunia Animasi Tiga Dimensi (3D) (7 soal per level: 3 Kotak Kuis + {NPC_QUESTIONS_PER_LEVEL} Ujian NPC, lulus ≥ {NPC_PASS_SCORE_REQUIRED}/{NPC_QUESTIONS_PER_LEVEL}).
                </span>
              </div>
              <span
                className={`px-2.5 py-1 rounded-lg font-mono font-bold shrink-0 border ${
                  bankHealth.isValid
                    ? 'bg-[#EFFCF8] border-[#54D6B0] text-[#16847D]'
                    : 'bg-[#FFF1F3] border-[#F4A3B0] text-[#C83E53]'
                }`}
              >
                {bankHealth.isValid
                  ? `Valid · ${bankHealth.totalQuestions} Soal (8 Slide)`
                  : `${bankHealth.errorCount} Error Integritas`}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
