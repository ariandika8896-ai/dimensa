import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Clock,
  KeyRound,
  LockOpen,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { CategoryType, GradeLevel, LiveQuizSession } from '../types/game';
import {
  applyOptionOrderToQuestion,
  getQuestionCorrectSummary,
  MysteryQuestPayload,
} from './questionBank';
import { formatGradeCategoryLabel, getLevelMechanism } from './levelMechanisms';
import { ActivityChallengeWidget } from './ActivityChallengeWidget';
import {
  MYSTERY_BUFF_DURATION_SECONDS,
  MYSTERY_BUFFS,
  MysteryBuffIcon,
  MysteryBuffType,
} from './buffs';
import { soundEngine } from '../utils/audio';
import { saveLiveQuizSession } from '../utils/storage';

const WRONG_CORRECTION_DURATION_MS = 1400;
const WRONG_ALERT_DURATION_MS = 2600;

interface MysteryBlockModalProps {
  payload: MysteryQuestPayload;
  accountId: string;
  nickname: string;
  levelNumber: number;
  bankId: string;
  grade: GradeLevel;
  category: CategoryType;
  runCount?: number;
  onComplete: (result: {
    blockId: string;
    blockX: number;
    questionId: string;
    isCorrect: boolean;
    userSummary: string;
    xpEarned: number;
    pointsEarned: number;
    isSimulation: boolean;
    grantedBuff: MysteryBuffType | null;
  }) => void;
}

export const MysteryBlockModal: React.FC<MysteryBlockModalProps> = ({
  payload,
  accountId,
  nickname,
  levelNumber,
  bankId,
  grade,
  category,
  onComplete,
}) => {
  const [evalResult, setEvalResult] = useState<{
    isCorrect: boolean;
    userSummary: string;
    correctSummary: string;
    xp: number;
    points: number;
    grantedBuff: MysteryBuffType | null;
  } | null>(null);
  const [wrongStage, setWrongStage] = useState<'correction' | 'alert' | null>(null);
  const [wrongProgressPct, setWrongProgressPct] = useState(100);
  const completedOnceRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const evalResultRef = useRef(evalResult);
  evalResultRef.current = evalResult;
  const payloadRef = useRef(payload);
  payloadRef.current = payload;

  const mechanism = getLevelMechanism(levelNumber, grade, category);
  const trackLabel = formatGradeCategoryLabel(grade, category);

  const buildBaseSession = (): Omit<LiveQuizSession, 'updatedAt'> => {
    const resolved = applyOptionOrderToQuestion(payload.question, payload.optionOrder);
    return {
      accountId,
      nickname,
      grade,
      category,
      levelNumber,
      bankId,
      mode: 'mystery_box',
      blockId: payload.blockId,
      blockOrder: payload.blockOrder,
      questionIndex: payload.blockOrder,
      questionId: payload.question.id,
      questionType: payload.question.type,
      questionPrompt: payload.question.prompt,
      options: resolved.options,
      correctIndex: resolved.correctIndex,
      correctSummary: getQuestionCorrectSummary(payload.question, payload.optionOrder),
    };
  };

  useEffect(() => {
    completedOnceRef.current = false;
    setEvalResult(null);
    setWrongStage(null);
    setWrongProgressPct(100);
    saveLiveQuizSession({
      ...buildBaseSession(),
      submitted: false,
      updatedAt: new Date().toISOString(),
    });
  }, [payload.blockId, payload.question.id, accountId, nickname, grade, category, levelNumber, bankId]);

  // Wrong answer flow (EXACT 3 seconds total, single active timer at a time):
  // Stage 1 ('correction'): 1.0s showing question, player's wrong answer (X), and true answer key (✓).
  // Stage 2 ('alert'): 2.0s showing "JAWABAN ANDA SALAH" + progress bar, then auto-closing modal.
  useEffect(() => {
    if (wrongStage === 'correction') {
      const correctionTimer = window.setTimeout(() => {
        setWrongStage('alert');
      }, WRONG_CORRECTION_DURATION_MS);
      return () => {
        window.clearTimeout(correctionTimer);
      };
    }

    if (wrongStage === 'alert') {
      setWrongProgressPct(100);
      const startAt = performance.now();
      const interval = window.setInterval(() => {
        const elapsed = performance.now() - startAt;
        const pct = Math.max(0, 100 - (elapsed / WRONG_ALERT_DURATION_MS) * 100);
        setWrongProgressPct(pct);
      }, 50);

      const alertTimer = window.setTimeout(() => {
        window.clearInterval(interval);
        if (completedOnceRef.current) return;
        completedOnceRef.current = true;
        const currentEval = evalResultRef.current;
        const currentPayload = payloadRef.current;
        onCompleteRef.current({
          blockId: currentPayload.blockId,
          blockX: currentPayload.blockX,
          questionId: currentPayload.question.id,
          isCorrect: false,
          userSummary: currentEval?.userSummary || '-',
          xpEarned: 0,
          pointsEarned: 0,
          isSimulation: currentPayload.question.type === 'simulation',
          grantedBuff: null,
        });
      }, WRONG_ALERT_DURATION_MS);

      return () => {
        window.clearInterval(interval);
        window.clearTimeout(alertTimer);
      };
    }

    return undefined;
  }, [wrongStage]);

  const activeBuffDef =
    evalResult?.isCorrect && evalResult.grantedBuff
      ? MYSTERY_BUFFS[evalResult.grantedBuff]
      : null;

  const isCorrectPhase = Boolean(evalResult?.isCorrect && activeBuffDef);
  const isWrongAlertPhase = Boolean(
    evalResult && !evalResult.isCorrect && wrongStage === 'alert'
  );
  const showQuestionOrInlineCorrection = !isCorrectPhase && !isWrongAlertPhase;

  const modalContainerBorder = isWrongAlertPhase
    ? 'border-[#EF4444] bg-[#FFFDFD]'
    : isCorrectPhase
      ? 'border-[#16A34A] bg-[#FFFFFF]'
      : 'border-[#EACB73] bg-[#FFFFFF]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B3A4B]/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mystery-modal-title"
    >
      <div
        className={`w-full max-w-xl rounded-2xl border-2 ${modalContainerBorder} p-4 sm:p-6 shadow-[0_24px_60px_-15px_rgba(27,58,75,0.28)] max-h-[88vh] overflow-y-auto space-y-4 text-[#29445A]`}
      >
        {/* Header (hidden in Wrong Alert Phase so the wrong notification keeps its original alert layout) */}
        {!isWrongAlertPhase && (
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E3F3FC]">
            <div className="flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 shadow-sm ${
                  isCorrectPhase
                    ? 'bg-[#DCFCE7] border-[#16A34A] text-[#15803D]'
                    : 'bg-[#FFFDF3] border-[#EACB73] text-[#9C7314]'
                }`}
              >
                {isCorrectPhase ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  <Box className="w-6 h-6" />
                )}
              </div>
              <div>
                <p
                  className={`text-xs font-semibold ${
                    isCorrectPhase ? 'text-[#15803D]' : 'text-[#9C7314]'
                  }`}
                >
                  Kotak Kuis #{payload.blockOrder}/3 · Level {levelNumber} ({mechanism.name}) ·{' '}
                  {trackLabel}
                </p>
                <h2
                  id="mystery-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#29445A]"
                >
                  {isCorrectPhase ? 'Jawaban Benar & Hadiah Buff!' : 'Tantangan Kotak Pengetahuan'}
                </h2>
              </div>
            </div>
          </div>
        )}

        {/* Mechanism Rule Note */}
        {showQuestionOrInlineCorrection && (
          <div className="px-3.5 py-2.5 rounded-xl bg-[#F4FAFF] border border-[#CFEAF8] text-xs text-[#4B6B84] flex items-start gap-2">
            <LockOpen className="w-4 h-4 text-[#1D82BA] shrink-0 mt-0.5" />
            <span>{mechanism.shortRule}</span>
          </div>
        )}

        {/* Question Phase & 1-second Inline Correction inside original quiz box */}
        {showQuestionOrInlineCorrection && (
          <ActivityChallengeWidget
            activity={payload.question}
            optionOrder={payload.optionOrder}
            attemptSeed={`pkg_${bankId}_l${levelNumber}_box_${payload.blockId}`}
            submitLabel="Jawab Soal Kotak"
            compactWrongFeedback
            onSelectionPreview={(preview) => {
              saveLiveQuizSession({
                ...buildBaseSession(),
                selectedOptionIndex: preview.selectedOptionIndex,
                selectedSummary: preview.selectedSummary,
                submitted: false,
                updatedAt: new Date().toISOString(),
              });
            }}
            onEvaluated={(res) => {
              const base = buildBaseSession();
              const resolvedCorrectSummary =
                res.correctSummary && res.correctSummary !== '-'
                  ? res.correctSummary
                  : getQuestionCorrectSummary(payload.question, payload.optionOrder);
              saveLiveQuizSession({
                ...base,
                selectedOptionIndex:
                  base.options && previewIndexFromSummary(base.options, res.userSummary),
                selectedSummary: res.userSummary,
                correctSummary: resolvedCorrectSummary,
                submitted: true,
                isCorrect: res.isCorrect,
                updatedAt: new Date().toISOString(),
              });
              const grantedBuff = res.isCorrect ? payload.assignedBuff : null;
              setEvalResult({
                isCorrect: res.isCorrect,
                userSummary: res.userSummary,
                correctSummary: resolvedCorrectSummary,
                xp: res.isCorrect ? res.xp + 30 : 0,
                points: res.isCorrect ? res.points + 40 : 0,
                grantedBuff,
              });
              if (!res.isCorrect) {
                setWrongStage('correction');
              }
            }}
          />
        )}

        {/* 1. Correct Answer -> Checkmark + Buff Notification + Manual "LANJUTKAN PETUALANGAN" Button */}
        {evalResult && evalResult.isCorrect && evalResult.grantedBuff && activeBuffDef && (
          <div className="space-y-4 py-1">
            {/* Checkmark & Buff Obtained Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-[#DCFCE7] border-2 border-[#16A34A] text-[#15803D]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white border-2 border-[#16A34A] flex items-center justify-center shrink-0 shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-[#16A34A]" />
                </div>
                <div>
                  <p className="font-display font-extrabold text-base sm:text-lg leading-tight text-[#14532D]">
                    JAWABAN BENAR!
                  </p>
                  <p className="text-xs font-semibold text-[#15803D]">
                    Selamat! Kamu mendapatkan Buff aktif (+{evalResult.xp} XP)
                  </p>
                </div>
              </div>
              {mechanism.usesTokenClues ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#9C7314] font-semibold bg-[#FFFDF3] border border-[#EACB73] px-2.5 py-1 rounded-lg">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>+1 Token Clue</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D] bg-white/80 border border-[#86EFAC] px-2.5 py-1 rounded-lg">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Buff Diperoleh</span>
                </span>
              )}
            </div>

            {/* Buff Card Display */}
            <div
              className={`rounded-2xl border-2 ${activeBuffDef.cardBorderClass} ${activeBuffDef.cardBgClass} p-5 flex flex-col sm:flex-row items-center gap-4 shadow-sm`}
            >
              <div className="w-20 h-20 rounded-2xl bg-white border-2 border-[#CFEAF8] flex items-center justify-center shrink-0 shadow-md">
                <MysteryBuffIcon type={evalResult.grantedBuff} className="w-12 h-12" />
              </div>
              <div className="text-center sm:text-left space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white/90 border border-[#CFEAF8] text-[11px] font-bold uppercase tracking-wider text-[#4B6B84]">
                    {activeBuffDef.codeLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white/90 border border-[#CFEAF8] text-[11px] font-bold text-[#1D82BA]">
                    <Clock className="w-3 h-3" />
                    <span>Durasi: {MYSTERY_BUFF_DURATION_SECONDS} Detik</span>
                  </span>
                </div>
                <h3 className={`font-display text-xl sm:text-2xl font-extrabold ${activeBuffDef.badgeTextClass}`}>
                  {activeBuffDef.name}
                </h3>
                <p className="text-sm text-[#29445A] leading-relaxed">
                  {activeBuffDef.modalDesc}
                </p>
                <p className="text-[11px] font-medium text-[#4B6B84]">
                  Durasi {MYSTERY_BUFF_DURATION_SECONDS} detik akan mulai dihitung setelah kamu menekan tombol di bawah.
                </p>
              </div>
            </div>

            {payload.question.explanation && (
              <div className="px-4 py-3 rounded-xl bg-[#F6FBFF] border border-[#CFEAF8] text-xs sm:text-sm space-y-1">
                <p className="font-bold text-[#1D82BA]">
                  Pembahasan{payload.question.materiTitle ? ` · ${payload.question.materiTitle}` : ''}
                </p>
                <p className="text-[#29445A] leading-relaxed">{payload.question.explanation}</p>
              </div>
            )}

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => {
                  if (completedOnceRef.current) return;
                  completedOnceRef.current = true;
                  soundEngine.playClick();
                  onComplete({
                    blockId: payload.blockId,
                    blockX: payload.blockX,
                    questionId: payload.question.id,
                    isCorrect: true,
                    userSummary: evalResult.userSummary,
                    xpEarned: evalResult.xp,
                    pointsEarned: evalResult.points,
                    isSimulation: payload.question.type === 'simulation',
                    grantedBuff: evalResult.grantedBuff,
                  });
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#54D6B0] to-[#319FD8] hover:from-[#42C69F] hover:to-[#248EC6] text-white font-display font-extrabold text-sm tracking-wide inline-flex items-center justify-center gap-2 shadow-md shadow-[#319FD8]/25 transition-all cursor-pointer"
              >
                <span>LANJUTKAN PETUALANGAN</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* 2. Wrong Answer Stage 2: "JAWABAN ANDA SALAH" Notification + Brief Explanation */}
        {isWrongAlertPhase && (
          <div className="py-6 px-5 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-white border-2 border-[#EF4444] flex items-center justify-center text-[#DC2626] shadow-sm">
              <XCircle className="w-10 h-10" />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
                Kotak Kuis #{payload.blockOrder}/3 · Level {levelNumber}
              </p>
              <h2
                id="mystery-modal-title"
                className="font-display text-2xl sm:text-3xl font-black tracking-wide text-[#991B1B]"
              >
                JAWABAN ANDA SALAH
              </h2>
              <p className="text-sm text-[#7F1D1D] max-w-md mx-auto">
                Kamu belum mendapatkan Buff dari kotak ini. Permainan akan kembali berjalan secara otomatis...
              </p>
            </div>
            {(evalResult?.correctSummary || payload.question.explanation) && (
              <div className="max-w-md mx-auto p-3 rounded-xl bg-white/90 border border-[#FECACA] text-left text-xs space-y-1">
                {evalResult?.correctSummary && (
                  <p className="font-bold text-[#15803D]">
                    Jawaban benar: {evalResult.correctSummary}
                  </p>
                )}
                {payload.question.explanation && (
                  <p className="text-[#29445A] leading-relaxed">
                    <strong>Pembahasan:</strong> {payload.question.explanation}
                  </p>
                )}
              </div>
            )}
            <div className="max-w-xs mx-auto pt-1 space-y-1.5">
              <div className="h-2 w-full rounded-full bg-[#FECACA] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#DC2626] transition-[width] duration-75 ease-linear"
                  style={{ width: `${wrongProgressPct}%` }}
                />
              </div>
              <p className="text-[11px] font-semibold text-[#B91C1C]">
                Melanjutkan petualangan otomatis...
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function previewIndexFromSummary(options: string[], summary: string): number | undefined {
  const stripped = summary.replace(/^[A-D]\.\s*/i, '');
  const idx = options.findIndex((opt) => opt === summary || opt === stripped);
  return idx >= 0 ? idx : undefined;
}
