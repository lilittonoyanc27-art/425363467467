import React, { useState } from 'react';
import { Play, CheckCircle2, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { CHAPTERS } from './chaptersData';
import { TransText } from './TransText';

interface ChaptersViewProps {
  completedChapters: number[];
  globalShowTranslation: boolean;
  revealCorrectAnswers: boolean;
  onToggleChapterComplete: (id: number) => void;
  onJumpToVideo: (timeSec: number) => void;
}

export const ChaptersView: React.FC<ChaptersViewProps> = ({
  completedChapters,
  globalShowTranslation,
  revealCorrectAnswers,
  onToggleChapterComplete,
  onJumpToVideo,
}) => {
  const [expandedId, setExpandedId] = useState<number>(1);
  const [miniAnswers, setMiniAnswers] = useState<Record<number, number>>({});

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-parchment-300 dark:border-velvet-800">
        <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
          16 capítulos temáticos · 00:01–41:47 · {completedChapters.length}/16 completados
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold text-velvet-950 dark:text-parchment-50 mt-1">
          Capítulos de estudio — <span className="hy">Ուսումնական գլուխներ</span>
        </h2>
        <div className="mt-1 text-sm text-velvet-800/80 dark:text-parchment-200/80">
          <TransText
            es="Cada capítulo abre directamente el momento exacto del episodio e incluye resumen bilingüe, vocabulario clave, preguntas y un ejercicio."
            hy="Յուրաքանչյուր գլուխ անմիջապես բացում է սերիայի համապատասխան հատվածը և ներառում է երկլեզու ամփոփում, հիմնական բառեր, հարցեր և վարժություն։"
            forceShow={globalShowTranslation}
            showIcon
          />
        </div>
      </div>

      <div className="space-y-3">
        {CHAPTERS.map((ch) => {
          const isOpen = expandedId === ch.id;
          const isDone = completedChapters.includes(ch.id);
          const chosen = miniAnswers[ch.id];

          return (
            <article
              key={ch.id}
              className="rounded-xl bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 overflow-hidden"
            >
              <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? 0 : ch.id)}
                  className="flex-1 min-w-0 text-left flex items-start gap-3.5 cursor-pointer"
                >
                  <span className="font-mono tabular-nums text-xs font-semibold text-burgundy-700 dark:text-gold-400 pt-1 shrink-0">
                    {String(ch.id).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-mono tabular-nums text-velvet-800/60 dark:text-parchment-200/60">
                      {ch.timeRange} · {ch.characters.join(', ')}
                    </div>
                    <h3 className="text-lg font-editorial font-semibold text-velvet-950 dark:text-parchment-50 mt-0.5">
                      {ch.title}
                    </h3>
                    <p className="hy text-xs text-burgundy-800 dark:text-gold-300 mt-0.5">
                      {ch.titleHy}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onJumpToVideo(ch.startTime)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-burgundy-700 hover:bg-burgundy-600 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Ver escena
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleChapterComplete(ch.id)}
                    title={isDone ? 'Capítulo completado' : 'Marcar completado'}
                    className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                      isDone
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 text-emerald-700 dark:text-emerald-400'
                        : 'border-parchment-300 dark:border-velvet-800 text-velvet-800/60 dark:text-parchment-200/60 hover:text-velvet-950 dark:hover:text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? 0 : ch.id)}
                    aria-label={isOpen ? 'Contraer capítulo' : 'Expandir capítulo'}
                    className="p-2 rounded-lg text-velvet-800/70 dark:text-parchment-200/70 hover:bg-parchment-100 dark:hover:bg-velvet-800 cursor-pointer"
                  >
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="px-5 pb-5 pt-4 border-t border-parchment-200 dark:border-velvet-800 space-y-5">
                  {/* Bilingual Summary */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-velvet-800/65 dark:text-parchment-200/65">
                      Resumen del fragmento (clic para ver traducción)
                    </p>
                    <TransText
                      es={ch.summaryEs}
                      hy={ch.summaryHy}
                      block
                      className="text-sm sm:text-base text-velvet-900 dark:text-parchment-100 leading-relaxed"
                      forceShow={globalShowTranslation}
                      showIcon
                    />
                  </div>

                  {/* Key Vocabulary */}
                  <div>
                    <p className="text-xs font-semibold text-velvet-800/65 dark:text-parchment-200/65 mb-2">
                      Vocabulario clave del capítulo
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {ch.keyWords.map((kw) => (
                        <div
                          key={kw.es}
                          className="px-3 py-2 rounded-lg bg-parchment-100/75 dark:bg-velvet-950 text-sm flex items-center justify-between gap-2"
                        >
                          <span className="font-semibold text-velvet-950 dark:text-parchment-50">
                            {kw.es}
                          </span>
                          <span className="hy text-xs text-burgundy-800 dark:text-gold-300 text-right">
                            {kw.hy}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Discussion Questions */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-velvet-800/65 dark:text-parchment-200/65">
                      Preguntas de reflexión (clic para traducción al armenio)
                    </p>
                    <ul className="space-y-2 pl-4 list-disc text-sm text-velvet-900 dark:text-parchment-100">
                      {ch.questions.map((q, idx) => (
                        <li key={idx}>
                          <TransText es={q.es} hy={q.hy} forceShow={globalShowTranslation} showIcon />
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mini-Exercise */}
                  <div className="p-4 rounded-xl bg-gold-50/60 dark:bg-velvet-950 border border-gold-200 dark:border-velvet-800 space-y-3">
                    <p className="text-xs font-semibold text-burgundy-800 dark:text-gold-400">
                      Comprobación rápida
                    </p>
                    <div className="text-sm font-medium text-velvet-950 dark:text-parchment-50">
                      <TransText
                        es={ch.miniExercise.promptEs}
                        hy={ch.miniExercise.promptHy}
                        forceShow={globalShowTranslation}
                        showIcon
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {ch.miniExercise.options.map((opt, idx) => {
                        const isCorrect = idx === ch.miniExercise.correctIndex;
                        const isSelected = chosen === idx;
                        const highlightCorrect =
                          (chosen !== undefined && isCorrect) || (revealCorrectAnswers && isCorrect);
                        const highlightWrong = isSelected && !isCorrect;

                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setMiniAnswers((prev) => ({ ...prev, [ch.id]: idx }))}
                            className={`text-left px-3.5 py-2.5 rounded-lg text-sm border transition-colors cursor-pointer ${
                              highlightCorrect
                                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 text-emerald-900 dark:text-emerald-200 font-medium'
                                : highlightWrong
                                ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-600 text-rose-900 dark:text-rose-200'
                                : 'bg-white dark:bg-velvet-900 border-parchment-300 dark:border-velvet-800 text-velvet-900 dark:text-parchment-100 hover:border-burgundy-700 dark:hover:border-gold-400'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {(chosen !== undefined || revealCorrectAnswers) && (
                      <div className="flex items-start gap-2 text-xs pt-1">
                        {chosen !== undefined &&
                          (chosen === ch.miniExercise.correctIndex ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                          ))}
                        <p className="hy text-velvet-800 dark:text-parchment-200 leading-relaxed">
                          {ch.miniExercise.explanationHy}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
