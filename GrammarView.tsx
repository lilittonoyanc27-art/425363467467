import React, { useState } from 'react';
import { Play, CheckCircle2, XCircle, Volume2, BookOpen } from 'lucide-react';
import { GRAMMAR_TOPICS } from './grammarData';
import { speakSpanish } from './storage';
import { TransText } from './TransText';

interface GrammarViewProps {
  completedGrammar: string[];
  globalShowTranslation: boolean;
  revealCorrectAnswers: boolean;
  selectedTopicId?: string | null;
  onToggleCompletedGrammar: (id: string) => void;
  onJumpToVideo: (timeSec: number) => void;
}

export const GrammarView: React.FC<GrammarViewProps> = ({
  completedGrammar,
  globalShowTranslation,
  revealCorrectAnswers,
  selectedTopicId,
  onToggleCompletedGrammar,
  onJumpToVideo,
}) => {
  const [activeId, setActiveId] = useState<string>(
    selectedTopicId && GRAMMAR_TOPICS.some((t) => t.id === selectedTopicId)
      ? selectedTopicId
      : GRAMMAR_TOPICS[0].id
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});

  React.useEffect(() => {
    if (selectedTopicId && GRAMMAR_TOPICS.some((t) => t.id === selectedTopicId)) {
      setActiveId(selectedTopicId);
    }
  }, [selectedTopicId]);

  const topic = GRAMMAR_TOPICS.find((t) => t.id === activeId) || GRAMMAR_TOPICS[0];
  const isCompleted = completedGrammar.includes(topic.id);

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-parchment-300 dark:border-velvet-800">
        <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
          {GRAMMAR_TOPICS.length} temas gramaticales (A2–C1) · {completedGrammar.length} completados
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold text-velvet-950 dark:text-parchment-50 mt-1">
          Gramática del episodio — <span className="hy">Քերականություն սերիալից</span>
        </h2>
        <div className="mt-1 text-sm text-velvet-800/80 dark:text-parchment-200/80">
          <TransText
            es="Elegí un tema de la lista para estudiar las reglas en armenio, ver el ejemplo auténtico del capítulo y resolver los ejercicios."
            hy="Ընտրիր թեմա ցանկից՝ կանոնները հայերենով սովորելու, սերիայի իրական օրինակը տեսնելու և առաջադրանքները լուծելու համար։"
            forceShow={globalShowTranslation}
            showIcon
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Topic Index */}
        <aside className="lg:col-span-4 rounded-xl bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 overflow-hidden">
          <div className="p-3.5 border-b border-parchment-200 dark:border-velvet-800 text-xs font-semibold text-velvet-800/70 dark:text-parchment-200/70">
            Temario completo ({GRAMMAR_TOPICS.length})
          </div>
          <div className="divide-y divide-parchment-200/70 dark:divide-velvet-800/70 max-h-[680px] overflow-y-auto thin-scroll">
            {GRAMMAR_TOPICS.map((t, idx) => {
              const active = t.id === topic.id;
              const done = completedGrammar.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveId(t.id)}
                  className={`w-full text-left px-4 py-3 flex items-start justify-between gap-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-burgundy-50 dark:bg-velvet-800'
                      : 'hover:bg-parchment-100/70 dark:hover:bg-velvet-800/40'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs text-velvet-800/60 dark:text-parchment-200/60 font-mono tabular-nums">
                      {String(idx + 1).padStart(2, '0')} · {t.level}
                    </div>
                    <div
                      className={`text-sm font-medium mt-0.5 ${
                        active
                          ? 'text-burgundy-800 dark:text-gold-300 font-semibold'
                          : 'text-velvet-950 dark:text-parchment-50'
                      }`}
                    >
                      {t.title}
                    </div>
                    <div className="hy text-xs text-velvet-800/70 dark:text-parchment-200/70 mt-0.5 truncate">
                      {t.titleHy}
                    </div>
                  </div>
                  {done && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Active Grammar Lesson */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-xl p-6 bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-burgundy-700 dark:text-gold-400">
                  Nivel {topic.level} · Lección interactiva
                </p>
                <h3 className="text-2xl font-editorial font-semibold text-velvet-950 dark:text-parchment-50 mt-1">
                  {topic.title}
                </h3>
                <p className="hy text-base font-medium text-burgundy-800 dark:text-gold-300 mt-0.5">
                  {topic.titleHy}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleCompletedGrammar(topic.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'bg-emerald-700 text-white hover:bg-emerald-600'
                    : 'bg-parchment-200 dark:bg-velvet-800 text-velvet-900 dark:text-parchment-100 hover:bg-parchment-300 dark:hover:bg-velvet-950'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCompleted ? 'Tema completado' : 'Marcar como aprendido'}
              </button>
            </div>

            {/* Armenian Explanation & Rules */}
            <div className="space-y-2.5">
              <p className="hy text-sm sm:text-base text-velvet-900 dark:text-parchment-100 leading-relaxed">
                {topic.summaryHy}
              </p>
              <ul className="space-y-1.5 pl-5 list-disc text-sm hy text-velvet-800/90 dark:text-parchment-200/90">
                {topic.rulesHy.map((r, i) => (
                  <li key={i} className="leading-relaxed">
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            {/* Authentic Episode Example */}
            <div className="rounded-xl p-5 bg-gold-50/70 dark:bg-velvet-950 border border-gold-300/80 dark:border-gold-700/40 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs text-velvet-800/70 dark:text-parchment-200/70">
                <span className="font-semibold text-burgundy-800 dark:text-gold-400">
                  Ejemplo real del Capítulo 25 · {topic.episodeExample.timeLabel}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => speakSpanish(topic.episodeExample.es, 0.9)}
                    className="inline-flex items-center gap-1 font-medium text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Escuchar
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToVideo(topic.episodeExample.timeSec)}
                    className="inline-flex items-center gap-1 font-semibold text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Ver escena
                  </button>
                </div>
              </div>
              <p className="text-lg font-editorial font-medium text-velvet-950 dark:text-parchment-50">
                «{topic.episodeExample.es}»
              </p>
              <p className="hy text-sm text-burgundy-800 dark:text-gold-300 leading-relaxed">
                {topic.episodeExample.hy}
              </p>
              {topic.episodeExample.noteHy && (
                <p className="hy text-xs text-velvet-800/80 dark:text-parchment-200/80 pt-2 border-t border-gold-200 dark:border-velvet-800">
                  {topic.episodeExample.noteHy}
                </p>
              )}
            </div>

            {/* Conjugation / Structure Table */}
            <div className="overflow-x-auto rounded-lg border border-parchment-200 dark:border-velvet-800">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-parchment-100 dark:bg-velvet-950 border-b border-parchment-200 dark:border-velvet-800">
                    {topic.tableHeaders.map((h) => (
                      <th key={h} className="py-2.5 px-3.5 font-semibold text-velvet-900 dark:text-parchment-100">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-parchment-200/70 dark:divide-velvet-800/70">
                  {topic.tableRows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-2.5 px-3.5 ${
                            cIdx === 0
                              ? 'font-medium text-velvet-950 dark:text-parchment-50'
                              : 'text-velvet-800 dark:text-parchment-200'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Additional Examples */}
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-velvet-950 dark:text-parchment-50 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-burgundy-700 dark:text-gold-400" />
                Más ejemplos
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {topic.moreExamples.map((ex, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-lg bg-parchment-100/70 dark:bg-velvet-950 space-y-1"
                  >
                    <p className="text-sm font-medium text-velvet-950 dark:text-parchment-50">
                      {ex.es}
                    </p>
                    <p className="hy text-xs text-burgundy-800 dark:text-gold-300 leading-relaxed">
                      {ex.hy}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Practice for this Grammar Topic */}
            <div className="pt-4 border-t border-parchment-200 dark:border-velvet-800 space-y-4">
              <h4 className="text-base font-semibold text-velvet-950 dark:text-parchment-50">
                Práctica inmediata
              </h4>
              {topic.practice.map((task, idx) => {
                const key = `${topic.id}-${idx}`;
                const chosen = answers[key];
                const isRight = chosen === task.correctIndex;

                return (
                  <div
                    key={key}
                    className="p-4 rounded-xl bg-parchment-50 dark:bg-velvet-950 border border-parchment-200 dark:border-velvet-800 space-y-3"
                  >
                    <div className="text-sm font-medium text-velvet-950 dark:text-parchment-50">
                      <TransText
                        es={`${idx + 1}. ${task.questionEs}`}
                        hy={task.questionHy}
                        forceShow={globalShowTranslation}
                        showIcon
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {task.options.map((opt, oIdx) => {
                        const isSelected = chosen === oIdx;
                        const showAsCorrect =
                          (chosen !== undefined && oIdx === task.correctIndex) ||
                          (revealCorrectAnswers && oIdx === task.correctIndex);
                        const showAsWrong = isSelected && oIdx !== task.correctIndex;

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [key]: oIdx }))}
                            className={`text-left px-3.5 py-2.5 rounded-lg text-sm border transition-colors cursor-pointer ${
                              showAsCorrect
                                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 text-emerald-900 dark:text-emerald-200 font-medium'
                                : showAsWrong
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
                      <div className="text-xs flex items-start gap-2 pt-1">
                        {chosen !== undefined && (
                          isRight ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                          )
                        )}
                        <p className="hy text-velvet-800 dark:text-parchment-200 leading-relaxed">
                          {task.explanationHy}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
