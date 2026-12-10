import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  Eye,
  HelpCircle,
  KeyRound,
  Layers,
  ListOrdered,
  Lock,
  LockOpen,
  Minus,
  Plus,
  RotateCcw,
  Sliders,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { ActivityQuestion, NpcAttemptQuestionRecord } from '../types/game';
import { soundEngine } from '../utils/audio';
import { FORMAT_LABELS } from './quizConcepts';
import { QuizVisualDiagram } from './QuizVisualDiagram';
import { VisualHotspotCanvas } from './VisualHotspotCanvas';
import { CyberSecurityDiagram } from '../components/CyberSecurityDiagram';

export interface ActivityEvaluationResult {
  isCorrect: boolean;
  explanation: string;
  userSummary: string;
  correctSummary: string;
  xp: number;
  points: number;
}

interface ActivityChallengeWidgetProps {
  activity: ActivityQuestion;
  submitLabel?: string;
  optionOrder?: string[];
  attemptSeed?: string | number;
  persistedRecord?: NpcAttemptQuestionRecord;
  isNpcExam?: boolean;
  availableTokenClues?: number;
  onConsumeTokenClue?: () => boolean;
  stageBadgeText?: string;
  forceTimeoutTick?: number;
  hideCorrectionFeedback?: boolean;
  compactWrongFeedback?: boolean;
  onSelectionPreview?: (preview: { selectedOptionIndex?: number; selectedSummary: string }) => void;
  onEvaluated: (result: ActivityEvaluationResult) => void;
}

function hashSeedString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function fixedDeterministicOrder<T>(items: T[], staticKey: string): T[] {
  const arr = [...items];
  let state = hashSeedString(staticKey) || 1;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export const ActivityChallengeWidget: React.FC<ActivityChallengeWidgetProps> = ({
  activity,
  submitLabel = 'Kirim Jawaban',
  optionOrder,
  attemptSeed = 'fixed',
  persistedRecord,
  stageBadgeText,
  forceTimeoutTick = 0,
  hideCorrectionFeedback = false,
  compactWrongFeedback = false,
  onSelectionPreview,
  onEvaluated,
}) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);
  const [selectedSimId, setSelectedSimId] = useState<string | null>(null);
  const [placedWordTokens, setPlacedWordTokens] = useState<{ id: string; text: string }[]>([]);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(null);
  const [codeDials, setCodeDials] = useState<string[]>([]);
  const [allocValues, setAllocValues] = useState<Record<string, number>>({});

  const [submitted, setSubmitted] = useState(Boolean(persistedRecord));
  const [isCorrect, setIsCorrect] = useState(Boolean(persistedRecord?.isCorrect));
  const [correctSummary, setCorrectSummary] = useState(persistedRecord?.correctSummary || '');
  const [explanationText, setExplanationText] = useState(persistedRecord?.explanation || '');

  const lastHandledTimeoutTickRef = useRef<number>(forceTimeoutTick);
  const hydratedContextKeyRef = useRef<string | null>(null);
  const hadPersistedRecordRef = useRef<boolean>(Boolean(persistedRecord));

  // Stable choice options for multiple_choice and image_identify
  const orderedChoiceItems = useMemo(() => {
    const opts = activity.options || [];
    const base = opts.map((text, idx) => ({ id: `opt_${idx}`, text, origIndex: idx }));
    if (!optionOrder || optionOrder.length !== base.length) return base;
    const byId = new Map(base.map((item) => [item.id, item]));
    const resolved = optionOrder
      .map((id) => byId.get(id))
      .filter((v): v is (typeof base)[number] => Boolean(v));
    return resolved.length === base.length ? resolved : base;
  }, [activity, optionOrder]);

  const orderedTrueFalseItems = useMemo(() => {
    const base = [
      { id: 'true', value: true, label: 'BENAR' },
      { id: 'false', value: false, label: 'SALAH' },
    ];
    if (!optionOrder || optionOrder.length !== 2) return base;
    if (optionOrder[0] === 'false') return [base[1], base[0]];
    return base;
  }, [optionOrder]);

  const orderedSimulationOptions = useMemo(() => {
    const sims = activity.simulationOptions || [];
    if (!optionOrder || optionOrder.length !== sims.length) return sims;
    const byId = new Map(sims.map((s) => [s.id, s]));
    const resolved = optionOrder
      .map((id) => byId.get(id))
      .filter((v): v is (typeof sims)[number] => Boolean(v));
    return resolved.length === sims.length ? resolved : sims;
  }, [activity, optionOrder]);

  const localSeedBase = `${activity.id}|${(optionOrder || []).join(',')}|${String(attemptSeed)}`;

  const orderedWordBankTokens = useMemo(() => {
    if (activity.type !== 'ordering' || !activity.correctOrder) return [];
    const base = activity.correctOrder.map((text, idx) => ({ id: `step_${idx}`, text }));
    if (optionOrder && optionOrder.length === base.length) {
      const byId = new Map(base.map((t) => [t.id, t]));
      const resolved = optionOrder
        .map((id) => byId.get(id))
        .filter((v): v is (typeof base)[number] => Boolean(v));
      if (resolved.length === base.length) {
        const sameAsAnswer = resolved.every((t, i) => t.text === activity.correctOrder![i]);
        if (!sameAsAnswer || resolved.length < 2) return resolved;
        return [resolved[resolved.length - 1], ...resolved.slice(0, -1)];
      }
    }
    let shuffled = fixedDeterministicOrder(base, `${localSeedBase}_words`);
    if (
      shuffled.every((t, idx) => t.text === activity.correctOrder![idx]) &&
      shuffled.length > 1
    ) {
      shuffled = [shuffled[shuffled.length - 1], ...shuffled.slice(0, -1)];
    }
    return shuffled;
  }, [activity, optionOrder, localSeedBase]);

  const orderedVisualScene = useMemo(() => {
    const scene = activity.visualScene;
    if (!scene) return undefined;
    if (!optionOrder || optionOrder.length !== scene.hotspots.length) return scene;
    const byId = new Map(scene.hotspots.map((hs) => [hs.id, hs]));
    const reordered = optionOrder
      .map((id) => byId.get(id))
      .filter((hs): hs is (typeof scene.hotspots)[number] => Boolean(hs));
    if (reordered.length !== scene.hotspots.length) return scene;
    const slotCoords = scene.hotspots.map((hs) => ({
      x: hs.x,
      y: hs.y,
      w: hs.w,
      h: hs.h,
    }));
    const remappedHotspots = reordered.map((hs, idx) => ({
      ...hs,
      x: slotCoords[idx].x,
      y: slotCoords[idx].y,
      w: slotCoords[idx].w,
      h: slotCoords[idx].h,
    }));
    return {
      ...scene,
      hotspots: remappedHotspots,
    };
  }, [activity, optionOrder]);

  useEffect(() => {
    const contextKey = localSeedBase;
    const hasPersisted = Boolean(persistedRecord);
    const contextChanged = hydratedContextKeyRef.current !== contextKey;
    const persistedCleared = hadPersistedRecordRef.current && !hasPersisted;

    hadPersistedRecordRef.current = hasPersisted;

    if (!contextChanged && !persistedCleared) {
      if (persistedRecord) {
        setSubmitted(true);
        setIsCorrect(persistedRecord.isCorrect);
        setCorrectSummary(persistedRecord.correctSummary);
        setExplanationText(persistedRecord.explanation);
      }
      return;
    }

    hydratedContextKeyRef.current = contextKey;

    let initSelectedOptionId: string | null = null;
    let initSelectedBool: boolean | null = null;
    let initSelectedSimId: string | null = null;
    let initPlacedWordTokens: { id: string; text: string }[] = [];
    let initSelectedHotspotId: string | null = null;
    const initAllocValues: Record<string, number> = {};
    if (activity.type === 'resource_allocate' && activity.allocationSectors) {
      activity.allocationSectors.forEach((sec) => {
        initAllocValues[sec.id] = sec.minUnits;
      });
    }

    const codeLen = activity.codeLength || activity.correctCode?.length || 3;
    const charset = activity.codeCharset || ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    const firstChar = charset[0] || '0';
    let initCodeDials: string[] =
      activity.type === 'code_lock' ? Array.from({ length: codeLen }, () => firstChar) : [];

    if (persistedRecord) {
      if (persistedRecord.isCorrect) {
        initSelectedOptionId = `opt_${activity.correctIndex ?? 0}`;
        if (activity.type === 'true_false') {
          initSelectedBool = Boolean(activity.correctBoolean);
        } else if (activity.type === 'simulation' && activity.simulationOptions) {
          initSelectedSimId = activity.simulationOptions.find((o) => o.isOptimal)?.id ?? null;
        } else if (activity.type === 'ordering' && activity.correctOrder) {
          initPlacedWordTokens = activity.correctOrder.map((text, idx) => ({
            id: `step_${idx}`,
            text,
          }));
        } else if (activity.type === 'visual_hotspot' && activity.visualScene) {
          initSelectedHotspotId = activity.visualScene.correctHotspotId;
        } else if (activity.type === 'code_lock' && activity.correctCode) {
          initCodeDials = activity.correctCode.split('').slice(0, codeLen);
        } else if (activity.type === 'resource_allocate' && activity.allocationSectors) {
          activity.allocationSectors.forEach((sec) => {
            initAllocValues[sec.id] = sec.targetUnits;
          });
        }
      } else {
        const rawSum = persistedRecord.userSummary || '';
        const strippedSum = rawSum.replace(/^[A-D]\.\s*/i, '');
        const matchedChoice = orderedChoiceItems.find(
          (o) => o.text === rawSum || o.text === strippedSum
        );
        if (matchedChoice) initSelectedOptionId = matchedChoice.id;

        if (activity.type === 'true_false') {
          if (rawSum === 'Benar') initSelectedBool = true;
          else if (rawSum === 'Salah') initSelectedBool = false;
        } else if (activity.type === 'simulation' && activity.simulationOptions) {
          initSelectedSimId = activity.simulationOptions.find((o) => o.label === rawSum)?.id ?? null;
        } else if (activity.type === 'visual_hotspot' && activity.visualScene) {
          initSelectedHotspotId =
            activity.visualScene.hotspots.find((h) => h.label === rawSum)?.id ?? null;
        } else if (activity.type === 'code_lock' && rawSum.startsWith('Kode: ')) {
          const parsedCode = rawSum.replace('Kode: ', '').trim();
          if (parsedCode.length === codeLen) {
            initCodeDials = parsedCode.split('');
          }
        }
      }
    }

    setSelectedOptionId(initSelectedOptionId);
    setSelectedBool(initSelectedBool);
    setSelectedSimId(initSelectedSimId);
    setPlacedWordTokens(initPlacedWordTokens);
    setSelectedHotspotId(initSelectedHotspotId);
    setAllocValues(initAllocValues);
    setCodeDials(initCodeDials);
    lastHandledTimeoutTickRef.current = forceTimeoutTick;

    if (persistedRecord) {
      setSubmitted(true);
      setIsCorrect(persistedRecord.isCorrect);
      setCorrectSummary(persistedRecord.correctSummary);
      setExplanationText(persistedRecord.explanation);
    } else {
      setSubmitted(false);
      setIsCorrect(false);
      setCorrectSummary('');
      setExplanationText('');
    }
  }, [activity, optionOrder, localSeedBase, persistedRecord, orderedChoiceItems, forceTimeoutTick]);

  // Handle forced timeout if timer is triggered externally
  useEffect(() => {
    if (forceTimeoutTick === lastHandledTimeoutTickRef.current) return;
    lastHandledTimeoutTickRef.current = forceTimeoutTick;
    if (submitted || persistedRecord) return;

    let rightSum = '-';
    if (activity.type === 'resource_allocate' && activity.allocationSectors) {
      rightSum = activity.allocationSectors
        .map((s) => `${s.label}: ${s.targetUnits} ${activity.resourceUnit || 'unit'}`)
        .join(' | ');
    } else if (activity.options && activity.options.length > 0) {
      const correctOptionId = `opt_${activity.correctIndex ?? 0}`;
      const rightItem = orderedChoiceItems.find((o) => o.id === correctOptionId);
      rightSum = rightItem?.text || activity.options[activity.correctIndex ?? 0] || '-';
    } else if (activity.type === 'true_false') {
      rightSum = activity.correctBoolean ? 'Benar' : 'Salah';
    } else if (activity.type === 'visual_hotspot' && activity.visualScene) {
      const target = activity.visualScene.hotspots.find(
        (h) => h.id === activity.visualScene?.correctHotspotId
      );
      rightSum = target?.label || '-';
    } else if (activity.type === 'code_lock' && activity.correctCode) {
      rightSum = `Kode: ${activity.correctCode}`;
    } else if (activity.type === 'ordering' && activity.correctOrder) {
      rightSum = activity.correctOrder.join(' ');
    } else if (activity.type === 'simulation' && activity.simulationOptions) {
      rightSum = activity.simulationOptions.find((o) => o.isOptimal)?.label || '-';
    }

    const timeoutExpl = `Waktu menjawab habis sebelum pilihan dikunci. ${activity.explanation}`;
    soundEngine.playWrong();
    setIsCorrect(false);
    setCorrectSummary(rightSum);
    setExplanationText(timeoutExpl);
    setSubmitted(true);

    onEvaluated({
      isCorrect: false,
      explanation: timeoutExpl,
      userSummary: 'Waktu Habis (Tidak Terjawab)',
      correctSummary: rightSum,
      xp: 0,
      points: 0,
    });
  }, [forceTimeoutTick, submitted, persistedRecord, activity, orderedChoiceItems, onEvaluated]);

  const allocTotal = useMemo(() => {
    if (!activity.allocationSectors) return 0;
    return activity.allocationSectors.reduce(
      (sum, sec) => sum + (allocValues[sec.id] ?? sec.minUnits),
      0
    );
  }, [activity.allocationSectors, allocValues]);

  const canSubmit = (): boolean => {
    if (submitted) return false;
    switch (activity.type) {
      case 'multiple_choice':
      case 'image_identify':
        return selectedOptionId !== null;
      case 'true_false':
        return selectedBool !== null;
      case 'visual_hotspot':
        return selectedHotspotId !== null;
      case 'code_lock':
        return Boolean(activity.correctCode) && codeDials.length === activity.correctCode!.length;
      case 'ordering':
        return (
          Boolean(activity.correctOrder?.length) &&
          placedWordTokens.length === (activity.correctOrder?.length || 0)
        );
      case 'simulation':
        return selectedSimId !== null;
      case 'resource_allocate':
        return (
          Boolean(activity.allocationSectors?.length) &&
          allocTotal === (activity.resourceBudget ?? 0)
        );
      default:
        return false;
    }
  };

  const cycleCodeDial = (dialIdx: number, delta: 1 | -1) => {
    if (submitted) return;
    const charset = activity.codeCharset || ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    soundEngine.playClick();
    setCodeDials((prev) => {
      const next = [...prev];
      const current = next[dialIdx] || charset[0];
      const curPos = Math.max(0, charset.indexOf(current));
      const nextPos = (curPos + delta + charset.length) % charset.length;
      next[dialIdx] = charset[nextPos];
      onSelectionPreview?.({
        selectedSummary: `Kode dicoba: ${next.join('')}`,
      });
      return next;
    });
  };

  const handleSubmit = () => {
    if (!canSubmit()) return;
    let correct = false;
    let userSum = '';
    let rightSum = '';
    let expl = activity.explanation;

    if (activity.type === 'multiple_choice' || activity.type === 'image_identify') {
      const correctOptionId = `opt_${activity.correctIndex ?? 0}`;
      const chosenItem = orderedChoiceItems.find((o) => o.id === selectedOptionId);
      const correctItem = orderedChoiceItems.find((o) => o.id === correctOptionId);
      correct = selectedOptionId === correctOptionId;
      userSum = chosenItem?.text || '-';
      rightSum = correctItem?.text || activity.options?.[activity.correctIndex ?? 0] || '';
    } else if (activity.type === 'true_false') {
      correct = selectedBool === activity.correctBoolean;
      userSum = selectedBool ? 'Benar' : 'Salah';
      rightSum = activity.correctBoolean ? 'Benar' : 'Salah';
    } else if (activity.type === 'visual_hotspot' && activity.visualScene) {
      const chosenHs = activity.visualScene.hotspots.find((h) => h.id === selectedHotspotId);
      const rightHs = activity.visualScene.hotspots.find(
        (h) => h.id === activity.visualScene?.correctHotspotId
      );
      correct = selectedHotspotId === activity.visualScene.correctHotspotId;
      userSum = chosenHs?.label || '-';
      rightSum = rightHs ? `${rightHs.label}${rightHs.detail ? ` (${rightHs.detail})` : ''}` : '-';
    } else if (activity.type === 'code_lock' && activity.correctCode) {
      const entered = codeDials.join('').toUpperCase();
      const target = activity.correctCode.toUpperCase();
      correct = entered === target;
      userSum = `Kode: ${entered}`;
      rightSum = `Kode: ${target}`;
    } else if (activity.type === 'ordering' && activity.correctOrder) {
      correct =
        placedWordTokens.length === activity.correctOrder.length &&
        placedWordTokens.every((tok, idx) => tok.text === activity.correctOrder![idx]);
      userSum = placedWordTokens.map((t) => t.text).join(' ');
      rightSum = activity.correctOrder.join(' ');
    } else if (activity.type === 'simulation' && activity.simulationOptions) {
      const chosen = activity.simulationOptions.find((o) => o.id === selectedSimId);
      const optimal = activity.simulationOptions.find((o) => o.isOptimal);
      correct = Boolean(chosen?.isOptimal);
      userSum = chosen?.label || '-';
      rightSum = optimal?.label || '';
      if (chosen) expl = chosen.explanation;
    } else if (activity.type === 'resource_allocate' && activity.allocationSectors) {
      const unit = activity.resourceUnit || 'unit';
      correct = activity.allocationSectors.every(
        (sec) => (allocValues[sec.id] ?? sec.minUnits) === sec.targetUnits
      );
      userSum = activity.allocationSectors
        .map((s) => `${s.label}: ${allocValues[s.id] ?? s.minUnits} ${unit}`)
        .join(' | ');
      rightSum = activity.allocationSectors
        .map((s) => `${s.label}: ${s.targetUnits} ${unit}`)
        .join(' | ');
    }

    if (correct) soundEngine.playCorrect();
    else soundEngine.playWrong();

    setIsCorrect(correct);
    setCorrectSummary(rightSum);
    setExplanationText(expl);
    setSubmitted(true);

    const xp = correct ? activity.xpReward : Math.round(activity.xpReward * 0.25);
    const points = correct ? activity.pointsReward : Math.round(activity.pointsReward * 0.2);
    onEvaluated({
      isCorrect: correct,
      explanation: expl,
      userSummary: userSum,
      correctSummary: rightSum,
      xp,
      points,
    });
  };

  const simChosen =
    activity.type === 'simulation' && selectedSimId
      ? activity.simulationOptions?.find((o) => o.id === selectedSimId)
      : undefined;

  const simMeters = useMemo(() => {
    const base = activity.simulationMeters || { knowledge: 60, stability: 60, sustainability: 60 };
    if (!submitted || !simChosen) return base;
    return {
      knowledge: Math.min(100, Math.max(5, base.knowledge + simChosen.metricsDelta.knowledge)),
      stability: Math.min(100, Math.max(5, base.stability + simChosen.metricsDelta.stability)),
      sustainability: Math.min(100, Math.max(5, base.sustainability + simChosen.metricsDelta.sustainability)),
    };
  }, [activity, submitted, simChosen]);

  const correctOptionId = `opt_${activity.correctIndex ?? 0}`;
  const modeLabel = activity.modeTag || FORMAT_LABELS[activity.type] || 'Tantangan Kuis';

  return (
    <div className="space-y-4 text-[#29445A]">
      {/* Top Meta Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <div className="flex flex-wrap items-center gap-1.5">
          {activity.subjectName && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#E6F7FF] border border-[#54BCEB]/70 text-[#1D82BA]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{activity.subjectName}</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#EFFCF8] border border-[#54D6B0]/60 text-[#16847D]">
            {activity.type === 'resource_allocate' ? (
              <Sliders className="w-3.5 h-3.5" />
            ) : activity.type === 'simulation' ? (
              <Cpu className="w-3.5 h-3.5" />
            ) : activity.type === 'code_lock' ? (
              <Lock className="w-3.5 h-3.5" />
            ) : activity.type === 'image_identify' || activity.type === 'visual_hotspot' ? (
              <Eye className="w-3.5 h-3.5" />
            ) : activity.type === 'ordering' ? (
              <ListOrdered className="w-3.5 h-3.5" />
            ) : (
              <HelpCircle className="w-3.5 h-3.5" />
            )}
            <span>{modeLabel}</span>
          </span>
          {stageBadgeText && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#FFFDF3] border border-[#EACB73] text-[#9C7314]">
              <Layers className="w-3.5 h-3.5" />
              <span>{stageBadgeText}</span>
            </span>
          )}
        </div>

        <span className="font-mono tabular-nums text-[#4B6B84] bg-[#F0F8FF] border border-[#CFEAF8] px-2.5 py-0.5 rounded-lg">
          +{activity.xpReward} XP · +{activity.pointsReward} Poin
        </span>
      </div>

      {/* Scenario / Allocation Context */}
      {activity.context && (
        <div className="p-3.5 rounded-xl border bg-[#FFF9EB] border-[#EACB73] text-xs sm:text-sm leading-relaxed space-y-1 text-[#29445A]">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9C7314] flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>
              {activity.type === 'resource_allocate'
                ? 'Konteks Alokasi Sumber Daya'
                : 'Skenario Pengambilan Keputusan'}
            </span>
          </p>
          <p>{activity.context}</p>
        </div>
      )}

      {/* Diagram Visual for Interpretasi Diagram dan Informasi Visual */}
      {activity.type === 'image_identify' && (activity.visualKey || activity.visualDiagram) && (
        <QuizVisualDiagram
          visualKey={activity.visualKey}
          visualDiagram={activity.visualDiagram}
          caption={activity.visualCaption}
        />
      )}

      {/* Embedded Cybersecurity Visual Diagram for Visual-Based Questions */}
      {activity.cyberDiagramKey && (
        <CyberSecurityDiagram
          diagramKey={activity.cyberDiagramKey}
          compact
          interactive={false}
          caption={activity.visualCaption}
        />
      )}

      <div>
        <p className="text-xs text-[#4B6B84] font-medium mb-1">{activity.instruction}</p>
        <h3 className="font-display text-lg sm:text-xl font-bold text-[#29445A] leading-snug">
          {activity.prompt}
        </h3>
      </div>

      {/* 1. PILIHAN GANDA (Box 1 & 2) + INTERPRETASI DIAGRAM */}
      {(activity.type === 'multiple_choice' || activity.type === 'image_identify') &&
        orderedChoiceItems.length > 0 && (
          <div
            className={
              activity.type === 'image_identify'
                ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5'
                : 'space-y-2.5'
            }
          >
            {orderedChoiceItems.map((item, displayIdx) => {
              const selected = selectedOptionId === item.id;
              const right = item.id === correctOptionId;
              const letter = String.fromCharCode(65 + displayIdx);

              let cls =
                'border-[#CFEAF8] bg-[#FFFFFF] text-[#29445A] hover:border-[#54BCEB] hover:bg-[#F7FBFF]';
              let badgeCls = 'bg-[#E3F3FC] text-[#1D82BA]';
              if (submitted) {
                if (right) {
                  cls = 'border-[#16A34A] bg-[#DCFCE7] text-[#15803D] font-semibold';
                  badgeCls = 'bg-[#16A34A] text-white';
                } else if (selected) {
                  cls = 'border-[#DC2626] bg-[#FEE2E2] text-[#B91C1C] font-medium';
                  badgeCls = 'bg-[#DC2626] text-white';
                }
              } else if (selected) {
                cls = 'border-[#319FD8] bg-[#E6F7FF] text-[#29445A] font-medium shadow-sm';
                badgeCls = 'bg-[#319FD8] text-white';
              }

              if (activity.type === 'image_identify') {
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={submitted}
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedOptionId(item.id);
                      onSelectionPreview?.({
                        selectedOptionIndex: displayIdx,
                        selectedSummary: item.text,
                      });
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border-2 text-sm transition-colors flex items-center justify-between gap-2.5 ${cls}`}
                  >
                    <span className="font-semibold leading-snug">{item.text}</span>
                    {submitted && right ? (
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    ) : submitted && selected && !right ? (
                      <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />
                    ) : (
                      <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded shrink-0 ${badgeCls}`}>
                        {letter}
                      </span>
                    )}
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedOptionId(item.id);
                    onSelectionPreview?.({
                      selectedOptionIndex: displayIdx,
                      selectedSummary: `${letter}. ${item.text}`,
                    });
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border-2 text-sm transition-colors flex items-start justify-between gap-2.5 ${cls}`}
                >
                  <span className="flex items-start gap-2.5">
                    <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded shrink-0 ${badgeCls}`}>
                      {letter}
                    </span>
                    <span className="leading-relaxed">{item.text}</span>
                  </span>
                  {submitted && right && (
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  )}
                  {submitted && selected && !right && (
                    <XCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        )}

      {/* 2. KUIS BENAR ATAU SALAH */}
      {activity.type === 'true_false' && (
        <div className="grid grid-cols-2 gap-3">
          {orderedTrueFalseItems.map((item) => {
            const selected = selectedBool === item.value;
            const right = activity.correctBoolean === item.value;
            let cls =
              'border-[#CFEAF8] bg-[#FFFFFF] text-[#29445A] hover:border-[#54BCEB] hover:bg-[#F7FBFF]';
            if (submitted) {
              if (right) cls = 'border-[#16A34A] bg-[#DCFCE7] text-[#15803D]';
              else if (selected) cls = 'border-[#DC2626] bg-[#FEE2E2] text-[#B91C1C]';
            } else if (selected) {
              cls = 'border-[#319FD8] bg-[#E6F7FF] text-[#1D82BA] shadow-sm';
            }
            return (
              <button
                key={item.id}
                type="button"
                disabled={submitted}
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedBool(item.value);
                  onSelectionPreview?.({
                    selectedSummary: item.value ? 'Benar' : 'Salah',
                  });
                }}
                className={`p-4 rounded-xl border-2 font-display font-bold text-base flex items-center justify-center gap-2 transition-colors ${cls}`}
              >
                <span>{item.label}</span>
                {submitted && right && <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />}
                {submitted && selected && !right && <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}

      {/* 3. SUSUN KATA ATAU FRASA */}
      {activity.type === 'ordering' && activity.correctOrder && (
        <div className="space-y-3">
          <div className="p-3.5 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8] space-y-2">
            <div className="flex items-center justify-between text-xs text-[#4B6B84]">
              <span>Susunan Kata / Frasa ({placedWordTokens.length}/{activity.correctOrder.length}):</span>
              {!submitted && placedWordTokens.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setPlacedWordTokens([]);
                    onSelectionPreview?.({ selectedSummary: '' });
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-[#1D82BA] hover:text-[#319FD8]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
            <div className="min-h-[3rem] flex flex-wrap items-center gap-2">
              {placedWordTokens.length === 0 ? (
                <span className="text-xs text-[#6B8BA4] italic">
                  Klik potongan kata/frasa di bawah sesuai urutan yang benar...
                </span>
              ) : (
                placedWordTokens.map((tok, idx) => {
                  const ok = submitted && activity.correctOrder?.[idx] === tok.text;
                  return (
                    <button
                      key={`${tok.id}_${idx}`}
                      type="button"
                      disabled={submitted}
                      onClick={() => {
                        soundEngine.playClick();
                        setPlacedWordTokens((prev) => {
                          const next = prev.filter((_, pIdx) => pIdx !== idx);
                          onSelectionPreview?.({
                            selectedSummary: next.map((t) => t.text).join(' '),
                          });
                          return next;
                        });
                      }}
                      className={`px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold inline-flex items-center gap-1 transition-colors ${
                        submitted
                          ? ok
                            ? 'border-[#16A34A] bg-[#DCFCE7] text-[#15803D]'
                            : 'border-[#DC2626] bg-[#FEE2E2] text-[#B91C1C]'
                          : 'border-[#319FD8] bg-[#FFFFFF] hover:bg-[#E6F7FF] text-[#1D82BA] shadow-sm'
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-70">{idx + 1}.</span>
                      <span>{tok.text}</span>
                      {submitted && ok && <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />}
                      {submitted && !ok && <XCircle className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {!submitted && (
            <div className="flex flex-wrap gap-2">
              {orderedWordBankTokens.map((tok) => {
                const alreadyPlaced = placedWordTokens.some((p) => p.id === tok.id);
                return (
                  <button
                    key={tok.id}
                    type="button"
                    disabled={alreadyPlaced}
                    onClick={() => {
                      soundEngine.playClick();
                      setPlacedWordTokens((prev) => {
                        const next = [...prev, tok];
                        onSelectionPreview?.({
                          selectedSummary: next.map((t) => t.text).join(' '),
                        });
                        return next;
                      });
                    }}
                    className={`px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                      alreadyPlaced
                        ? 'border-[#E3F3FC] bg-[#F4FAFF] text-[#8FA9BE] cursor-not-allowed'
                        : 'border-[#54BCEB] bg-[#FFFFFF] hover:bg-[#E6F7FF] text-[#29445A] shadow-sm'
                    }`}
                  >
                    {tok.text}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 4. VISUAL DISCOVERY / CLICK-TO-IDENTIFY */}
      {activity.type === 'visual_hotspot' && (orderedVisualScene || activity.visualScene) && (
        <VisualHotspotCanvas
          scene={(orderedVisualScene || activity.visualScene)!}
          selectedHotspotId={selectedHotspotId}
          submitted={submitted}
          onSelect={(hsId) => {
            setSelectedHotspotId(hsId);
            const chosen = (orderedVisualScene || activity.visualScene)?.hotspots.find((h) => h.id === hsId);
            onSelectionPreview?.({
              selectedSummary: chosen?.label || hsId,
            });
          }}
        />
      )}

      {/* 5. TEKA-TEKI KODE KOMBINASI */}
      {activity.type === 'code_lock' && activity.codeClues && (
        <div className="space-y-3.5">
          <div className="p-3.5 rounded-xl bg-[#F4FAFF] border border-[#54BCEB]/70 space-y-2">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1D82BA] flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5" />
              <span>Petunjuk Pemecahan Kode ({activity.codeClues.length} Syarat)</span>
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#29445A]">
              {activity.codeClues.map((clue, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#E3F3FC] text-[#1D82BA] shrink-0">
                    #{idx + 1}
                  </span>
                  <span className="leading-snug">{clue}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[#0F2438] border-2 border-[#319FD8] text-white space-y-3 shadow-inner">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono uppercase tracking-wider text-[#7DD3FC] flex items-center gap-1.5 font-bold">
                {submitted && isCorrect ? (
                  <LockOpen className="w-4 h-4 text-[#34D399]" />
                ) : (
                  <Lock className="w-4 h-4 text-[#FACC15]" />
                )}
                <span>Panel Kunci Kombinasi</span>
              </span>
              <span className="font-mono text-[#CBD5E1]">
                Kode Saat Ini: <strong className="text-[#FDE047]">{codeDials.join('')}</strong>
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 py-1">
              {codeDials.map((val, idx) => {
                const targetChar = activity.correctCode?.[idx];
                const slotOk = submitted && val === targetChar;
                const slotBad = submitted && val !== targetChar;
                return (
                  <div key={idx} className="flex flex-col items-center gap-1.5">
                    <span className="font-mono text-[10px] text-[#94A3B8]">Slot {idx + 1}</span>
                    <button
                      type="button"
                      disabled={submitted}
                      onClick={() => cycleCodeDial(idx, 1)}
                      className="w-14 py-1 rounded-lg bg-[#1E3A5F] hover:bg-[#2A5182] disabled:opacity-40 flex items-center justify-center border border-[#38BDF8]/40 transition-colors"
                      aria-label={`Naikkan slot ${idx + 1}`}
                    >
                      <ChevronUp className="w-4 h-4 text-[#7DD3FC]" />
                    </button>
                    <div
                      className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center font-mono text-2xl font-black tracking-wider ${
                        submitted
                          ? slotOk
                            ? 'bg-[#052E16] border-[#22C55E] text-[#DCFCE7]'
                            : slotBad
                              ? 'bg-[#450A0A] border-[#EF4444] text-[#FEE2E2]'
                              : 'bg-[#102A43] border-[#38BDF8]'
                          : 'bg-[#071524] border-[#FACC15] text-[#FEF08A]'
                      }`}
                    >
                      {val}
                    </div>
                    <button
                      type="button"
                      disabled={submitted}
                      onClick={() => cycleCodeDial(idx, -1)}
                      className="w-14 py-1 rounded-lg bg-[#1E3A5F] hover:bg-[#2A5182] disabled:opacity-40 flex items-center justify-center border border-[#38BDF8]/40 transition-colors"
                      aria-label={`Turunkan slot ${idx + 1}`}
                    >
                      <ChevronDown className="w-4 h-4 text-[#7DD3FC]" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 6. PENGAMBILAN KEPUTUSAN BERBASIS SKENARIO */}
      {activity.type === 'simulation' && orderedSimulationOptions.length > 0 && (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-[#F0F8FF] border border-[#CFEAF8] text-xs">
            {[
              { label: 'Pengetahuan', val: simMeters.knowledge, cls: 'bg-[#319FD8]' },
              { label: 'Stabilitas', val: simMeters.stability, cls: 'bg-[#22C55E]' },
              { label: 'Keberlanjutan', val: simMeters.sustainability, cls: 'bg-[#16A34A]' },
            ].map((m) => (
              <div key={m.label}>
                <div className="flex justify-between mb-1">
                  <span className="text-[#4B6B84]">{m.label}</span>
                  <span className="font-mono font-bold text-[#29445A]">{m.val}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#E3F3FC] overflow-hidden">
                  <div className={`h-full ${m.cls}`} style={{ width: `${m.val}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            {orderedSimulationOptions.map((opt) => {
              const selected = selectedSimId === opt.id;
              let cls =
                'border-[#CFEAF8] bg-[#FFFFFF] text-[#29445A] hover:border-[#54BCEB] hover:bg-[#F7FBFF]';
              if (submitted) {
                if (opt.isOptimal) cls = 'border-[#16A34A] bg-[#DCFCE7] text-[#15803D]';
                else if (selected) cls = 'border-[#DC2626] bg-[#FEE2E2] text-[#B91C1C]';
              } else if (selected) {
                cls = 'border-[#319FD8] bg-[#E6F7FF] text-[#1D82BA] shadow-sm';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedSimId(opt.id);
                    onSelectionPreview?.({
                      selectedSummary: opt.label,
                    });
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border-2 text-xs sm:text-sm transition-colors ${cls}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold">{opt.label}</p>
                    {submitted && opt.isOptimal && <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />}
                    {submitted && selected && !opt.isOptimal && <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />}
                  </div>
                  {submitted && <p className="text-xs text-[#4B6B84] mt-1">{opt.impactSummary}</p>}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 7. SIMULASI ALOKASI SUMBER DAYA */}
      {activity.type === 'resource_allocate' && activity.allocationSectors && (
        <div className="space-y-3.5">
          {activity.resourceConstraints && activity.resourceConstraints.length > 0 && (
            <div className="p-3.5 rounded-xl bg-[#F4FAFF] border border-[#CFEAF8] space-y-1.5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1D82BA]">
                Batasan & Target Strategis
              </p>
              <ul className="space-y-1 text-xs sm:text-sm text-[#29445A]">
                {activity.resourceConstraints.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#1D82BA]">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="p-3 rounded-xl bg-[#0F2438] text-white flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#CBD5E1]">Total Alokasi Terpakai</span>
            <span
              className={`font-mono text-sm font-black tabular-nums ${
                allocTotal === (activity.resourceBudget ?? 0)
                  ? 'text-[#34D399]'
                  : allocTotal > (activity.resourceBudget ?? 0)
                    ? 'text-[#FB7185]'
                    : 'text-[#FDE047]'
              }`}
            >
              {allocTotal} / {activity.resourceBudget ?? 0} {activity.resourceUnit || 'unit'}
            </span>
          </div>

          <div className="space-y-2.5">
            {activity.allocationSectors.map((sec) => {
              const val = allocValues[sec.id] ?? sec.minUnits;
              const step = activity.resourceStep || 1;
              const budget = activity.resourceBudget ?? 0;
              const canDec = !submitted && val - step >= sec.minUnits;
              const canInc =
                !submitted &&
                val + step <= sec.maxUnits &&
                allocTotal + step <= budget;
              const ok = submitted && val === sec.targetUnits;
              const bad = submitted && val !== sec.targetUnits;

              return (
                <div
                  key={sec.id}
                  className={`p-3.5 rounded-xl border-2 space-y-2 ${
                    submitted
                      ? ok
                        ? 'border-[#16A34A] bg-[#DCFCE7]'
                        : bad
                          ? 'border-[#DC2626] bg-[#FEE2E2]'
                          : 'border-[#CFEAF8] bg-[#FFFFFF]'
                      : 'border-[#CFEAF8] bg-[#FFFFFF]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#29445A]">{sec.label}</p>
                      <p className="text-[11px] text-[#4B6B84]">{sec.description}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={!canDec}
                        onClick={() => {
                          soundEngine.playClick();
                          setAllocValues((prev) => {
                            const nextVal = Math.max(sec.minUnits, (prev[sec.id] ?? sec.minUnits) - step);
                            const next = { ...prev, [sec.id]: nextVal };
                            onSelectionPreview?.({
                              selectedSummary: `${sec.label}: ${nextVal} ${activity.resourceUnit || 'unit'}`,
                            });
                            return next;
                          });
                        }}
                        className="w-8 h-8 rounded-lg border border-[#B6DFF4] bg-[#F0F8FF] hover:bg-[#E3F3FC] disabled:opacity-35 flex items-center justify-center text-[#1D82BA]"
                        aria-label={`Kurangi ${sec.label}`}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-mono text-sm font-black tabular-nums min-w-[3.5rem] text-center text-[#29445A]">
                        {val}
                      </span>
                      <button
                        type="button"
                        disabled={!canInc}
                        onClick={() => {
                          soundEngine.playClick();
                          setAllocValues((prev) => {
                            const nextVal = Math.min(sec.maxUnits, (prev[sec.id] ?? sec.minUnits) + step);
                            const next = { ...prev, [sec.id]: nextVal };
                            onSelectionPreview?.({
                              selectedSummary: `${sec.label}: ${nextVal} ${activity.resourceUnit || 'unit'}`,
                            });
                            return next;
                          });
                        }}
                        className="w-8 h-8 rounded-lg border border-[#B6DFF4] bg-[#F0F8FF] hover:bg-[#E3F3FC] disabled:opacity-35 flex items-center justify-center text-[#1D82BA]"
                        aria-label={`Tambah ${sec.label}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#4B6B84]">
                    <span>
                      Batas: {sec.minUnits}–{sec.maxUnits} {activity.resourceUnit || 'unit'}
                    </span>
                    {submitted && (
                      <span className={ok ? 'text-[#15803D] font-bold' : 'text-[#B91C1C] font-bold'}>
                        Target Optimal: {sec.targetUnits} {activity.resourceUnit || 'unit'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Submit or Evaluation Feedback */}
      {!submitted ? (
        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            disabled={!canSubmit()}
            onClick={handleSubmit}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#319FD8] to-[#25AFA7] hover:from-[#268EC4] hover:to-[#1E9B94] disabled:from-[#DCECF7] disabled:to-[#DCECF7] disabled:text-[#7C98AE] text-white font-semibold text-sm inline-flex items-center gap-2 shadow-sm transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>{submitLabel}</span>
          </button>
        </div>
      ) : hideCorrectionFeedback ? null : compactWrongFeedback && !isCorrect ? (
        <div className="p-3 rounded-xl border-2 border-[#DC2626] bg-[#FEE2E2] text-xs sm:text-sm space-y-1.5">
          <p className="font-bold flex items-center gap-2 text-[#B91C1C]">
            <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />
            <span>Jawaban Anda Salah!</span>
          </p>
          {correctSummary && (
            <p className="font-semibold text-[#15803D]">
              Jawaban yang benar: {correctSummary}
            </p>
          )}
          {explanationText && (
            <p className="text-[#29445A] leading-relaxed">
              <strong>Pembahasan:</strong> {explanationText}
            </p>
          )}
        </div>
      ) : (
        <div
          className={`p-4 rounded-xl border-2 text-xs sm:text-sm space-y-1.5 ${
            isCorrect ? 'border-[#16A34A] bg-[#DCFCE7]' : 'border-[#DC2626] bg-[#FEE2E2]'
          }`}
        >
          <p className={`font-bold flex items-center gap-2 ${isCorrect ? 'text-[#15803D]' : 'text-[#B91C1C]'}`}>
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                <span>Jawaban Benar!</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-[#DC2626]" />
                <span>Jawaban Belum Tepat</span>
              </>
            )}
          </p>
          {!isCorrect && correctSummary && (
            <p className="font-semibold text-[#92400E]">
              Jawaban benar: {correctSummary}
            </p>
          )}
          <p className="text-[#29445A] leading-relaxed">{explanationText}</p>
          {activity.reference && (
            <p className="text-[11px] text-[#4B6B84] pt-1 border-t border-[#CBE6F5]/70 flex items-start gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#1D82BA] shrink-0 mt-0.5" />
              <span>
                <strong>Referensi:</strong> {activity.reference}
              </span>
            </p>
          )}
        </div>
      )}
    </div>
  );
};
