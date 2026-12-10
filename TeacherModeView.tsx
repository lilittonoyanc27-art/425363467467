import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckSquare,
  ClipboardCheck,
  Copy,
  Eye,
  EyeOff,
  FileText,
  GraduationCap,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Search,
  Sparkles,
  Square,
  Timer,
  Video,
} from 'lucide-react';
import { CHAPTERS } from './chaptersData';
import { DICTIONARY_ENTRIES } from './dictionaryData';
import { EXERCISES } from './exercisesData';
import { GRAMMAR_TOPICS } from './grammarData';
import { QUIZ_QUESTIONS } from './quizData';
import { EPISODE_DURATION_SEC, formatTime } from './storage';
import { TransText } from './TransText';
import { SectionId, StudentProgress, TeacherSettings } from './types';

interface TeacherModeViewProps {
  settings: TeacherSettings;
  progress: StudentProgress;
  onUpdateSettings: (patch: Partial<TeacherSettings>) => void;
  onToggleStudiedExpression: (id: string) => void;
  onJumpToVideo: (timeSec: number) => void;
  onOpenGrammarTopic: (topicId: string) => void;
  onNavigate: (section: SectionId) => void;
}

function playBellChime(): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = [587.33, 880];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.16);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.16 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.16 + 0.7);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.16);
      osc.stop(now + idx * 0.16 + 0.72);
    });
  } catch {
    // Ignore audio context restrictions
  }
}

export const TeacherModeView: React.FC<TeacherModeViewProps> = ({
  settings,
  progress,
  onUpdateSettings,
  onToggleStudiedExpression,
  onJumpToVideo,
  onOpenGrammarTopic,
  onNavigate,
}) => {
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);
  const [customMinute, setCustomMinute] = useState<string>('00');
  const [customSecond, setCustomSecond] = useState<string>('55');
  const [selectedGrammarQuick, setSelectedGrammarQuick] = useState<string>(
    GRAMMAR_TOPICS[0]?.id ?? 'preterito-indefinido'
  );

  // Classroom timer
  const [timerPresetMin, setTimerPresetMin] = useState<number>(3);
  const [remainingSec, setRemainingSec] = useState<number>(180);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [timerFinished, setTimerFinished] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  // Expression checklist filter
  const [exprQuery, setExprQuery] = useState<string>('');
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  useEffect(() => {
    if (!timerRunning) {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setTimerFinished(true);
          playBellChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [timerRunning]);

  const applyPresetMinutes = (mins: number) => {
    setTimerRunning(false);
    setTimerFinished(false);
    setTimerPresetMin(mins);
    setRemainingSec(mins * 60);
  };

  const resetTimer = () => {
    setTimerRunning(false);
    setTimerFinished(false);
    setRemainingSec(timerPresetMin * 60);
  };

  const handleOpenCustomFragment = () => {
    const m = Math.max(0, Math.min(41, Number.parseInt(customMinute || '0', 10) || 0));
    const s = Math.max(0, Math.min(59, Number.parseInt(customSecond || '0', 10) || 0));
    const target = Math.min(EPISODE_DURATION_SEC, m * 60 + s);
    onJumpToVideo(target);
  };

  const selectedChapter = useMemo(
    () => CHAPTERS.find((c) => c.id === selectedChapterId) ?? CHAPTERS[0],
    [selectedChapterId]
  );

  // Student analytics summary
  const quizEntries = Object.values(progress.quizAnswers);
  const quizCorrect = quizEntries.filter((q) => q.correct).length;
  const exerciseEntries = Object.values(progress.exerciseResults);
  const exerciseCorrect = exerciseEntries.filter(Boolean).length;
  const voseoEntries = Object.values(progress.voseoResults);
  const voseoCorrect = voseoEntries.filter(Boolean).length;
  const totalAnswered = quizEntries.length + exerciseEntries.length + voseoEntries.length;
  const totalCorrect = quizCorrect + exerciseCorrect + voseoCorrect;
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  // Homework builder helpers
  const toggleHwChapter = (id: number) => {
    const exists = settings.homeworkChapters.includes(id);
    const next = exists
      ? settings.homeworkChapters.filter((x) => x !== id)
      : [...settings.homeworkChapters, id].sort((a, b) => a - b);
    onUpdateSettings({ homeworkChapters: next });
  };

  const toggleHwGrammar = (id: string) => {
    const exists = settings.homeworkGrammar.includes(id);
    const next = exists
      ? settings.homeworkGrammar.filter((x) => x !== id)
      : [...settings.homeworkGrammar, id];
    onUpdateSettings({ homeworkGrammar: next });
  };

  const toggleHwWord = (id: string) => {
    const exists = settings.homeworkWords.includes(id);
    const next = exists
      ? settings.homeworkWords.filter((x) => x !== id)
      : [...settings.homeworkWords, id];
    onUpdateSettings({ homeworkWords: next });
  };

  const homeworkText = useMemo(() => {
    const chLines = CHAPTERS.filter((c) => settings.homeworkChapters.includes(c.id)).map(
      (c) => `- Cap. ${c.id} (${c.timeRange}): ${c.title} — ${c.titleHy}`
    );
    const grLines = GRAMMAR_TOPICS.filter((g) => settings.homeworkGrammar.includes(g.id)).map(
      (g) => `- ${g.title} (${g.level}) — ${g.titleHy}`
    );
    const wdLines = DICTIONARY_ENTRIES.filter((d) => settings.homeworkWords.includes(d.id)).map(
      (d) => `- ${d.spanish} (${d.timeLabel}) = ${d.armenian}`
    );

    const blocks = [
      'MUÑECA BRAVA — CAPÍTULO 25 | TAREA PARA CASA / ՏՆԱՅԻՆ ԱՇԽԱՏԱՆՔ',
      '',
      '1. Fragmentos para ver y repetir / Դիտել և կրկնել հատվածները:',
      ...(chLines.length ? chLines : ['- (Sin fragmentos seleccionados)']),
      '',
      '2. Temas de gramática / Քերականական թեմաներ:',
      ...(grLines.length ? grLines : ['- (Sin temas seleccionados)']),
      '',
      '3. Expresiones clave para usar en oraciones propias / Հիմնական արտահայտություններ:',
      ...(wdLines.length ? wdLines : ['- (Sin expresiones seleccionadas)']),
    ];

    if (settings.homeworkNote.trim()) {
      blocks.push('', '4. Indicaciones del profesor / Ուսուցչի նշումներ:', settings.homeworkNote.trim());
    }
    return blocks.join('\n');
  }, [settings]);

  const handleCopyHomework = async () => {
    try {
      await navigator.clipboard.writeText(homeworkText);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2400);
    } catch {
      setCopiedNotice(false);
    }
  };

  const filteredExpressions = useMemo(() => {
    const q = exprQuery.trim().toLowerCase();
    const list = DICTIONARY_ENTRIES.filter((entry) => entry.featured || q.length > 0);
    if (!q) return list.slice(0, 40);
    return list
      .filter(
        (entry) =>
          entry.spanish.toLowerCase().includes(q) ||
          entry.armenian.toLowerCase().includes(q) ||
          entry.explanation.toLowerCase().includes(q)
      )
      .slice(0, 40);
  }, [exprQuery]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-parchment-300 dark:border-velvet-800 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-700 dark:text-gold-400">
            MODO PROFESOR · ՈՒՍՈՒՑՉԻ ՌԵԺԻՄ
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
            Panel de clase para el Capítulo 25
          </h2>
          <div className="mt-2 text-sm text-[#614a50] dark:text-[#c7b8bc] max-w-2xl">
            <TransText
              es="Controla traducciones, respuestas, fragmentos de video, temporizador de actividades y tareas personalizadas para tus alumnos."
              hy="Կառավարիր թարգմանությունները, պատասխանները, վիդեո հատվածները, առաջադրանքների վայրկյանաչափը և անհատական տնային աշխատանքները։"
              forceShow={settings.globalShowTranslation}
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('comprension')}
            className="inline-flex items-center gap-2 rounded-lg bg-burgundy-700 hover:bg-burgundy-800 text-white px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            Lanzar test de comprensión
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ejercicios')}
            className="inline-flex items-center gap-2 rounded-lg border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 hover:border-burgundy-600 dark:hover:border-gold-400 px-4 py-2.5 text-sm font-medium text-[#23181b] dark:text-[#f3ece4] transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-burgundy-700 dark:text-gold-400" />
            Abrir 108 ejercicios
          </button>
        </div>
      </div>

      {/* Global classroom switches + Live student snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-5 h-5 text-burgundy-700 dark:text-gold-400" />
            <h3 className="font-editorial text-xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
              Controles de aula en tiempo real
            </h3>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({ globalShowTranslation: !settings.globalShowTranslation })
              }
              className={`w-full flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                settings.globalShowTranslation
                  ? 'border-burgundy-600 dark:border-gold-400 bg-burgundy-50/70 dark:bg-burgundy-950/40'
                  : 'border-parchment-300 dark:border-velvet-800 bg-parchment-50 dark:bg-velvet-950'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-medium text-sm text-[#23181b] dark:text-[#f3ece4]">
                  {settings.globalShowTranslation ? (
                    <Eye className="w-4 h-4 text-burgundy-700 dark:text-gold-400" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-[#7c656b] dark:text-[#a8969b]" />
                  )}
                  Mostrar todas las traducciones al armenio
                </div>
                <p className="text-xs hy text-[#6c555b] dark:text-[#b9a7ac]">
                  Ցույց տալ կամ թաքցնել հայերեն թարգմանությունները ամբողջ հարթակում
                </p>
              </div>
              <span
                className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                  settings.globalShowTranslation
                    ? 'bg-burgundy-700 text-white dark:bg-gold-400 dark:text-velvet-950'
                    : 'bg-parchment-200 dark:bg-velvet-800 text-[#614a50] dark:text-[#c7b8bc]'
                }`}
              >
                {settings.globalShowTranslation ? 'Visible' : 'Al clic'}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                onUpdateSettings({ revealCorrectAnswers: !settings.revealCorrectAnswers })
              }
              className={`w-full flex items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                settings.revealCorrectAnswers
                  ? 'border-burgundy-600 dark:border-gold-400 bg-burgundy-50/70 dark:bg-burgundy-950/40'
                  : 'border-parchment-300 dark:border-velvet-800 bg-parchment-50 dark:bg-velvet-950'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-medium text-sm text-[#23181b] dark:text-[#f3ece4]">
                  <ClipboardCheck className="w-4 h-4 text-burgundy-700 dark:text-gold-400" />
                  Mostrar respuestas correctas (clave del profesor)
                </div>
                <p className="text-xs hy text-[#6c555b] dark:text-[#b9a7ac]">
                  Բացել ճիշտ պատասխանները թեստում, քերականությունում և վարժություններում
                </p>
              </div>
              <span
                className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                  settings.revealCorrectAnswers
                    ? 'bg-burgundy-700 text-white dark:bg-gold-400 dark:text-velvet-950'
                    : 'bg-parchment-200 dark:bg-velvet-800 text-[#614a50] dark:text-[#c7b8bc]'
                }`}
              >
                {settings.revealCorrectAnswers ? 'Activo' : 'Oculto'}
              </span>
            </button>
          </div>

          {/* Quick grammar launcher */}
          <div className="pt-2 border-t border-parchment-200 dark:border-velvet-800 space-y-2.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6e565c] dark:text-[#bfa9af]">
              Abrir tema gramatical en clase · Ընտրել քերականական թեմա
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                value={selectedGrammarQuick}
                onChange={(e) => setSelectedGrammarQuick(e.target.value)}
                className="flex-1 rounded-lg border border-parchment-300 dark:border-velvet-800 bg-parchment-50 dark:bg-velvet-950 px-3 py-2 text-sm text-[#23181b] dark:text-[#f3ece4]"
              >
                {GRAMMAR_TOPICS.map((t, idx) => (
                  <option key={t.id} value={t.id}>
                    {idx + 1}. {t.title} ({t.level})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => onOpenGrammarTopic(selectedGrammarQuick)}
                className="rounded-lg bg-burgundy-700 hover:bg-burgundy-800 text-white px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer"
              >
                Abrir tema
              </button>
            </div>
          </div>
        </section>

        {/* Classroom Timer */}
        <section className="lg:col-span-6 rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-6 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Timer className="w-5 h-5 text-burgundy-700 dark:text-gold-400" />
              <h3 className="font-editorial text-xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
                Temporizador de actividades
              </h3>
            </div>
            <span className="text-xs hy text-[#7c656b] dark:text-[#b7a5aa]">
              Առաջադրանքի ժամաչափ
            </span>
          </div>

          <div className="text-center py-4 rounded-xl bg-parchment-100/80 dark:bg-velvet-950 border border-parchment-200 dark:border-velvet-800">
            <div
              className={`font-mono text-5xl sm:text-6xl font-semibold tabular-nums tracking-tight ${
                timerFinished
                  ? 'text-burgundy-700 dark:text-gold-400'
                  : 'text-[#23181b] dark:text-[#f7f2eb]'
              }`}
            >
              {formatTime(remainingSec)}
            </div>
            {timerFinished && (
              <p className="mt-2 text-xs font-medium text-burgundy-700 dark:text-gold-400">
                ¡Tiempo cumplido! · <span className="hy">Ժամանակը լրացավ։</span>
              </p>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 5, 10, 15].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => applyPresetMinutes(m)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    timerPresetMin === m
                      ? 'bg-burgundy-700 text-white border-burgundy-700 dark:bg-gold-400 dark:text-velvet-950 dark:border-gold-400'
                      : 'border-parchment-300 dark:border-velvet-800 text-[#523d42] dark:text-[#d1c1c5] hover:border-burgundy-500'
                  }`}
                >
                  {m} min
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (remainingSec === 0) setRemainingSec(timerPresetMin * 60);
                  setTimerFinished(false);
                  setTimerRunning((r) => !r);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-burgundy-700 hover:bg-burgundy-800 text-white px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer"
              >
                {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {timerRunning ? 'Pausar' : 'Iniciar temporizador'}
              </button>
              <button
                type="button"
                onClick={resetTimer}
                className="inline-flex items-center gap-2 rounded-lg border border-parchment-300 dark:border-velvet-800 px-4 py-2.5 text-sm font-medium text-[#3c2b2f] dark:text-[#e5d9dc] hover:bg-parchment-100 dark:hover:bg-velvet-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reiniciar
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Fragment selector & Student Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Select exact video fragment */}
        <section className="lg:col-span-6 rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Video className="w-5 h-5 text-burgundy-700 dark:text-gold-400" />
            <h3 className="font-editorial text-xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
              Seleccionar fragmento del episodio
            </h3>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6e565c] dark:text-[#bfa9af]">
              Por capítulo (16 escenas)
            </label>
            <select
              value={selectedChapterId}
              onChange={(e) => setSelectedChapterId(Number(e.target.value))}
              className="w-full rounded-lg border border-parchment-300 dark:border-velvet-800 bg-parchment-50 dark:bg-velvet-950 px-3 py-2 text-sm text-[#23181b] dark:text-[#f3ece4]"
            >
              {CHAPTERS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id}. {c.timeRange} — {c.title}
                </option>
              ))}
            </select>
            <div className="rounded-lg bg-parchment-50 dark:bg-velvet-950 border border-parchment-200 dark:border-velvet-800 p-3 text-xs space-y-1">
              <div className="font-medium text-[#23181b] dark:text-[#f3ece4]">
                {selectedChapter.title} ({selectedChapter.timeRange})
              </div>
              <div className="hy text-[#6c555b] dark:text-[#b9a7ac]">{selectedChapter.titleHy}</div>
              <p className="text-[#523d42] dark:text-[#d1c1c5] pt-1">{selectedChapter.summaryEs}</p>
            </div>
            <button
              type="button"
              onClick={() => onJumpToVideo(selectedChapter.startTime)}
              className="inline-flex items-center gap-2 rounded-lg bg-burgundy-700 hover:bg-burgundy-800 text-white px-4 py-2 text-sm font-medium transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Reproducir desde {formatTime(selectedChapter.startTime)}
            </button>
          </div>

          <div className="pt-3 border-t border-parchment-200 dark:border-velvet-800 space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6e565c] dark:text-[#bfa9af]">
              O ir a un minuto exacto (00:01 – 41:47)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                max={41}
                value={customMinute}
                onChange={(e) => setCustomMinute(e.target.value)}
                aria-label="Minutos"
                className="w-20 rounded-lg border border-parchment-300 dark:border-velvet-800 bg-parchment-50 dark:bg-velvet-950 px-3 py-2 text-sm font-mono text-center text-[#23181b] dark:text-[#f3ece4]"
              />
              <span className="font-mono font-bold text-[#614a50] dark:text-[#c7b8bc]">:</span>
              <input
                type="number"
                min={0}
                max={59}
                value={customSecond}
                onChange={(e) => setCustomSecond(e.target.value)}
                aria-label="Segundos"
                className="w-20 rounded-lg border border-parchment-300 dark:border-velvet-800 bg-parchment-50 dark:bg-velvet-950 px-3 py-2 text-sm font-mono text-center text-[#23181b] dark:text-[#f3ece4]"
              />
              <button
                type="button"
                onClick={handleOpenCustomFragment}
                className="rounded-lg border border-burgundy-700 dark:border-gold-400 text-burgundy-700 dark:text-gold-400 hover:bg-burgundy-700 hover:text-white dark:hover:bg-gold-400 dark:hover:text-velvet-950 px-4 py-2 text-sm font-medium transition-colors cursor-pointer"
              >
                Abrir minuto
              </button>
            </div>
          </div>
        </section>

        {/* Student Results Summary */}
        <section className="lg:col-span-6 rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-editorial text-xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
              Resultados actuales del estudiante
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('progreso')}
              className="text-xs font-medium text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer"
            >
              Ver informe completo
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="rounded-lg bg-parchment-50 dark:bg-velvet-950 border border-parchment-200 dark:border-velvet-800 p-3.5">
              <div className="text-xs text-[#6e565c] dark:text-[#bfa9af]">Minutos vistos</div>
              <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#23181b] dark:text-[#f7f2eb]">
                {Math.round(progress.watchedSeconds / 60)} min
              </div>
            </div>
            <div className="rounded-lg bg-parchment-50 dark:bg-velvet-950 border border-parchment-200 dark:border-velvet-800 p-3.5">
              <div className="text-xs text-[#6e565c] dark:text-[#bfa9af]">Precisión global</div>
              <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-burgundy-700 dark:text-gold-400">
                {accuracy}%
              </div>
            </div>
            <div className="rounded-lg bg-parchment-50 dark:bg-velvet-950 border border-parchment-200 dark:border-velvet-800 p-3.5">
              <div className="text-xs text-[#6e565c] dark:text-[#bfa9af]">Test (50)</div>
              <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#23181b] dark:text-[#f7f2eb]">
                {quizCorrect}/{QUIZ_QUESTIONS.length}
              </div>
            </div>
            <div className="rounded-lg bg-parchment-50 dark:bg-velvet-950 border border-parchment-200 dark:border-velvet-800 p-3.5">
              <div className="text-xs text-[#6e565c] dark:text-[#bfa9af]">Ejercicios ({EXERCISES.length})</div>
              <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#23181b] dark:text-[#f7f2eb]">
                {exerciseCorrect}/{EXERCISES.length}
              </div>
            </div>
            <div className="rounded-lg bg-parchment-50 dark:bg-velvet-950 border border-parchment-200 dark:border-velvet-800 p-3.5">
              <div className="text-xs text-[#6e565c] dark:text-[#bfa9af]">Gramática (20)</div>
              <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#23181b] dark:text-[#f7f2eb]">
                {progress.completedGrammar.length}/{GRAMMAR_TOPICS.length}
              </div>
            </div>
            <div className="rounded-lg bg-parchment-50 dark:bg-velvet-950 border border-parchment-200 dark:border-velvet-800 p-3.5">
              <div className="text-xs text-[#6e565c] dark:text-[#bfa9af]">Voseo (20)</div>
              <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#23181b] dark:text-[#f7f2eb]">
                {voseoCorrect}/20
              </div>
            </div>
          </div>

          <p className="text-xs hy text-[#6c555b] dark:text-[#b9a7ac]">
            Բոլոր արդյունքները պահպանվում են տեղում և թարմացվում են իրական ժամանակում՝ ըստ աշակերտի կատարած առաջադրանքների։
          </p>
        </section>
      </div>

      {/* Homework Builder */}
      <section className="rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-burgundy-700 dark:text-gold-400" />
            <div>
              <h3 className="font-editorial text-xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
                Generador de tarea para casa
              </h3>
              <p className="text-xs hy text-[#6c555b] dark:text-[#b9a7ac]">
                Ստեղծիր երկլեզու տնային աշխատանք՝ ընտրելով տեսարաններ, քերականություն և արտահայտություններ
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyHomework}
              className="inline-flex items-center gap-1.5 rounded-lg bg-burgundy-700 hover:bg-burgundy-800 text-white px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer"
            >
              {copiedNotice ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedNotice ? 'Copiado' : 'Copiar tarea'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-300 dark:border-velvet-800 px-3.5 py-2 text-xs font-medium text-[#3c2b2f] dark:text-[#e5d9dc] hover:bg-parchment-100 dark:hover:bg-velvet-800 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Imprimir
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Select chapters */}
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6e565c] dark:text-[#bfa9af]">
              1. Capítulos ({settings.homeworkChapters.length})
            </div>
            <div className="max-h-52 overflow-y-auto thin-scroll space-y-1 pr-1">
              {CHAPTERS.map((c) => {
                const checked = settings.homeworkChapters.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleHwChapter(c.id)}
                    className={`w-full flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                      checked
                        ? 'bg-burgundy-50 dark:bg-burgundy-950/50 text-burgundy-800 dark:text-gold-300'
                        : 'hover:bg-parchment-100 dark:hover:bg-velvet-800 text-[#3c2b2f] dark:text-[#d8c9cd]'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 shrink-0 mt-0.5 text-burgundy-700 dark:text-gold-400" />
                    ) : (
                      <Square className="w-4 h-4 shrink-0 mt-0.5 opacity-50" />
                    )}
                    <span>
                      <strong className="font-mono">{c.timeRange}</strong> · {c.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Select grammar */}
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6e565c] dark:text-[#bfa9af]">
              2. Gramática ({settings.homeworkGrammar.length})
            </div>
            <div className="max-h-52 overflow-y-auto thin-scroll space-y-1 pr-1">
              {GRAMMAR_TOPICS.map((g) => {
                const checked = settings.homeworkGrammar.includes(g.id);
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => toggleHwGrammar(g.id)}
                    className={`w-full flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                      checked
                        ? 'bg-burgundy-50 dark:bg-burgundy-950/50 text-burgundy-800 dark:text-gold-300'
                        : 'hover:bg-parchment-100 dark:hover:bg-velvet-800 text-[#3c2b2f] dark:text-[#d8c9cd]'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 shrink-0 mt-0.5 text-burgundy-700 dark:text-gold-400" />
                    ) : (
                      <Square className="w-4 h-4 shrink-0 mt-0.5 opacity-50" />
                    )}
                    <span>
                      {g.title} · {g.level}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Select words */}
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#6e565c] dark:text-[#bfa9af]">
              3. Expresiones ({settings.homeworkWords.length})
            </div>
            <div className="max-h-52 overflow-y-auto thin-scroll space-y-1 pr-1">
              {DICTIONARY_ENTRIES.slice(0, 45).map((d) => {
                const checked = settings.homeworkWords.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => toggleHwWord(d.id)}
                    className={`w-full flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                      checked
                        ? 'bg-burgundy-50 dark:bg-burgundy-950/50 text-burgundy-800 dark:text-gold-300'
                        : 'hover:bg-parchment-100 dark:hover:bg-velvet-800 text-[#3c2b2f] dark:text-[#d8c9cd]'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 shrink-0 mt-0.5 text-burgundy-700 dark:text-gold-400" />
                    ) : (
                      <Square className="w-4 h-4 shrink-0 mt-0.5 opacity-50" />
                    )}
                    <span>
                      <strong>{d.spanish}</strong> — <span className="hy">{d.armenian}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6e565c] dark:text-[#bfa9af] mb-1.5">
              Nota personalizada del profesor
            </label>
            <textarea
              rows={5}
              value={settings.homeworkNote}
              onChange={(e) => onUpdateSettings({ homeworkNote: e.target.value })}
              placeholder="Ej.: Escribe 6 oraciones con voseo argentino usando las expresiones seleccionadas..."
              className="w-full rounded-lg border border-parchment-300 dark:border-velvet-800 bg-parchment-50 dark:bg-velvet-950 p-3 text-sm text-[#23181b] dark:text-[#f3ece4]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#6e565c] dark:text-[#bfa9af] mb-1.5">
              Vista previa de la hoja de tarea
            </label>
            <pre className="w-full h-36 overflow-y-auto thin-scroll whitespace-pre-wrap rounded-lg border border-parchment-300 dark:border-velvet-800 bg-parchment-50 dark:bg-velvet-950 p-3 text-xs font-sans text-[#3c2b2f] dark:text-[#e5d9dc]">
              {homeworkText}
            </pre>
          </div>
        </div>
      </section>

      {/* Mark Studied Expressions Checklist */}
      <section className="rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-editorial text-xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
              Registro de expresiones trabajadas en clase
            </h3>
            <p className="text-xs text-[#6c555b] dark:text-[#b9a7ac]">
              Marcadas como estudiadas: {progress.studiedExpressions.length} / {DICTIONARY_ENTRIES.length}
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7c656b]" />
            <input
              type="text"
              value={exprQuery}
              onChange={(e) => setExprQuery(e.target.value)}
              placeholder="Filtrar expresiones..."
              className="w-full rounded-lg border border-parchment-300 dark:border-velvet-800 bg-parchment-50 dark:bg-velvet-950 pl-9 pr-3 py-2 text-sm text-[#23181b] dark:text-[#f3ece4]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filteredExpressions.map((entry) => {
            const studied = progress.studiedExpressions.includes(entry.id);
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => onToggleStudiedExpression(entry.id)}
                className={`flex items-start justify-between gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                  studied
                    ? 'border-burgundy-600 dark:border-gold-400 bg-burgundy-50/60 dark:bg-burgundy-950/35'
                    : 'border-parchment-200 dark:border-velvet-800 bg-parchment-50/50 dark:bg-velvet-950/60 hover:border-burgundy-400'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#23181b] dark:text-[#f3ece4] truncate">
                    {entry.spanish}
                  </div>
                  <div className="text-xs hy text-[#6c555b] dark:text-[#b9a7ac] truncate">
                    {entry.armenian}
                  </div>
                </div>
                {studied ? (
                  <CheckSquare className="w-4 h-4 shrink-0 text-burgundy-700 dark:text-gold-400 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 shrink-0 text-[#9c878d] mt-0.5" />
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
