import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Rewind,
  FastForward,
  Maximize2,
  Volume2,
  Search,
  ExternalLink,
  AlertCircle,
  Bookmark,
  BookmarkCheck,
  Music,
  Info,
  X,
} from 'lucide-react';
import { SUBTITLES } from './subtitlesData';
import { CHAPTERS } from './chaptersData';
import { SubtitleItem, SubtitleMode } from './types';
import {
  EPISODE_DURATION_SEC,
  YOUTUBE_URL,
  YOUTUBE_VIDEO_ID,
  formatTime,
  speakSpanish,
} from './storage';
import { TransText } from './TransText';

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
            onError?: (event: { data: number }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  setPlaybackRate: (rate: number) => void;
  destroy: () => void;
}

interface VideoPlayerViewProps {
  seekRequest: { time: number; seq: number } | null;
  globalShowTranslation: boolean;
  savedWords: string[];
  onToggleSavedWord: (wordKey: string) => void;
  onAddWatchedSeconds: (delta: number, currentSec: number) => void;
}

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5];

export const VideoPlayerView: React.FC<VideoPlayerViewProps> = ({
  seekRequest,
  globalShowTranslation,
  savedWords,
  onToggleSavedWord,
  onAddWatchedSeconds,
}) => {
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const playerWrapperRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const activeRowRef = useRef<HTMLButtonElement | null>(null);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(EPISODE_DURATION_SEC);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [embedError, setEmbedError] = useState<string | null>(null);

  const [subtitleMode, setSubtitleMode] = useState<SubtitleMode>('click');
  const [selectedSub, setSelectedSub] = useState<SubtitleItem | null>(null);
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState<number>(0);
  const [autoScroll, setAutoScroll] = useState(true);

  const lastTrackedRef = useRef<number>(Date.now());
  const pendingSeekRef = useRef<number | null>(null);

  // Initialize YouTube IFrame API
  useEffect(() => {
    let destroyed = false;

    const initPlayer = () => {
      if (destroyed || !playerContainerRef.current || !window.YT?.Player) return;
      try {
        ytPlayerRef.current = new window.YT.Player(playerContainerRef.current, {
          videoId: YOUTUBE_VIDEO_ID,
          playerVars: {
            rel: 0,
            modestbranding: 1,
            cc_load_policy: 0,
            hl: 'es',
            playsinline: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (e) => {
              if (destroyed) return;
              setIsReady(true);
              const d = e.target.getDuration();
              if (d && d > 0) setDuration(d);
              if (pendingSeekRef.current !== null) {
                e.target.seekTo(pendingSeekRef.current, true);
                setCurrentTime(pendingSeekRef.current);
                pendingSeekRef.current = null;
              }
            },
            onStateChange: (e) => {
              if (destroyed) return;
              const playing = e.data === 1;
              setIsPlaying(playing);
              if (playing) {
                lastTrackedRef.current = Date.now();
              }
            },
            onError: (e) => {
              if (destroyed) return;
              if (e.data === 101 || e.data === 150 || e.data === 100) {
                setEmbedError(
                  'YouTube restringe la reproducción integrada de este video en tu navegador o región. Podés abrir el episodio directamente en YouTube y seguir estudiando todos los subtítulos interactivos aquí.'
                );
              } else {
                setEmbedError(
                  'No se pudo cargar el reproductor integrado de YouTube. Podés ver el video en YouTube y usar los subtítulos sincronizados manualmente aquí.'
                );
              }
            },
          },
        });
      } catch {
        setEmbedError(
          'No se pudo inicializar el reproductor de YouTube. Abrí el enlace directo para ver el episodio.'
        );
      }
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const existing = document.getElementById('yt-iframe-api-script');
      if (!existing) {
        const script = document.createElement('script');
        script.id = 'yt-iframe-api-script';
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.body.appendChild(script);
      }
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        initPlayer();
      };
    }

    return () => {
      destroyed = true;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore
        }
        ytPlayerRef.current = null;
      }
    };
  }, []);

  // Poll REAL YouTube playback time for exact subtitle sync
  useEffect(() => {
    const interval = window.setInterval(() => {
      const player = ytPlayerRef.current;
      if (!player || !isReady) return;
      try {
        const t = player.getCurrentTime();
        if (typeof t === 'number' && !Number.isNaN(t)) {
          setCurrentTime(t);
          const state = player.getPlayerState();
          if (state === 1) {
            const now = Date.now();
            const deltaSec = (now - lastTrackedRef.current) / 1000;
            if (deltaSec >= 4) {
              lastTrackedRef.current = now;
              onAddWatchedSeconds(Math.round(deltaSec), t);
            }
          }
        }
      } catch {
        // ignore transient player read errors
      }
    }, 150);
    return () => window.clearInterval(interval);
  }, [isReady, onAddWatchedSeconds]);

  // Handle external seek requests (from Chapters, Dictionary, Quiz, Grammar)
  useEffect(() => {
    if (!seekRequest) return;
    if (ytPlayerRef.current && isReady) {
      ytPlayerRef.current.seekTo(seekRequest.time, true);
      ytPlayerRef.current.playVideo();
      setCurrentTime(seekRequest.time);
      setSelectedSub(null);
    } else {
      pendingSeekRef.current = seekRequest.time;
      setCurrentTime(seekRequest.time);
    }
  }, [seekRequest, isReady]);

  // Current active subtitle based on real YouTube time
  const activeIndex = useMemo(() => {
    let found = 0;
    for (let i = 0; i < SUBTITLES.length; i++) {
      if (currentTime >= SUBTITLES[i].startTime - 0.15) {
        found = i;
      } else {
        break;
      }
    }
    return found;
  }, [currentTime]);

  const activeSubtitle = SUBTITLES[activeIndex] || SUBTITLES[0];

  // Auto-scroll active subtitle into view inside the right list while playing
  useEffect(() => {
    if (!autoScroll || searchQuery.trim()) return;
    activeRowRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [activeIndex, autoScroll, searchQuery]);

  const filteredSubtitles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SUBTITLES.filter((sub) => {
      if (chapterFilter > 0 && sub.chapterId !== chapterFilter) return false;
      if (!q) return true;
      return (
        sub.spanish.toLowerCase().includes(q) ||
        sub.armenian.toLowerCase().includes(q) ||
        (sub.speaker && sub.speaker.toLowerCase().includes(q)) ||
        formatTime(sub.startTime).includes(q)
      );
    });
  }, [searchQuery, chapterFilter]);

  const seekToTime = (sec: number, autoPlay = false) => {
    const clamped = Math.max(0, Math.min(duration, sec));
    setCurrentTime(clamped);
    if (ytPlayerRef.current && isReady) {
      ytPlayerRef.current.seekTo(clamped, true);
      if (autoPlay) ytPlayerRef.current.playVideo();
    }
  };

  const handlePlay = () => {
    setSelectedSub(null);
    if (ytPlayerRef.current && isReady) {
      ytPlayerRef.current.playVideo();
    }
  };

  const handlePause = () => {
    if (ytPlayerRef.current && isReady) {
      ytPlayerRef.current.pauseVideo();
    }
  };

  const handleRepeatPhrase = () => {
    if (!activeSubtitle) return;
    setSelectedSub(null);
    seekToTime(activeSubtitle.startTime, true);
  };

  const handlePrevPhrase = () => {
    const prevIdx = Math.max(0, activeIndex - 1);
    setSelectedSub(null);
    seekToTime(SUBTITLES[prevIdx].startTime, true);
  };

  const handleNextPhrase = () => {
    const nextIdx = Math.min(SUBTITLES.length - 1, activeIndex + 1);
    setSelectedSub(null);
    seekToTime(SUBTITLES[nextIdx].startTime, true);
  };

  const handleJumpDelta = (delta: number) => {
    seekToTime(currentTime + delta, isPlaying);
  };

  const handleRateChange = (rate: number) => {
    setPlaybackRate(rate);
    if (ytPlayerRef.current && isReady) {
      ytPlayerRef.current.setPlaybackRate(rate);
    }
  };

  const handleFullscreen = () => {
    const el = playerWrapperRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  // Clicking ANY Spanish subtitle opens Armenian translation & details WITHOUT interrupting playback
  const handleSelectSubtitle = (sub: SubtitleItem) => {
    setRevealedIds((prev) => ({ ...prev, [sub.id]: true }));
    setSelectedSub(sub);
  };

  const handleJumpToSubtitle = (e: React.MouseEvent, sub: SubtitleItem) => {
    e.stopPropagation();
    seekToTime(sub.startTime, true);
  };

  const handleContinueWatching = () => {
    if (selectedSub) {
      seekToTime(selectedSub.startTime, true);
    } else if (ytPlayerRef.current && isReady) {
      ytPlayerRef.current.playVideo();
    }
  };

  const currentChapter = CHAPTERS.find((c) => c.id === activeSubtitle.chapterId) || CHAPTERS[0];
  const progressPct = Math.min(100, Math.max(0, (currentTime / duration) * 100));

  const effectiveShowArmenianInList =
    subtitleMode === 'bilingual' || globalShowTranslation;

  return (
    <div className="space-y-6">
      {/* Section Header + Subtitle Mode Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-parchment-300 dark:border-velvet-800">
        <div>
          <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400 tracking-wide">
            Capítulo 25 · 41:47 · {SUBTITLES.length} líneas sincronizadas
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-velvet-950 dark:text-parchment-50 mt-1">
            Reproductor interactivo y subtítulos
          </h2>
          <div className="mt-1.5 text-base text-velvet-800/85 dark:text-parchment-200/85">
            <TransText
              es="Hacé clic en cualquier frase en español para ver la traducción al armenio y su explicación sin interrumpir el video."
              hy="Սեղմիր ցանկացած իսպաներեն արտահայտության վրա՝ տեսանյութը չընդհատելով հայերեն թարգմանությունն ու բացատրությունը բացելու համար։"
              forceShow={globalShowTranslation}
              showIcon
            />
          </div>
        </div>

        {/* Subtitle Display Mode Selector */}
        <div
          className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-parchment-200/80 dark:bg-velvet-800/90 self-start lg:self-auto"
          role="group"
          aria-label="Modo de subtítulos"
        >
          {(
            [
              { id: 'click', label: 'Traducción al hacer clic' },
              { id: 'spanish', label: 'Solo español' },
              { id: 'bilingual', label: 'Español + armenio' },
              { id: 'none', label: 'Sin subtítulos' },
            ] as { id: SubtitleMode; label: string }[]
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setSubtitleMode(mode.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subtitleMode === mode.id
                  ? 'bg-burgundy-700 text-white dark:bg-gold-400 dark:text-velvet-950 shadow-sm'
                  : 'text-velvet-800 dark:text-parchment-200 hover:bg-parchment-100 dark:hover:bg-velvet-900'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Stage: Video Left (Desktop) + Interactive Subtitles Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Video Player + Large Active Subtitle + Controls */}
        <div className="lg:col-span-7 space-y-4">
          <div
            ref={playerWrapperRef}
            className="rounded-xl overflow-hidden bg-velvet-950 border border-parchment-300 dark:border-velvet-800 shadow-sm"
          >
            <div className="relative aspect-video w-full bg-black">
              <div ref={playerContainerRef} className="w-full h-full" />

              {embedError && (
                <div className="absolute inset-0 bg-velvet-950/95 flex flex-col items-center justify-center p-6 text-center text-parchment-50">
                  <AlertCircle className="w-10 h-10 text-gold-400 mb-3" />
                  <p className="text-base font-medium max-w-md">{embedError}</p>
                  <p className="hy text-sm text-gold-300 mt-2 max-w-md">
                    YouTube-ը սահմանափակել է տեսանյութի ներկառուցված նվագարկումը։ Կարող ես բացել բնօրինակ տեսանյութը YouTube-ում և օգտվել բոլոր ինտերակտիվ ենթագրերից այստեղ։
                  </p>
                  <a
                    href={YOUTUBE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-burgundy-700 hover:bg-burgundy-600 text-white text-sm font-medium transition-colors"
                  >
                    Abrir video original en YouTube
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>

            {/* Progress Bar & Timecode */}
            <div className="px-4 pt-3 pb-3.5 bg-velvet-900 text-parchment-100 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono tabular-nums text-parchment-200/80">
                <span>
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
                <span className="truncate ml-4 font-sans text-gold-300">
                  Cap. {currentChapter.id}: {currentChapter.title}
                </span>
              </div>

              {/* Interactive Progress Slider */}
              <div className="relative flex items-center">
                <input
                  type="range"
                  min={0}
                  max={duration}
                  step={1}
                  value={Math.min(duration, Math.floor(currentTime))}
                  onChange={(e) => seekToTime(Number(e.target.value), isPlaying)}
                  aria-label="Barra de progreso del episodio"
                  className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-gold-400 bg-velvet-800"
                  style={{
                    background: `linear-gradient(to right, #d1a74f 0%, #d1a74f ${progressPct}%, #2e2024 ${progressPct}%, #2e2024 100%)`,
                  }}
                />
              </div>

              {/* Transport Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={isPlaying ? handlePause : handlePlay}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-burgundy-700 hover:bg-burgundy-600 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4" />
                        Pausar
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" />
                        Reproducir
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleRepeatPhrase}
                    title="Repetir frase actual"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-velvet-800 hover:bg-velvet-800/70 text-parchment-100 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Repetir frase
                  </button>

                  <button
                    type="button"
                    onClick={handlePrevPhrase}
                    title="Frase anterior"
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-velvet-800 hover:bg-velvet-800/70 text-parchment-100 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Frase anterior</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextPhrase}
                    title="Frase siguiente"
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-velvet-800 hover:bg-velvet-800/70 text-parchment-100 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span className="hidden sm:inline">Frase siguiente</span>
                    <SkipForward className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleJumpDelta(-5)}
                    title="Retroceder 5 segundos"
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-velvet-800 hover:bg-velvet-800/70 text-parchment-100 text-xs font-mono tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Rewind className="w-3.5 h-3.5" />
                    -5s
                  </button>

                  <button
                    type="button"
                    onClick={() => handleJumpDelta(5)}
                    title="Avanzar 5 segundos"
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-velvet-800 hover:bg-velvet-800/70 text-parchment-100 text-xs font-mono tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    +5s
                    <FastForward className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Speed + Fullscreen + YouTube Link */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5 bg-velvet-950/70 p-0.5 rounded-lg">
                    {SPEEDS.map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => handleRateChange(sp)}
                        className={`px-2 py-1 text-xs font-mono tabular-nums rounded-md transition-colors cursor-pointer ${
                          playbackRate === sp
                            ? 'bg-gold-400 text-velvet-950 font-semibold'
                            : 'text-parchment-200/80 hover:text-white'
                        }`}
                      >
                        {sp}x
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleFullscreen}
                    title="Pantalla completa"
                    aria-label="Pantalla completa"
                    className="p-2 rounded-lg bg-velvet-800 hover:bg-velvet-800/70 text-parchment-100 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Large Current Spanish Line Under Video */}
          {subtitleMode !== 'none' && activeSubtitle && (
            <div className="rounded-xl p-5 sm:p-6 bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800">
              <div className="flex items-center justify-between gap-3 text-sm text-velvet-800/75 dark:text-parchment-200/75 mb-2.5">
                <div className="flex flex-wrap items-center gap-2 font-mono tabular-nums">
                  <span>{formatTime(activeSubtitle.startTime)}</span>
                  {activeSubtitle.speaker && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans font-semibold text-burgundy-700 dark:text-gold-400">
                        {activeSubtitle.speaker}
                      </span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="font-sans">
                    {activeSubtitle.category === 'music'
                      ? 'Música'
                      : activeSubtitle.category === 'technical'
                      ? 'Crédito técnico'
                      : activeSubtitle.category === 'pause'
                      ? 'Pausa'
                      : 'Hacé clic para ver la traducción al armenio'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => speakSpanish(activeSubtitle.spanish, 0.9)}
                  title="Escuchar pronunciación"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                  Escuchar
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleSelectSubtitle(activeSubtitle)}
                className="w-full text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-burgundy-700 rounded-md"
              >
                <p className="text-2xl sm:text-3xl font-semibold text-velvet-950 dark:text-parchment-50 leading-snug tracking-tight group-hover:text-burgundy-700 dark:group-hover:text-gold-300 transition-colors">
                  {activeSubtitle.spanish}
                </p>
                {(effectiveShowArmenianInList || revealedIds[activeSubtitle.id]) && (
                  <p className="hy mt-3 text-lg sm:text-xl font-medium text-burgundy-800 dark:text-gold-300 leading-relaxed">
                    {activeSubtitle.armenian}
                  </p>
                )}
              </button>
            </div>
          )}

          {/* Clicked Subtitle Deep Study Card (Opens WITHOUT pausing video) */}
          {selectedSub && (
            <div
              className="rounded-xl p-5 sm:p-6 bg-gold-50/75 dark:bg-velvet-900 border border-gold-300 dark:border-gold-700/60 space-y-4"
              role="region"
              aria-label="Análisis detallado de la frase"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-velvet-800/75 dark:text-parchment-200/75">
                    <span className="font-mono tabular-nums font-semibold text-burgundy-700 dark:text-gold-400">
                      {formatTime(selectedSub.startTime)}
                    </span>
                    {selectedSub.speaker && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium">{selectedSub.speaker}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>Traducción y análisis</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-velvet-950 dark:text-parchment-50 mt-1 leading-snug">
                    {selectedSub.spanish}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSub(null)}
                  aria-label="Cerrar análisis"
                  className="p-1.5 rounded-lg text-velvet-800/70 hover:text-velvet-950 dark:text-parchment-200/70 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 1. Full Armenian Translation */}
              <div className="pt-3 border-t border-gold-200 dark:border-velvet-800">
                <p className="text-xs font-semibold uppercase tracking-wide text-velvet-800/70 dark:text-parchment-200/70 mb-1">
                  Traducción al armenio
                </p>
                <p className="hy text-xl font-medium text-burgundy-900 dark:text-gold-300 leading-relaxed">
                  {selectedSub.armenian}
                </p>
              </div>

              {/* 2. Literal / Expression Note */}
              {selectedSub.literal && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-velvet-800/70 dark:text-parchment-200/70 mb-1">
                    Traducción literal y matiz
                  </p>
                  <p className="hy text-base text-velvet-900 dark:text-parchment-100 leading-relaxed">
                    {selectedSub.literal}
                  </p>
                </div>
              )}

              {/* 3. Key Vocabulary in this line */}
              {selectedSub.vocabulary.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-velvet-800/70 dark:text-parchment-200/70 mb-2">
                    Vocabulario y expresiones clave
                  </p>
                  <div className="space-y-2">
                    {selectedSub.vocabulary.map((v, i) => {
                      const saved = savedWords.includes(v.term);
                      return (
                        <div
                          key={`${v.term}-${i}`}
                          className="flex items-center justify-between gap-3 py-2 px-3.5 rounded-lg bg-white/85 dark:bg-velvet-950/60"
                        >
                          <div className="text-base">
                            <span className="font-semibold text-velvet-950 dark:text-parchment-50">
                              {v.term}
                            </span>
                            <span className="mx-2 text-velvet-800/40 dark:text-parchment-200/40">—</span>
                            <span className="hy text-burgundy-800 dark:text-gold-300">
                              {v.translation}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onToggleSavedWord(v.term)}
                            title={saved ? 'Guardado en mi diccionario' : 'Guardar en mi diccionario'}
                            className="inline-flex items-center gap-1 text-sm font-medium text-burgundy-700 dark:text-gold-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {saved ? (
                              <>
                                <BookmarkCheck className="w-4 h-4" />
                                Guardado
                              </>
                            ) : (
                              <>
                                <Bookmark className="w-4 h-4" />
                                Guardar
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 4. Grammar Explanation in Armenian */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-velvet-800/70 dark:text-parchment-200/70 mb-1">
                  Explicación gramatical
                </p>
                <p className="hy text-base text-velvet-900 dark:text-parchment-100 leading-relaxed">
                  {selectedSub.grammar}
                </p>
              </div>

              {/* 5. Extra Example */}
              {selectedSub.example && (
                <div className="pt-3 border-t border-gold-200 dark:border-velvet-800">
                  <p className="text-xs font-semibold uppercase tracking-wide text-velvet-800/70 dark:text-parchment-200/70 mb-1">
                    Otro ejemplo
                  </p>
                  <p className="text-base font-semibold text-velvet-950 dark:text-parchment-50">
                    {selectedSub.example.es}
                  </p>
                  <p className="hy text-base text-burgundy-800 dark:text-gold-300 mt-1">
                    {selectedSub.example.hy}
                  </p>
                </div>
              )}

              {/* 6. Playback Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleContinueWatching}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-burgundy-700 hover:bg-burgundy-600 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                    Escuchar esta frase ({formatTime(selectedSub.startTime)})
                  </button>
                  <button
                    type="button"
                    onClick={isPlaying ? handlePause : handlePlay}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-950 text-velvet-900 dark:text-parchment-100 text-sm font-medium hover:bg-parchment-100 dark:hover:bg-velvet-800 transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isPlaying ? 'Pausar video' : 'Reproducir'}
                  </button>
                  <button
                    type="button"
                    onClick={() => speakSpanish(selectedSub.spanish, 0.85)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-950 text-velvet-900 dark:text-parchment-100 text-sm font-medium hover:bg-parchment-100 dark:hover:bg-velvet-800 transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    Pronunciar
                  </button>
                </div>

                <a
                  href={`${YOUTUBE_URL}&t=${Math.floor(selectedSub.startTime)}s`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-velvet-800/75 dark:text-parchment-200/75 hover:text-burgundy-700 dark:hover:text-gold-300"
                >
                  Abrir en YouTube
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Scrollable Full 860-line Interactive Subtitle Transcript */}
        <div className="lg:col-span-5 rounded-xl bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 overflow-hidden flex flex-col max-h-[760px]">
          <div className="p-4 border-b border-parchment-200 dark:border-velvet-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-velvet-950 dark:text-parchment-50">
                Subtítulos completos ({filteredSubtitles.length})
              </h3>
              <button
                type="button"
                onClick={() => setAutoScroll((v) => !v)}
                className="text-xs font-medium text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                {autoScroll ? 'Seguimiento: activo' : 'Seguimiento: manual'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-velvet-800/40 dark:text-parchment-200/40" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar frase o personaje..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-parchment-100 dark:bg-velvet-950 border border-parchment-300 dark:border-velvet-800 text-velvet-950 dark:text-parchment-50 placeholder:text-velvet-800/45 dark:placeholder:text-parchment-200/45 focus:outline-none focus:border-burgundy-700 dark:focus:border-gold-400"
                />
              </div>

              <select
                value={chapterFilter}
                onChange={(e) => {
                  const id = Number(e.target.value);
                  setChapterFilter(id);
                  if (id > 0) {
                    const ch = CHAPTERS.find((c) => c.id === id);
                    if (ch) seekToTime(ch.startTime, false);
                  }
                }}
                aria-label="Filtrar por capítulo"
                className="w-full px-3 py-2 text-xs rounded-lg bg-parchment-100 dark:bg-velvet-950 border border-parchment-300 dark:border-velvet-800 text-velvet-950 dark:text-parchment-50 focus:outline-none focus:border-burgundy-700 dark:focus:border-gold-400"
              >
                <option value={0}>Todos los capítulos (00:01–41:47)</option>
                {CHAPTERS.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.timeRange} · {ch.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Subtitle Lines */}
          {subtitleMode === 'none' ? (
            <div className="p-8 text-center text-sm text-velvet-800/70 dark:text-parchment-200/70">
              <p className="font-medium text-velvet-950 dark:text-parchment-50">
                Modo «Sin subtítulos» activado
              </p>
              <p className="mt-1">
                Cambiá a «Traducción al hacer clic», «Solo español» o «Español + armenio» cuando quieras volver a leer los diálogos.
              </p>
            </div>
          ) : (
            <div className="overflow-y-auto thin-scroll divide-y divide-parchment-200/70 dark:divide-velvet-800/70 flex-1">
              {filteredSubtitles.map((sub) => {
                const isActive = sub.id === activeSubtitle.id;
                const isSelected = selectedSub?.id === sub.id;
                const isRevealed = effectiveShowArmenianInList || Boolean(revealedIds[sub.id]);
                const isSpecial = sub.category !== 'dialogue';

                return (
                  <button
                    key={sub.id}
                    ref={isActive ? activeRowRef : null}
                    type="button"
                    onClick={() => handleSelectSubtitle(sub)}
                    className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? 'bg-gold-100/80 dark:bg-burgundy-950/80'
                        : isActive
                        ? 'bg-burgundy-50 dark:bg-velvet-800/90'
                        : 'hover:bg-parchment-100/70 dark:hover:bg-velvet-800/40'
                    }`}
                  >
                    <span
                      role="button"
                      tabIndex={0}
                      title="Saltar a este minuto en el video"
                      onClick={(e) => handleJumpToSubtitle(e, sub)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleJumpToSubtitle(e as unknown as React.MouseEvent, sub);
                        }
                      }}
                      className={`font-mono tabular-nums text-xs pt-1 shrink-0 hover:underline ${
                        isActive || isSelected
                          ? 'text-burgundy-700 dark:text-gold-400 font-semibold'
                          : 'text-velvet-800/55 dark:text-parchment-200/55'
                      }`}
                    >
                      {formatTime(sub.startTime)}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-xs text-velvet-800/65 dark:text-parchment-200/65">
                        {sub.category === 'music' && <Music className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />}
                        {sub.category === 'technical' && <Info className="w-3.5 h-3.5" />}
                        {sub.speaker && <span className="font-semibold">{sub.speaker}</span>}
                        {isSpecial && !sub.speaker && (
                          <span>
                            {sub.category === 'pause'
                              ? 'Pausa'
                              : sub.category === 'technical'
                              ? 'Nota técnica'
                              : 'Fragmento'}
                          </span>
                        )}
                      </div>

                      <p
                        className={`text-base leading-relaxed mt-0.5 ${
                          isSpecial
                            ? 'italic text-velvet-800/75 dark:text-parchment-200/75'
                            : isActive
                            ? 'font-semibold text-velvet-950 dark:text-white'
                            : 'font-medium text-velvet-900 dark:text-parchment-100'
                        }`}
                      >
                        {sub.spanish}
                      </p>

                      {isRevealed && (
                        <p className="hy text-sm sm:text-[15px] text-burgundy-800 dark:text-gold-300 mt-1.5 leading-relaxed">
                          {sub.armenian}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}

              {filteredSubtitles.length === 0 && (
                <div className="p-8 text-center text-sm text-velvet-800/60 dark:text-parchment-200/60">
                  No se encontraron subtítulos con esa búsqueda.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
