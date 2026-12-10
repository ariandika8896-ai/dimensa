import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Film,
  Loader2,
  Map as MapIcon,
  Play,
  PlayCircle,
} from 'lucide-react';
import { CyberPageDecorations } from './CyberPageDecorations';
import { soundEngine } from '../utils/audio';
import {
  cacheVideoForOffline,
  evictOfflineVideo,
  fetchVideoAsBlobUrl,
  getOfflineVideoBlobUrl,
  prefetchImageForOffline,
  registerVideoServiceWorker,
} from '../utils/offlineVideoCache';

export interface VideoItemSlot {
  id: string;
  title: string;
  description: string;
  duration?: string;
  category?: string;
  videoSrc?: string;
  thumbnailSrc?: string;
  highlights?: string[];
}

export const DEFAULT_VIDEOS: VideoItemSlot[] = [
  {
    id: 'pendulum-3d-animation-exercise',
    title: 'Latihan Animasi 3D Termudah untuk Pemula (Pendulum)',
    category: 'Animasi 3D',
    duration: '10:32',
    videoSrc: '/assets/aistudio/The_Easiest_3D_Animation_Exercise_for_Beginners_d419b82a.mp4?v=2',
    thumbnailSrc: '/assets/aistudio/pendulum_3d_thumb.jpg?v=2',
    description:
      'Tutorial animasi 3D untuk pemula tentang latihan Pendulum (bandul 3 segmen) sebagai dasar belajar animasi. Membahas konsep titik poros (pivot point), hierarki parent-child, keyframe, gerakan susulan (follow-through), timing, lengkungan gerak (arcs), serta pengaturan kurva animasi.',
    highlights: [
      'Memahami cara kerja rig pendulum 3 segmen dan titik poros (pivot point).',
      'Menerapkan hierarki parent-child agar setiap bagian bergerak selaras.',
      'Mengatur keyframe, timing, dan kurva animasi untuk menghasilkan gerakan halus.',
      'Melatih prinsip follow-through, overlap, dan lengkungan gerak (arcs) dalam animasi 3D.',
    ],
  },
];

// Only treat as genuinely frozen if currentTime makes zero progress for 20s while unpaused
const TRUE_FREEZE_TIMEOUT_MS = 20000;

interface VideosViewProps {
  items?: VideoItemSlot[];
  watchedVideoIds?: string[];
  onVideoPlaybackStarted?: (videoId: string, videoTitle: string) => void;
  onBackToDashboard: () => void;
  onGoToWorldMap?: () => void;
}

export const VideosView: React.FC<VideosViewProps> = ({
  items = DEFAULT_VIDEOS,
  watchedVideoIds = [],
  onVideoPlaybackStarted,
  onBackToDashboard,
  onGoToWorldMap,
}) => {
  const videoList = items.length > 0 ? items : DEFAULT_VIDEOS;
  const [selectedId, setSelectedId] = useState<string>(videoList[0]?.id ?? '');
  const activeVideo =
    videoList.find((item) => item.id === selectedId) || videoList[0];

  const [resolvedSrc, setResolvedSrc] = useState<string | null>(() => {
    const initialSrc = activeVideo?.videoSrc ?? null;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return null;
    }
    return initialSrc;
  });
  const [playerInstanceKey, setPlayerInstanceKey] = useState<number>(0);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(true);
  const [firstFrameReady, setFirstFrameReady] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRecovering, setIsRecovering] = useState<boolean>(false);
  const [recoveryProgress, setRecoveryProgress] = useState<number | null>(null);

  const isMountedRef = useRef<boolean>(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mountedVideoElRef = useRef<HTMLVideoElement | null>(null);
  const activeBlobUrlRef = useRef<string | null>(null);
  const playRequestedRef = useRef<boolean>(false);
  const pendingAutoplayIdRef = useRef<string | null>(null);
  const reportedWatchedIdsRef = useRef<Set<string>>(new Set(watchedVideoIds));
  const prefetchAbortRef = useRef<AbortController | null>(null);
  const recoveryAbortRef = useRef<AbortController | null>(null);
  const freezeTimerRef = useRef<number | null>(null);
  const lastProgressTimeRef = useRef<number>(0);
  const resumeTimeRef = useRef<number>(0);
  const recoveryAttemptedRef = useRef<boolean>(false);
  const isRecoveringRef = useRef<boolean>(false);
  const directStreamFailedRef = useRef<boolean>(false);
  const activeVideoSrcRef = useRef<string | undefined>(activeVideo?.videoSrc);

  activeVideoSrcRef.current = activeVideo?.videoSrc;

  const setVideoElementRef = useCallback((el: HTMLVideoElement | null) => {
    videoRef.current = el;
    if (el) {
      mountedVideoElRef.current = el;
    }
  }, []);

  const clearFreezeTimer = useCallback(() => {
    if (freezeTimerRef.current !== null) {
      window.clearTimeout(freezeTimerRef.current);
      freezeTimerRef.current = null;
    }
  }, []);

  const abortBackgroundCaching = useCallback(() => {
    if (prefetchAbortRef.current) {
      prefetchAbortRef.current.abort();
      prefetchAbortRef.current = null;
    }
  }, []);

  const abortRecoveryDownload = useCallback(() => {
    if (recoveryAbortRef.current) {
      recoveryAbortRef.current.abort();
      recoveryAbortRef.current = null;
    }
  }, []);

  const startIdleOfflineCaching = useCallback((originalSrc?: string) => {
    if (!originalSrc || activeBlobUrlRef.current) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (prefetchAbortRef.current) return;

    const controller = new AbortController();
    prefetchAbortRef.current = controller;
    void cacheVideoForOffline(originalSrc, { signal: controller.signal }).finally(() => {
      if (prefetchAbortRef.current === controller) {
        prefetchAbortRef.current = null;
      }
    });
  }, []);

  const revokeActiveBlob = useCallback(() => {
    if (activeBlobUrlRef.current) {
      const toRevoke = activeBlobUrlRef.current;
      activeBlobUrlRef.current = null;
      if (toRevoke.startsWith('blob:')) {
        URL.revokeObjectURL(toRevoke);
      }
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (videoList.length > 0 && !videoList.some((v) => v.id === selectedId)) {
      setSelectedId(videoList[0].id);
    }
  }, [videoList, selectedId]);

  useEffect(() => {
    watchedVideoIds.forEach((id) => reportedWatchedIdsRef.current.add(id));
  }, [watchedVideoIds]);

  useEffect(() => {
    void registerVideoServiceWorker();
  }, []);

  const recoverWithAuthenticatedFetch = useCallback(
    async (
      originalSrc: string,
      options?: { bypassCache?: boolean }
    ): Promise<boolean> => {
      abortBackgroundCaching();
      abortRecoveryDownload();

      const controller = new AbortController();
      recoveryAbortRef.current = controller;
      isRecoveringRef.current = true;

      if (isMountedRef.current) {
        setIsRecovering(true);
        setRecoveryProgress(0);
        setVideoError(false);
        setErrorMessage(null);
      }

      const blobUrl = await fetchVideoAsBlobUrl(originalSrc, {
        signal: controller.signal,
        bypassCache: options?.bypassCache,
        onProgress: (pct) => {
          if (isMountedRef.current && recoveryAbortRef.current === controller) {
            setRecoveryProgress(pct);
          }
        },
      });

      if (recoveryAbortRef.current === controller) {
        recoveryAbortRef.current = null;
      }

      if (!isMountedRef.current || controller.signal.aborted || activeVideoSrcRef.current !== originalSrc) {
        if (blobUrl && blobUrl.startsWith('blob:')) {
          URL.revokeObjectURL(blobUrl);
        }
        isRecoveringRef.current = false;
        return false;
      }

      isRecoveringRef.current = false;
      setRecoveryProgress(null);

      if (blobUrl) {
        revokeActiveBlob();
        activeBlobUrlRef.current = blobUrl;
        setFirstFrameReady(false);
        setPlayerInstanceKey((k) => k + 1);
        setResolvedSrc(blobUrl);
        setIsRecovering(false);
        setVideoError(false);
        setErrorMessage(null);
        return true;
      }

      setIsRecovering(false);
      return false;
    },
    [abortBackgroundCaching, abortRecoveryDownload, revokeActiveBlob]
  );

  // Resolve video source cleanly per video selection:
  // - Online: mount immediately with direct HTTP Range streaming URL so user-gesture play() is synchronous.
  // - Offline: resolve locally cached Blob from Cache API / IndexedDB.
  useEffect(() => {
    let cancelled = false;
    const originalSrc = activeVideo?.videoSrc;
    const thumbSrc = activeVideo?.thumbnailSrc;

    clearFreezeTimer();
    abortBackgroundCaching();
    abortRecoveryDownload();
    revokeActiveBlob();

    isRecoveringRef.current = false;
    directStreamFailedRef.current = false;
    setVideoError(false);
    setErrorMessage(null);
    setIsRecovering(false);
    setRecoveryProgress(null);
    setFirstFrameReady(false);
    setIsPaused(true);
    recoveryAttemptedRef.current = false;
    lastProgressTimeRef.current = 0;
    resumeTimeRef.current = 0;

    const shouldAutoplay = pendingAutoplayIdRef.current === activeVideo?.id;
    pendingAutoplayIdRef.current = null;
    playRequestedRef.current = shouldAutoplay;
    setHasStarted(shouldAutoplay);

    if (!originalSrc) {
      setResolvedSrc(null);
      setVideoError(true);
      setErrorMessage('Sumber video tidak tersedia.');
      return;
    }

    if (thumbSrc) {
      void prefetchImageForOffline(thumbSrc);
    }

    const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
    if (!isOffline) {
      setPlayerInstanceKey((k) => k + 1);
      setResolvedSrc(originalSrc);
      return () => {
        cancelled = true;
        clearFreezeTimer();
        abortBackgroundCaching();
        abortRecoveryDownload();
        revokeActiveBlob();
      };
    }

    setResolvedSrc(null);
    const resolveOfflineSource = async () => {
      const localBlobUrl = await getOfflineVideoBlobUrl(originalSrc);
      if (cancelled || !isMountedRef.current) {
        if (localBlobUrl && localBlobUrl.startsWith('blob:')) {
          URL.revokeObjectURL(localBlobUrl);
        }
        return;
      }

      if (localBlobUrl) {
        activeBlobUrlRef.current = localBlobUrl;
        setPlayerInstanceKey((k) => k + 1);
        setResolvedSrc(localBlobUrl);
        return;
      }

      setVideoError(true);
      setErrorMessage(
        'Perangkat sedang offline dan video belum tersimpan di penyimpanan lokal.'
      );
    };

    void resolveOfflineSource();

    return () => {
      cancelled = true;
      clearFreezeTimer();
      abortBackgroundCaching();
      abortRecoveryDownload();
      revokeActiveBlob();
    };
  }, [
    activeVideo?.id,
    activeVideo?.videoSrc,
    activeVideo?.thumbnailSrc,
    clearFreezeTimer,
    abortBackgroundCaching,
    abortRecoveryDownload,
    revokeActiveBlob,
  ]);

  // Release media decoder cleanly on unmount without triggering spurious error callbacks
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      clearFreezeTimer();
      abortBackgroundCaching();
      abortRecoveryDownload();
      const el = mountedVideoElRef.current;
      if (el) {
        try {
          el.pause();
          el.onerror = null;
          el.removeAttribute('src');
          el.load();
        } catch {
          // Ignore unmount cleanup errors
        }
        mountedVideoElRef.current = null;
      }
      revokeActiveBlob();
    };
  }, [clearFreezeTimer, abortBackgroundCaching, abortRecoveryDownload, revokeActiveBlob]);

  const handleVideoElementError = useCallback(async () => {
    if (!isMountedRef.current) return;
    const el = videoRef.current;
    if (!el || !el.getAttribute('src')) return;
    if (isRecoveringRef.current) return;

    const mediaError = el.error;
    const originalSrc = activeVideoSrcRef.current;

    if (el.currentTime > 0.5 || lastProgressTimeRef.current > 0.5) {
      resumeTimeRef.current = Math.max(resumeTimeRef.current, el.currentTime, lastProgressTimeRef.current);
    }

    clearFreezeTimer();
    abortBackgroundCaching();

    if (originalSrc && !recoveryAttemptedRef.current) {
      recoveryAttemptedRef.current = true;

      // If playback failed on a cached blob, purge the bad cache entry and fall back to server stream
      if (activeBlobUrlRef.current) {
        revokeActiveBlob();
        await evictOfflineVideo(originalSrc);
        if (!isMountedRef.current || activeVideoSrcRef.current !== originalSrc) return;
        if (typeof navigator === 'undefined' || navigator.onLine !== false) {
          setFirstFrameReady(false);
          setPlayerInstanceKey((k) => k + 1);
          setResolvedSrc(originalSrc);
          setVideoError(false);
          setErrorMessage(null);
          return;
        }
      } else {
        directStreamFailedRef.current = true;
        // Direct <video src> failed (e.g., cross-site iframe cookie/redirect or stream drop):
        // actively recover using credentialed fetch() -> in-memory Blob URL.
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          const localBlobUrl = await getOfflineVideoBlobUrl(originalSrc);
          if (!isMountedRef.current || activeVideoSrcRef.current !== originalSrc) {
            if (localBlobUrl && localBlobUrl.startsWith('blob:')) {
              URL.revokeObjectURL(localBlobUrl);
            }
            return;
          }
          if (localBlobUrl) {
            activeBlobUrlRef.current = localBlobUrl;
            setPlayerInstanceKey((k) => k + 1);
            setResolvedSrc(localBlobUrl);
            setVideoError(false);
            setErrorMessage(null);
            return;
          }
        } else {
          const recovered = await recoverWithAuthenticatedFetch(originalSrc);
          if (recovered || !isMountedRef.current) return;
        }
      }
    }

    if (!isMountedRef.current) return;

    setIsRecovering(false);
    isRecoveringRef.current = false;
    setRecoveryProgress(null);
    setIsPaused(true);
    setVideoError(true);
    if (
      mediaError?.code === MediaError.MEDIA_ERR_DECODE ||
      mediaError?.code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED
    ) {
      setErrorMessage('Format video tidak didukung atau sumber video gagal diakses.');
    } else if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setErrorMessage(
        'Perangkat sedang offline dan file video belum tersedia di penyimpanan lokal.'
      );
    } else {
      setErrorMessage('Pastikan file video tersedia dan coba muat ulang.');
    }
  }, [
    abortBackgroundCaching,
    clearFreezeTimer,
    recoverWithAuthenticatedFetch,
    revokeActiveBlob,
  ]);

  const armFreezeGuard = useCallback(() => {
    const el = videoRef.current;
    if (!el || el.paused || el.ended) return;
    if (freezeTimerRef.current !== null) return;

    const snapshotTime = el.currentTime;
    freezeTimerRef.current = window.setTimeout(() => {
      freezeTimerRef.current = null;
      if (!isMountedRef.current) return;
      const currentEl = videoRef.current;
      if (!currentEl || currentEl.paused || currentEl.ended) return;

      const advanced = Math.abs(currentEl.currentTime - snapshotTime) > 0.1;
      if (advanced || currentEl.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
        return;
      }

      if (typeof navigator !== 'undefined' && navigator.onLine === false && !activeBlobUrlRef.current) {
        setVideoError(true);
        setErrorMessage(
          'Koneksi internet terputus dan video belum tersimpan di penyimpanan lokal.'
        );
        return;
      }

      const originalSrc = activeVideoSrcRef.current;
      if (originalSrc && !activeBlobUrlRef.current && !recoveryAttemptedRef.current) {
        void handleVideoElementError();
        return;
      }

      setVideoError(true);
      setErrorMessage(
        'Video gagal dimuat dalam waktu wajar. Tekan Coba Muat Ulang untuk memutar kembali.'
      );
    }, TRUE_FREEZE_TIMEOUT_MS);
  }, [handleVideoElementError]);

  const handleRetryLoad = async () => {
    soundEngine.playClick();
    clearFreezeTimer();
    abortBackgroundCaching();
    abortRecoveryDownload();
    recoveryAttemptedRef.current = false;
    isRecoveringRef.current = false;
    setVideoError(false);
    setErrorMessage(null);
    setFirstFrameReady(false);
    setIsPaused(true);
    setIsRecovering(true);
    setRecoveryProgress(null);

    const originalSrc = activeVideo?.videoSrc;
    if (!originalSrc) {
      setIsRecovering(false);
      return;
    }

    revokeActiveBlob();

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      const localBlobUrl = await getOfflineVideoBlobUrl(originalSrc);
      if (!isMountedRef.current) {
        if (localBlobUrl && localBlobUrl.startsWith('blob:')) {
          URL.revokeObjectURL(localBlobUrl);
        }
        return;
      }
      if (localBlobUrl) {
        activeBlobUrlRef.current = localBlobUrl;
        setPlayerInstanceKey((k) => k + 1);
        setResolvedSrc(localBlobUrl);
        setIsRecovering(false);
        return;
      }
      setIsRecovering(false);
      setVideoError(true);
      setErrorMessage(
        'Perangkat sedang offline dan video belum tersimpan di penyimpanan lokal.'
      );
      return;
    }

    // Evict any stale/corrupt local cache entry
    await evictOfflineVideo(originalSrc);
    if (!isMountedRef.current) return;

    // If direct <video src> already failed earlier, recover straight via credentialed fetch()
    if (directStreamFailedRef.current) {
      recoveryAttemptedRef.current = true;
      const recovered = await recoverWithAuthenticatedFetch(originalSrc, { bypassCache: true });
      if (recovered || !isMountedRef.current) return;
      setVideoError(true);
      setErrorMessage('Video masih gagal dimuat. Periksa koneksi lalu coba muat ulang.');
      return;
    }

    setPlayerInstanceKey((k) => k + 1);
    setResolvedSrc(originalSrc);
    setIsRecovering(false);
  };

  const isVideoCompleted = activeVideo
    ? watchedVideoIds.includes(activeVideo.id)
    : false;

  const verifyVideoCompleted = () => {
    const el = videoRef.current;
    if (!el || !activeVideo) return;
    if (videoError || el.error) return;
    if (!playRequestedRef.current && el.paused && !el.ended && el.currentTime === 0) return;
    const hasCompletedRatio =
      Number.isFinite(el.duration) &&
      el.duration > 0 &&
      el.currentTime / el.duration >= 0.9;
    if (!el.ended && !hasCompletedRatio) return;
    if (reportedWatchedIdsRef.current.has(activeVideo.id)) return;
    reportedWatchedIdsRef.current.add(activeVideo.id);
    onVideoPlaybackStarted?.(activeVideo.id, activeVideo.title);
  };

  const handlePlayVideo = (videoId?: string) => {
    soundEngine.playClick();

    if (videoId && videoId !== activeVideo?.id) {
      pendingAutoplayIdRef.current = videoId;
      setSelectedId(videoId);
      return;
    }

    // Abort any idle offline download immediately so 100% bandwidth/CPU goes to playback
    abortBackgroundCaching();
    playRequestedRef.current = true;
    setHasStarted(true);
    setIsPaused(false);

    const el = videoRef.current;
    if (!el) return;

    if (el.error || el.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      void handleVideoElementError();
      return;
    }

    if (el.ended) {
      el.currentTime = 0;
    }
    if (el.networkState === HTMLMediaElement.NETWORK_EMPTY) {
      el.load();
    }
    if (el.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
      armFreezeGuard();
    }

    el.play().catch((err: unknown) => {
      if (!isMountedRef.current) return;
      const name = err instanceof Error ? err.name : '';
      if (name === 'AbortError') return;
      clearFreezeTimer();
      const currentEl = videoRef.current;
      if (
        name === 'NotSupportedError' ||
        currentEl?.error ||
        currentEl?.networkState === HTMLMediaElement.NETWORK_NO_SOURCE
      ) {
        void handleVideoElementError();
        return;
      }
      playRequestedRef.current = false;
      setHasStarted(false);
      setIsPaused(true);
    });
  };

  const showInitialStartupIndicator =
    hasStarted && !isPaused && !firstFrameReady && !videoError && !isRecovering;

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-clip text-[#29445A]">
      <CyberPageDecorations variant="videos" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs sm:text-sm text-[#16847D] font-semibold flex items-center gap-1.5">
            <PlayCircle className="w-4 h-4 shrink-0" />
            <span>Galeri Media</span>
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#29445A] mt-1">
            Video Pembelajaran
          </h1>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onBackToDashboard();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#B6DFF4] bg-[#FFFFFF] hover:bg-[#F0F8FF] text-[#29445A] text-xs sm:text-sm font-semibold shadow-sm self-start sm:self-auto whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#319FD8]"
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1D82BA] shrink-0" />
          <span>Kembali ke Dashboard</span>
        </button>
      </div>

      {/* Main Video Player Section */}
      {activeVideo && (
        <section
          aria-label="Pemutar Video Pembelajaran"
          className="rounded-2xl border border-[#C5E7F7] bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_12px_32px_-14px_rgba(49,159,216,0.18)] space-y-5"
        >
          {/* Large Focused HTML5 Video Player */}
          <div className="relative aspect-video w-full rounded-xl overflow-hidden border-2 border-[#BCE3F6] bg-[#0F2438] shadow-md">
            {!videoError ? (
              <>
                {resolvedSrc ? (
                  <video
                    ref={setVideoElementRef}
                    key={`${activeVideo.id}-${playerInstanceKey}`}
                    src={resolvedSrc}
                    controls
                    playsInline
                    preload="metadata"
                    poster={activeVideo.thumbnailSrc}
                    onLoadedMetadata={() => {
                      setVideoError(false);
                      setErrorMessage(null);
                      setIsRecovering(false);
                      isRecoveringRef.current = false;
                      const el = videoRef.current;
                      if (el && resumeTimeRef.current > 0.5) {
                        const targetTime = Math.min(
                          resumeTimeRef.current,
                          Number.isFinite(el.duration) && el.duration > 1 ? el.duration - 0.5 : resumeTimeRef.current
                        );
                        try {
                          el.currentTime = targetTime;
                        } catch {
                          // Ignore seek error before buffer ready
                        }
                        resumeTimeRef.current = 0;
                      }
                    }}
                    onLoadedData={() => {
                      setFirstFrameReady(true);
                      setVideoError(false);
                      setIsRecovering(false);
                      isRecoveringRef.current = false;
                    }}
                    onCanPlay={() => {
                      setFirstFrameReady(true);
                      setVideoError(false);
                      setIsRecovering(false);
                      isRecoveringRef.current = false;
                      clearFreezeTimer();
                      if (
                        playRequestedRef.current &&
                        videoRef.current?.paused &&
                        !videoRef.current?.ended
                      ) {
                        videoRef.current.play().catch((err: unknown) => {
                          if (!isMountedRef.current) return;
                          const name = err instanceof Error ? err.name : '';
                          if (name === 'AbortError') return;
                          if (name === 'NotSupportedError') {
                            void handleVideoElementError();
                            return;
                          }
                          playRequestedRef.current = false;
                          setHasStarted(false);
                          setIsPaused(true);
                        });
                      }
                    }}
                    onCanPlayThrough={() => {
                      clearFreezeTimer();
                    }}
                    onPlay={() => {
                      abortBackgroundCaching();
                      playRequestedRef.current = true;
                      setHasStarted(true);
                      setIsPaused(false);
                      const el = videoRef.current;
                      if (el && el.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
                        armFreezeGuard();
                      }
                    }}
                    onPlaying={() => {
                      clearFreezeTimer();
                      setHasStarted(true);
                      setIsPaused(false);
                      setFirstFrameReady(true);
                      setVideoError(false);
                      setIsRecovering(false);
                      isRecoveringRef.current = false;
                    }}
                    onWaiting={() => {
                      const el = videoRef.current;
                      if (
                        el &&
                        !el.paused &&
                        !el.ended &&
                        el.readyState < HTMLMediaElement.HAVE_FUTURE_DATA
                      ) {
                        armFreezeGuard();
                      }
                    }}
                    onPause={() => {
                      clearFreezeTimer();
                      if (!isRecoveringRef.current) {
                        playRequestedRef.current = false;
                      }
                      setIsPaused(true);
                    }}
                    onTimeUpdate={() => {
                      const el = videoRef.current;
                      if (el) {
                        if (Math.abs(el.currentTime - lastProgressTimeRef.current) > 0.1) {
                          lastProgressTimeRef.current = el.currentTime;
                          clearFreezeTimer();
                        }
                      }
                      verifyVideoCompleted();
                    }}
                    onEnded={() => {
                      clearFreezeTimer();
                      playRequestedRef.current = false;
                      setIsPaused(true);
                      verifyVideoCompleted();
                      startIdleOfflineCaching(activeVideo.videoSrc);
                    }}
                    onError={() => {
                      void handleVideoElementError();
                    }}
                    className="w-full h-full object-contain bg-black"
                  >
                    Browser Anda belum mendukung pemutar video HTML5.
                  </video>
                ) : (
                  activeVideo.thumbnailSrc && (
                    <img
                      src={activeVideo.thumbnailSrc}
                      alt={activeVideo.title}
                      className="w-full h-full object-contain bg-black"
                    />
                  )
                )}

                {!hasStarted && !isRecovering && (
                  <button
                    type="button"
                    onClick={() => handlePlayVideo()}
                    aria-label={`Putar video ${activeVideo.title}`}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-[#0F2438]/30 hover:bg-[#0F2438]/20 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54BCEB]"
                  >
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#319FD8] to-[#25AFA7] text-white flex items-center justify-center shadow-xl shadow-[#0F2438]/40 group-hover:scale-105 transition-transform">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                    </span>
                    <span className="mt-3 px-3.5 py-1.5 rounded-lg bg-[#0F2438]/80 text-white text-xs sm:text-sm font-semibold backdrop-blur-sm">
                      Putar Video
                    </span>
                  </button>
                )}

                {showInitialStartupIndicator && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0F2438]/40">
                    <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0F2438]/85 text-white text-xs sm:text-sm font-medium shadow-md">
                      <Loader2 className="w-4 h-4 animate-spin text-[#54BCEB]" />
                      <span>Memulai pemutaran...</span>
                    </div>
                  </div>
                )}

                {isRecovering && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#0F2438]/75 text-white/90 text-xs sm:text-sm font-medium">
                    <Loader2 className="w-6 h-6 animate-spin text-[#54BCEB]" />
                    <span>
                      {recoveryProgress !== null && recoveryProgress > 0
                        ? `Menyiapkan pemutar video... ${recoveryProgress}%`
                        : 'Memuat ulang pemutar video...'}
                    </span>
                  </div>
                )}
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white/90 space-y-2">
                <Film className="w-10 h-10 text-[#54BCEB]" />
                <p className="font-display font-semibold text-base">
                  Video tidak dapat dimuat
                </p>
                <p className="text-xs text-white/70 max-w-md">
                  {errorMessage || 'Pastikan file video tersedia dan coba muat ulang halaman.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    void handleRetryLoad();
                  }}
                  className="mt-2 px-3.5 py-1.5 rounded-lg bg-[#319FD8] hover:bg-[#258CC4] text-white text-xs font-semibold transition-colors"
                >
                  Coba Muat Ulang
                </button>
              </div>
            )}
          </div>

          {/* Video Title & Description Below Player */}
          <div className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#29445A]">
              {activeVideo.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4B6B84] leading-relaxed">
              {activeVideo.description}
            </p>
            <div
              className={`p-3 rounded-xl border text-xs sm:text-sm font-medium flex items-center gap-2 ${
                isVideoCompleted
                  ? 'bg-[#EFFCF8] border-[#54D6B0]/70 text-[#16847D]'
                  : 'bg-[#F0F8FF] border-[#CFEAF8] text-[#1D82BA]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                {isVideoCompleted
                  ? 'Video selesai ditonton · +80 XP & Lencana Digital Viewer sudah diperoleh.'
                  : 'Tonton video hingga selesai untuk mendapatkan +80 XP dan Lencana Digital Viewer.'}
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Bottom-right Navigation to World Map */}
      <div className="flex justify-end pt-1">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            if (onGoToWorldMap) {
              onGoToWorldMap();
            } else {
              onBackToDashboard();
            }
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#319FD8] to-[#25AFA7] hover:from-[#268EC4] hover:to-[#1E9B94] text-white font-display font-semibold text-sm sm:text-base shadow-md shadow-[#319FD8]/25 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#319FD8]"
        >
          <MapIcon className="w-4 h-4 shrink-0" />
          <span>Lanjut ke Peta Dunia</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
      </div>
    </div>
  );
};
