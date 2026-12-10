import React, { useMemo, useState } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Trash2,
  Volume2,
} from 'lucide-react';
import { CHAPTERS } from './chaptersData';
import { DICTIONARY_ENTRIES } from './dictionaryData';
import { EXERCISES } from './exercisesData';
import { GRAMMAR_TOPICS } from './grammarData';
import { QUIZ_QUESTIONS } from './quizData';
import { ROLEPLAY_SCENARIOS, SPEAKING_QUESTIONS } from './speakingRoleplayData';
import { EPISODE_DURATION_SEC, formatTime, speakSpanish } from './storage';
import { TransText } from './TransText';
import { SectionId, StudentProgress } from './types';

interface ProgressViewProps {
  progress: StudentProgress;
  globalShowTranslation: boolean;
  onResetProgress: () => void;
  onJumpToVideo: (timeSec: number) => void;
  onNavigate: (section: SectionId) => void;
  onRemoveSavedWord: (wordKey: string) => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  progress,
  globalShowTranslation,
  onResetProgress,
  onJumpToVideo,
  onNavigate,
  onRemoveSavedWord,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const metrics = useMemo(() => {
    const watchedPct = Math.min(
      100,
      Math.round((progress.watchedSeconds / EPISODE_DURATION_SEC) * 100)
    );
    const quizVals = Object.values(progress.quizAnswers);
    const quizCorrect = quizVals.filter((x) => x.correct).length;
    const exVals = Object.values(progress.exerciseResults);
    const exCorrect = exVals.filter(Boolean).length;
    const voseoVals = Object.values(progress.voseoResults);
    const voseoCorrect = voseoVals.filter(Boolean).length;

    const totalAnswered = quizVals.length + exVals.length + voseoVals.length;
    const totalCorrect = quizCorrect + exCorrect + voseoCorrect;
    const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    const speakingCount = Object.values(progress.speakingNotes).filter((v) => v.trim().length > 0).length;

    const uniqueLearnedWords = new Set([...progress.savedWords, ...progress.studiedExpressions]);

    return {
      watchedMinutes: Math.floor(progress.watchedSeconds / 60),
      watchedPct,
      quizAnswered: quizVals.length,
      quizCorrect,
      exAnswered: exVals.length,
      exCorrect,
      voseoAnswered: voseoVals.length,
      voseoCorrect,
      totalAnswered,
      totalCorrect,
      accuracy,
      speakingCount,
      learnedWordsCount: uniqueLearnedWords.size,
    };
  }, [progress]);

  const savedEntries = useMemo(() => {
    return progress.savedWords.map((key) => {
      const dict = DICTIONARY_ENTRIES.find((d) => d.id === key || d.spanish.toLowerCase() === key.toLowerCase());
      if (dict) {
        return {
          key,
          spanish: dict.spanish,
          armenian: dict.armenian,
          timeSec: dict.timeSec,
          timeLabel: dict.timeLabel,
        };
      }
      return {
        key,
        spanish: key,
        armenian: 'Պահպանված բառ ենթագրերից',
        timeSec: progress.lastTimestamp,
        timeLabel: formatTime(progress.lastTimestamp),
      };
    });
  }, [progress.savedWords, progress.lastTimestamp]);

  const progressBars: {
    labelEs: string;
    labelHy: string;
    current: number;
    total: number;
    section: SectionId;
  }[] = [
    {
      labelEs: 'Capítulos del episodio',
      labelHy: 'Սերիայի գլուխներ',
      current: progress.completedChapters.length,
      total: CHAPTERS.length,
      section: 'capitulos',
    },
    {
      labelEs: 'Temas de gramática',
      labelHy: 'Քերականական թեմաներ',
      current: progress.completedGrammar.length,
      total: GRAMMAR_TOPICS.length,
      section: 'gramatica',
    },
    {
      labelEs: 'Test de comprensión',
      labelHy: 'Ըմբռնման թեստ',
      current: metrics.quizCorrect,
      total: QUIZ_QUESTIONS.length,
      section: 'comprension',
    },
    {
      labelEs: 'Ejercicios interactivos',
      labelHy: 'Ինտերակտիվ վարժություններ',
      current: metrics.exCorrect,
      total: EXERCISES.length,
      section: 'ejercicios',
    },
    {
      labelEs: 'Práctica de voseo argentino',
      labelHy: 'Արգենտինական voseo',
      current: metrics.voseoCorrect,
      total: 20,
      section: 'voseo',
    },
    {
      labelEs: 'Escenas de rol completadas',
      labelHy: 'Դերախաղի տեսարաններ',
      current: progress.roleplayCompleted.length,
      total: ROLEPLAY_SCENARIOS.length,
      section: 'rol',
    },
    {
      labelEs: 'Respuestas de conversación',
      labelHy: 'Բանավոր խոսքի նշումներ',
      current: metrics.speakingCount,
      total: SPEAKING_QUESTIONS.length,
      section: 'conversacion',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-parchment-300 dark:border-velvet-800 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-700 dark:text-gold-400">
            PROGRESO DEL ESTUDIANTE · ՈՒՍԱՆՈՂԻ ԱՌԱՋԸՆԹԱՑԸ
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
            Tu recorrido por el Capítulo 25
          </h2>
          <div className="mt-2 text-sm text-[#614a50] dark:text-[#c7b8bc]">
            <TransText
              es="Todo tu avance se guarda automáticamente en este navegador para que puedas retomar exactamente donde dejaste."
              hy="Քո ամբողջ առաջընթացը ավտոմատ պահպանվում է այս դիտարկիչում, որպեսզի կարողանաս շարունակել հենց այնտեղից, որտեղ կանգ ես առել։"
              forceShow={globalShowTranslation}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => onJumpToVideo(progress.lastTimestamp || 0)}
          className="inline-flex items-center gap-2 rounded-lg bg-burgundy-700 hover:bg-burgundy-800 text-white px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Play className="w-4 h-4" />
          Retomar video ({formatTime(progress.lastTimestamp || 0)})
        </button>
      </div>

      {/* Top 4 KPI summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-5">
          <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#6e565c] dark:text-[#bfa9af]">
            <span>Tiempo visto</span>
            <Clock className="w-4 h-4 text-burgundy-700 dark:text-gold-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#23181b] dark:text-[#f7f2eb]">
            {metrics.watchedMinutes} min
          </div>
          <p className="mt-1 text-xs text-[#6c555b] dark:text-[#b9a7ac]">
            {metrics.watchedPct}% de 41:47 · <span className="hy">Դիտված ժամանակ</span>
          </p>
        </div>

        <div className="rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-5">
          <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#6e565c] dark:text-[#bfa9af]">
            <span>Palabras aprendidas</span>
            <Bookmark className="w-4 h-4 text-burgundy-700 dark:text-gold-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#23181b] dark:text-[#f7f2eb]">
            {metrics.learnedWordsCount}
          </div>
          <p className="mt-1 text-xs text-[#6c555b] dark:text-[#b9a7ac]">
            {progress.savedWords.length} guardadas · {progress.studiedExpressions.length} estudiadas
          </p>
        </div>

        <div className="rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-5">
          <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#6e565c] dark:text-[#bfa9af]">
            <span>Respuestas correctas</span>
            <CheckCircle2 className="w-4 h-4 text-burgundy-700 dark:text-gold-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-burgundy-700 dark:text-gold-400">
            {metrics.totalCorrect}
          </div>
          <p className="mt-1 text-xs text-[#6c555b] dark:text-[#b9a7ac]">
            Precisión {metrics.accuracy}% ({metrics.totalAnswered} intentos)
          </p>
        </div>

        <div className="rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-5">
          <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#6e565c] dark:text-[#bfa9af]">
            <span>Temas dominados</span>
            <Award className="w-4 h-4 text-burgundy-700 dark:text-gold-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#23181b] dark:text-[#f7f2eb]">
            {progress.completedGrammar.length + progress.completedChapters.length}
          </div>
          <p className="mt-1 text-xs text-[#6c555b] dark:text-[#b9a7ac]">
            {progress.completedGrammar.length}/20 gramática · {progress.completedChapters.length}/16 capítulos
          </p>
        </div>
      </div>

      {/* Detailed progress bars */}
      <section className="rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-5 h-5 text-burgundy-700 dark:text-gold-400" />
          <h3 className="font-editorial text-xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
            Avance por módulo
          </h3>
        </div>

        <div className="space-y-4">
          {progressBars.map((bar) => {
            const pct = bar.total > 0 ? Math.min(100, Math.round((bar.current / bar.total) * 100)) : 0;
            return (
              <div key={bar.labelEs} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <button
                    type="button"
                    onClick={() => onNavigate(bar.section)}
                    className="font-medium text-[#23181b] dark:text-[#f3ece4] hover:text-burgundy-700 dark:hover:text-gold-400 transition-colors cursor-pointer text-left"
                  >
                    {bar.labelEs}{' '}
                    <span className="text-xs hy text-[#7c656b] dark:text-[#b7a5aa]">
                      · {bar.labelHy}
                    </span>
                  </button>
                  <span className="font-mono text-xs tabular-nums text-[#614a50] dark:text-[#c7b8bc] shrink-0">
                    {bar.current} / {bar.total} ({pct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-parchment-200 dark:bg-velvet-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-burgundy-700 to-gold-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Personal Saved Dictionary */}
      <section className="rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-editorial text-xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
              Tu diccionario personal ({savedEntries.length})
            </h3>
            <p className="text-xs hy text-[#6c555b] dark:text-[#b9a7ac]">
              Քո պահպանած բառերն ու արտահայտությունները սերիայից
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('diccionario')}
            className="text-xs font-medium text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer"
          >
            Ir al diccionario completo
          </button>
        </div>

        {savedEntries.length === 0 ? (
          <div className="rounded-lg border border-dashed border-parchment-300 dark:border-velvet-800 p-6 text-center space-y-2">
            <p className="text-sm text-[#614a50] dark:text-[#c7b8bc]">
              Todavía no guardaste palabras en tu diccionario personal.
            </p>
            <p className="text-xs hy text-[#7c656b] dark:text-[#b7a5aa]">
              Կարող ես պահպանել ցանկացած արտահայտություն ենթագրերից կամ ինտերակտիվ բառարանից։
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {savedEntries.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-3 rounded-lg border border-parchment-200 dark:border-velvet-800 bg-parchment-50 dark:bg-velvet-950 p-3.5"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-sm text-[#23181b] dark:text-[#f3ece4] truncate">
                    {item.spanish}
                  </div>
                  <div className="text-xs hy text-[#6c555b] dark:text-[#b9a7ac] truncate">
                    {item.armenian}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => speakSpanish(item.spanish)}
                    aria-label={`Escuchar ${item.spanish}`}
                    className="p-1.5 rounded-md text-[#614a50] dark:text-[#c7b8bc] hover:bg-parchment-200 dark:hover:bg-velvet-800 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToVideo(item.timeSec)}
                    className="px-2 py-1 rounded-md font-mono text-xs text-burgundy-700 dark:text-gold-400 hover:bg-burgundy-50 dark:hover:bg-burgundy-950/50 cursor-pointer"
                  >
                    {item.timeLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveSavedWord(item.key)}
                    aria-label="Quitar de guardados"
                    className="p-1.5 rounded-md text-[#8b6f76] hover:text-burgundy-700 dark:hover:text-gold-400 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Safe two-step reset */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-xl border border-parchment-300 dark:border-velvet-800 bg-parchment-100/60 dark:bg-velvet-900/60 p-4">
        <div className="text-xs text-[#614a50] dark:text-[#c7b8bc]">
          ¿Quieres reiniciar todo el progreso guardado en este dispositivo? ·{' '}
          <span className="hy">Զրոյացնել պահպանված առաջընթացը</span>
        </div>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-950 px-3.5 py-2 text-xs font-medium text-[#614a50] dark:text-[#c7b8bc] hover:border-burgundy-600 hover:text-burgundy-700 dark:hover:text-gold-400 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar progreso
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="rounded-lg bg-burgundy-700 hover:bg-burgundy-800 text-white px-3.5 py-2 text-xs font-medium cursor-pointer"
            >
              Sí, borrar todo
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-lg border border-parchment-300 dark:border-velvet-800 px-3 py-2 text-xs font-medium text-[#523d42] dark:text-[#d1c1c5] cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
