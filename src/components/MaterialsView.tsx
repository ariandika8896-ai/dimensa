import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Box,
  Layers,
  Lightbulb,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import {
  CYBER_SECURITY_DECK_TITLE,
  CYBER_SECURITY_SLIDES,
} from '../data/cyberSecurityMaterials';
import { CyberSecurityDiagram } from './CyberSecurityDiagram';
import { CyberPageDecorations } from './CyberPageDecorations';
import { soundEngine } from '../utils/audio';

interface MaterialsViewProps {
  visitedSlides?: number[];
  materialXpAwarded?: number;
  initialSlideNumber?: number;
  onReportReadingProgress?: (payload: {
    currentSlideNumber: number;
    visitedSlides: number[];
    completedAll: boolean;
  }) => void;
  onBackToDashboard: () => void;
  onGoToVideos: () => void;
}

export const MaterialsView: React.FC<MaterialsViewProps> = React.memo(({
  visitedSlides = [],
  materialXpAwarded = 0,
  initialSlideNumber = 1,
  onReportReadingProgress,
  onBackToDashboard,
  onGoToVideos,
}) => {
  const totalSlides = CYBER_SECURITY_SLIDES.length;

  const [slideIndex, setSlideIndex] = useState<number>(() => {
    if (materialXpAwarded < 100 && initialSlideNumber >= 1 && initialSlideNumber <= totalSlides) {
      return initialSlideNumber - 1;
    }
    return 0;
  });

  const [localVisited, setLocalVisited] = useState<number[]>(() => {
    const base = Array.isArray(visitedSlides) ? visitedSlides : [];
    const startSlide =
      materialXpAwarded < 100 && initialSlideNumber >= 1 && initialSlideNumber <= totalSlides
        ? initialSlideNumber
        : 1;
    const initialSet = new Set<number>(base);
    if (startSlide < totalSlides) {
      initialSet.add(startSlide);
    }
    return Array.from(initialSet).sort((a, b) => a - b);
  });

  const bottomNavRef = useRef<HTMLDivElement | null>(null);
  const localVisitedRef = useRef<number[]>(localVisited);
  localVisitedRef.current = localVisited;
  const progressCallbackRef = useRef(onReportReadingProgress);
  progressCallbackRef.current = onReportReadingProgress;

  const currentSlide = CYBER_SECURITY_SLIDES[slideIndex] || CYBER_SECURITY_SLIDES[0];
  const currentSlideNumber = currentSlide.slideNumber;
  const isLastSlide = slideIndex === totalSlides - 1;

  // Sync external persisted visitedSlides updates
  useEffect(() => {
    if (!Array.isArray(visitedSlides) || visitedSlides.length === 0) return;
    const prev = localVisitedRef.current;
    const merged = Array.from(new Set([...prev, ...visitedSlides])).sort((a, b) => a - b);
    if (merged.length !== prev.length) {
      localVisitedRef.current = merged;
      setLocalVisited(merged);
    }
  }, [visitedSlides]);

  // Automatically record Slides 1..7 on visit & report 50% XP milestone (>= 4 slides)
  useEffect(() => {
    const prev = localVisitedRef.current;
    if (currentSlideNumber < totalSlides) {
      const nextSet = new Set(prev);
      nextSet.add(currentSlideNumber);
      const nextVisited = Array.from(nextSet).sort((a, b) => a - b);
      const completedAll = nextVisited.length >= totalSlides;
      if (nextVisited.length !== prev.length) {
        localVisitedRef.current = nextVisited;
        setLocalVisited(nextVisited);
      }
      progressCallbackRef.current?.({
        currentSlideNumber,
        visitedSlides: nextVisited,
        completedAll,
      });
    } else {
      progressCallbackRef.current?.({
        currentSlideNumber,
        visitedSlides: prev,
        completedAll: prev.includes(totalSlides),
      });
    }
  }, [currentSlideNumber, totalSlides]);

  // Automatically mark last slide complete when the reader scrolls to the end of Slide 8
  useEffect(() => {
    if (!isLastSlide || localVisited.includes(totalSlides)) return;

    const completeLastSlide = () => {
      const prev = localVisitedRef.current;
      if (prev.includes(totalSlides)) return;
      const nextSet = new Set(prev);
      for (let n = 1; n <= totalSlides; n += 1) {
        nextSet.add(n);
      }
      const nextVisited = Array.from(nextSet).sort((a, b) => a - b);
      localVisitedRef.current = nextVisited;
      setLocalVisited(nextVisited);
      progressCallbackRef.current?.({
        currentSlideNumber: totalSlides,
        visitedSlides: nextVisited,
        completedAll: true,
      });
    };

    const node = bottomNavRef.current;
    if (!node) return;

    let timerId: number | null = null;
    const scheduleComplete = () => {
      if (timerId !== null) return;
      timerId = window.setTimeout(() => {
        completeLastSlide();
      }, 350);
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            scheduleComplete();
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(node);
    }

    const checkScrollFallback = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 24) {
        scheduleComplete();
      }
    };

    checkScrollFallback();
    window.addEventListener('scroll', checkScrollFallback, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', checkScrollFallback);
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
    };
  }, [isLastSlide, localVisited, totalSlides]);

  const goToSlide = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(totalSlides - 1, nextIdx));
    soundEngine.playClick();
    setSlideIndex(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToVideos = () => {
    soundEngine.playClick();
    if (!localVisitedRef.current.includes(totalSlides)) {
      const nextVisited = Array.from({ length: totalSlides }, (_, idx) => idx + 1);
      localVisitedRef.current = nextVisited;
      setLocalVisited(nextVisited);
      progressCallbackRef.current?.({
        currentSlideNumber: totalSlides,
        visitedSlides: nextVisited,
        completedAll: true,
      });
    }
    onGoToVideos();
  };

  const readingPercent = Math.min(100, Math.round((localVisited.length / totalSlides) * 100));
  const displayedXp = Math.min(100, Math.max(0, materialXpAwarded));

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip">
      <CyberPageDecorations variant="materials" slideNumber={currentSlideNumber} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-28 xl:px-24 min-[1400px]:px-12 min-[1540px]:px-6 py-8 space-y-6 text-[#29445A]">
        {/* Header Bar */}
        <section className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF]/95 p-5 sm:p-6 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1D82BA]">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>
                  Materi Pembelajaran · Slide {currentSlideNumber} dari {totalSlides}
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#29445A] [text-wrap:balance]">
                {CYBER_SECURITY_DECK_TITLE}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onBackToDashboard();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] text-[#29445A] text-xs sm:text-sm font-semibold shadow-sm whitespace-nowrap transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1D82BA] shrink-0" />
                <span>Kembali ke Dashboard</span>
              </button>
            </div>
          </div>

          {/* Automatic Reading Progress & XP Bar (non-navigation) */}
          <div className="pt-3 border-t border-[#E3F3FC] space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium text-[#4B6B84]">
                Progres Membaca Materi: <strong className="text-[#29445A] font-mono tabular-nums">{readingPercent}%</strong>
              </span>
              <span className="font-mono tabular-nums font-semibold text-[#16847D]">
                XP Otomatis Diperoleh: {displayedXp} / 100 XP
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#E3F3FC] border border-[#CFEAF8] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#319FD8] to-[#25AFA7] transition-all duration-300"
                style={{ width: `${readingPercent}%` }}
              />
            </div>
          </div>
        </section>

        {/* Main Slide Content */}
        <article className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF]/95 p-6 sm:p-8 shadow-[0_14px_34px_-16px_rgba(49,159,216,0.2)] space-y-6">
          <div className="space-y-2 pb-4 border-b border-[#E3F3FC]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#16847D]">
              {currentSlide.topicTag}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#29445A]">
              {currentSlide.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4B6B84] leading-relaxed">
              {currentSlide.subtitle}
            </p>
          </div>

          {/* Overview & Learning Objective */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 p-4 rounded-xl bg-[#F4FAFF] border border-[#CFEAF8] space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1D82BA]">
                Pengantar Materi
              </p>
              <p className="text-sm sm:text-base text-[#29445A] leading-relaxed">
                {currentSlide.overview}
              </p>
            </div>
            <div className="lg:col-span-5 p-4 rounded-xl bg-[#EFFCF8] border border-[#54D6B0]/65 space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#16847D] flex items-center gap-1.5">
                <Box className="w-4 h-4" />
                <span>Tujuan Pembelajaran</span>
              </p>
              <p className="text-sm text-[#29445A] leading-relaxed">
                {currentSlide.learningObjective}
              </p>
            </div>
          </div>

          {/* Main Illustration */}
          <div className="rounded-2xl border border-[#CFEAF8] bg-[#F7FBFF] p-4 sm:p-5">
            <CyberSecurityDiagram
              diagramKey={currentSlide.diagramKey}
              caption={currentSlide.diagramCaption}
            />
          </div>

          {/* Proses Pembuatan (Dedicated sequential practice steps on every slide) */}
          <section className="rounded-xl bg-[#F4FAFF] border border-[#8AD3F4] p-5 space-y-3.5">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1D82BA] flex items-center gap-1.5">
                <Layers className="w-4 h-4 shrink-0" />
                <span>Proses Pembuatan</span>
              </p>
              <h3 className="font-display text-base sm:text-lg font-bold text-[#29445A]">
                {currentSlide.processTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#4B6B84] leading-relaxed">
                {currentSlide.processIntro}
              </p>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentSlide.processSteps.map((step, idx) => (
                <li
                  key={step.title}
                  className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#CFEAF8] flex items-start gap-3"
                >
                  <span className="shrink-0 w-7 h-7 rounded-lg bg-gradient-to-br from-[#319FD8] to-[#25AFA7] text-white font-mono text-xs font-bold flex items-center justify-center mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="space-y-1">
                    <p className="font-display font-bold text-xs sm:text-sm text-[#29445A]">
                      {step.title}
                    </p>
                    <p className="text-xs sm:text-sm text-[#4B6B84] leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 4 Key Points */}
          <div className="space-y-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#29445A]">
              Konsep Utama
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {currentSlide.points.map((pt, idx) => (
                <div
                  key={pt.heading}
                  className="p-4 rounded-xl bg-[#F8FCFF] border border-[#CFEAF8] space-y-1.5"
                >
                  <p className="font-display font-bold text-sm sm:text-base text-[#1D82BA]">
                    {idx + 1}. {pt.heading}
                  </p>
                  <p className="text-xs sm:text-sm text-[#29445A] leading-relaxed">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Examples & Case Study */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-[#FFFDF4] border border-[#EACB73]/80 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#9C7314] flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4" />
                <span>Penerapan Sehari-hari</span>
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#29445A]">
                {currentSlide.dailyExamples.map((ex, i) => (
                  <li key={i} className="flex items-start gap-2 leading-relaxed">
                    <span className="font-mono font-bold text-[#9C7314] mt-0.5">•</span>
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-[#F0F8FF] border border-[#8AD3F4] space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1D82BA]">
                {currentSlide.caseExample.label}: {currentSlide.caseExample.title}
              </p>
              <p className="text-xs sm:text-sm text-[#29445A] leading-relaxed">
                {currentSlide.caseExample.scenario}
              </p>
              <p className="text-xs font-semibold text-[#16847D] pt-2 border-t border-[#CFEAF8]">
                Pelajaran: {currentSlide.caseExample.lesson}
              </p>
            </div>
          </div>

          {/* Key Takeaway */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#EFFCF8] to-[#E6F7FF] border border-[#54D6B0]/70 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#16847D] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#29445A]">
              <span className="font-bold text-[#16847D]">Poin Penting: </span>
              {currentSlide.takeaway}
            </div>
          </div>

          {/* Bottom Controls */}
          <div
            ref={bottomNavRef}
            className="pt-4 border-t border-[#E3F3FC] flex flex-wrap items-center justify-between gap-3"
          >
            <button
              type="button"
              disabled={slideIndex === 0}
              onClick={() => goToSlide(slideIndex - 1)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] disabled:opacity-45 disabled:cursor-not-allowed text-[#29445A] text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#1D82BA]" />
              <span>Slide Sebelumnya</span>
            </button>

            {!isLastSlide ? (
              <button
                type="button"
                onClick={() => goToSlide(slideIndex + 1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#319FD8] to-[#25AFA7] hover:from-[#268EC4] hover:to-[#1E9B94] text-white font-display font-bold text-sm shadow-md shadow-[#319FD8]/20 transition-all"
              >
                <span>Slide Berikutnya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGoToVideos}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#319FD8] to-[#25AFA7] hover:from-[#268EC4] hover:to-[#1E9B94] text-white font-display font-bold text-sm shadow-md shadow-[#319FD8]/20 transition-all"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Lanjutkan ke Video</span>
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
});
