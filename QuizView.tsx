import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, Play, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS } from './quizData';
import { CHAPTERS } from './chaptersData';
import { TransText } from './TransText';

interface QuizViewProps {
  quizAnswers: Record<number, { selected: number; correct: boolean }>;
  globalShowTranslation: boolean;
  revealCorrectAnswers: boolean;
  onAnswerQuiz: (questionId: number, selected: number, correct: boolean) => void;
  onResetQuiz: () => void;
  onJumpToVideo: (timeSec: number) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export const QuizView: React.FC<QuizViewProps> = ({
  quizAnswers,
  globalShowTranslation,
  revealCorrectAnswers,
  onAnswerQuiz,
  onResetQuiz,
  onJumpToVideo,
}) => {
  const [chapterFilter, setChapterFilter] = useState<number>(0);
  const [mode, setMode] = useState<'all' | 'unanswered' | 'incorrect'>('all');

  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = Object.values(quizAnswers).filter((a) => a.correct).length;

  const filteredQuestions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      if (chapterFilter > 0 && q.chapterId !== chapterFilter) return false;
      const ans = quizAnswers[q.id];
      if (mode === 'unanswered' && ans) return false;
      if (mode === 'incorrect' && (!ans || ans.correct)) return false;
      return true;
    });
  }, [chapterFilter, mode, quizAnswers]);

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-parchment-300 dark:border-velvet-800 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400 font-mono tabular-nums">
            {QUIZ_QUESTIONS.length} preguntas · {answeredCount} respondidas · {correctCount} correctas
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-velvet-950 dark:text-parchment-50 mt-1">
            Comprensión del episodio — <span className="hy">Սերիայի ըմբռնման ստուգում</span>
          </h2>
          <div className="mt-1 text-sm text-velvet-800/80 dark:text-parchment-200/80">
            <TransText
              es="Hacé clic sobre cualquier pregunta en español para ver su traducción al armenio. Después de responder, podés ver la escena exacta del video."
              hy="Սեղմիր ցանկացած իսպաներեն հարցի վրա՝ հայերեն թարգմանությունը բացելու համար։ Պատասխանելուց հետո կարող ես դիտել տեսանյութի համապատասխան հատվածը։"
              forceShow={globalShowTranslation}
              showIcon
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={chapterFilter}
            onChange={(e) => setChapterFilter(Number(e.target.value))}
            aria-label="Filtrar preguntas por capítulo"
            className="px-3 py-2 text-xs rounded-lg bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 text-velvet-950 dark:text-parchment-50"
          >
            <option value={0}>Todos los capítulos (50)</option>
            {CHAPTERS.map((ch) => (
              <option key={ch.id} value={ch.id}>
                Cap. {ch.id}: {ch.title}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-parchment-200/70 dark:bg-velvet-800">
            {(
              [
                { id: 'all', label: 'Todas' },
                { id: 'unanswered', label: 'Pendientes' },
                { id: 'incorrect', label: 'Por repasar' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === tab.id
                    ? 'bg-burgundy-700 text-white dark:bg-gold-400 dark:text-velvet-950'
                    : 'text-velvet-800 dark:text-parchment-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={onResetQuiz}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-parchment-300 dark:border-velvet-800 text-xs font-medium text-velvet-800 dark:text-parchment-200 hover:bg-parchment-100 dark:hover:bg-velvet-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
          )}
        </div>
      </div>

      {/* Questions List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredQuestions.map((q) => {
          const answer = quizAnswers[q.id];
          const isAnswered = answer !== undefined;

          return (
            <article
              key={q.id}
              className="rounded-xl p-5 bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-velvet-800/60 dark:text-parchment-200/60 font-mono tabular-nums">
                  <span>
                    Pregunta {String(q.id).padStart(2, '0')} · Cap. {q.chapterId} · {q.timeLabel}
                  </span>
                  {isAnswered && (
                    <span
                      className={`font-sans font-semibold ${
                        answer.correct
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {answer.correct ? 'Correcta' : 'Incorrecta'}
                    </span>
                  )}
                </div>

                <div className="text-base font-semibold text-velvet-950 dark:text-parchment-50 leading-snug">
                  <TransText
                    es={q.questionEs}
                    hy={q.questionHy}
                    block
                    forceShow={globalShowTranslation}
                    showIcon
                  />
                </div>

                <div className="space-y-2 pt-1">
                  {q.options.map((opt, idx) => {
                    const isCorrectOpt = idx === q.correctIndex;
                    const isSelected = answer?.selected === idx;
                    const showGreen = (isAnswered && isCorrectOpt) || (revealCorrectAnswers && isCorrectOpt);
                    const showRed = isSelected && !isCorrectOpt;

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => onAnswerQuiz(q.id, idx, isCorrectOpt)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm border transition-colors flex items-start gap-2.5 cursor-pointer ${
                          showGreen
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 text-emerald-900 dark:text-emerald-200 font-medium'
                            : showRed
                            ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-600 text-rose-900 dark:text-rose-200'
                            : 'bg-parchment-50/60 dark:bg-velvet-950/60 border-parchment-300 dark:border-velvet-800 text-velvet-900 dark:text-parchment-100 hover:border-burgundy-700 dark:hover:border-gold-400'
                        }`}
                      >
                        <span className="font-mono text-xs font-semibold pt-0.5 shrink-0 opacity-75">
                          {LETTERS[idx]}.
                        </span>
                        <span className="flex-1">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {(isAnswered || revealCorrectAnswers) && (
                <div className="pt-3 border-t border-parchment-200 dark:border-velvet-800 space-y-2.5">
                  <div className="flex items-start gap-2 text-xs">
                    {isAnswered &&
                      (answer.correct ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      ))}
                    <p className="hy text-velvet-800 dark:text-parchment-200 leading-relaxed">
                      {q.explanationHy}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToVideo(q.timeSec)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Ver fragmento del video ({q.timeLabel})
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {filteredQuestions.length === 0 && (
        <div className="p-8 rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 text-center text-sm text-velvet-800/70 dark:text-parchment-200/70">
          No hay preguntas en este filtro. Probá seleccionando «Todas».
        </div>
      )}
    </div>
  );
};
