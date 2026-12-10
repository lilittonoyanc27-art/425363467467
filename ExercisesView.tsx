import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Volume2,
  RotateCcw,
  Play,
} from 'lucide-react';
import { EXERCISES, EXERCISE_TYPE_META } from './exercisesData';
import { ExerciseItem, ExerciseType } from './types';
import { normalizeSpanish, speakSpanish } from './storage';
import { TransText } from './TransText';

interface ExercisesViewProps {
  exerciseResults: Record<number, boolean>;
  globalShowTranslation: boolean;
  revealCorrectAnswers: boolean;
  onRecordExercise: (id: number, correct: boolean) => void;
  onJumpToVideo: (timeSec: number) => void;
}

export const ExercisesView: React.FC<ExercisesViewProps> = ({
  exerciseResults,
  globalShowTranslation,
  revealCorrectAnswers,
  onRecordExercise,
  onJumpToVideo,
}) => {
  const [selectedType, setSelectedType] = useState<'all' | ExerciseType>('all');
  const [mcChosen, setMcChosen] = useState<Record<number, number>>({});
  const [textInputs, setTextInputs] = useState<Record<number, string>>({});
  const [textStatus, setTextStatus] = useState<Record<number, boolean | null>>({});
  const [orderedPicks, setOrderedPicks] = useState<Record<number, number[]>>({});
  const [orderStatus, setOrderStatus] = useState<Record<number, boolean | null>>({});

  // Matching pairs state per exercise id
  const [matchSelectedLeft, setMatchSelectedLeft] = useState<Record<number, string | null>>({});
  const [matchedPairs, setMatchedPairs] = useState<Record<number, Record<string, string>>>({});
  const [matchWrongFlash, setMatchWrongFlash] = useState<Record<number, boolean>>({});

  const filtered = useMemo(() => {
    if (selectedType === 'all') return EXERCISES;
    return EXERCISES.filter((e) => e.type === selectedType);
  }, [selectedType]);

  const completedCount = Object.values(exerciseResults).filter(Boolean).length;

  const handleMcSelect = (ex: ExerciseItem, idx: number) => {
    const ok = idx === ex.correctIndex;
    setMcChosen((prev) => ({ ...prev, [ex.id]: idx }));
    onRecordExercise(ex.id, ok);
  };

  const handleTextCheck = (ex: ExerciseItem) => {
    const val = normalizeSpanish(textInputs[ex.id] || '');
    const ok = (ex.acceptedAnswers || []).some((a) => normalizeSpanish(a) === val);
    setTextStatus((prev) => ({ ...prev, [ex.id]: ok }));
    onRecordExercise(ex.id, ok);
  };

  const handleOrderToggleWord = (ex: ExerciseItem, wordIdx: number) => {
    const current = orderedPicks[ex.id] || [];
    const next = current.includes(wordIdx)
      ? current.filter((i) => i !== wordIdx)
      : [...current, wordIdx];
    setOrderedPicks((prev) => ({ ...prev, [ex.id]: next }));
    setOrderStatus((prev) => ({ ...prev, [ex.id]: null }));
  };

  const handleOrderCheck = (ex: ExerciseItem) => {
    const picks = orderedPicks[ex.id] || [];
    const words = ex.wordsToOrder || [];
    const built = picks.map((i) => words[i]).join(' ');
    const ok = normalizeSpanish(built) === normalizeSpanish(ex.orderedSentence || '');
    setOrderStatus((prev) => ({ ...prev, [ex.id]: ok }));
    onRecordExercise(ex.id, ok);
  };

  const handleMatchRightClick = (ex: ExerciseItem, rightVal: string) => {
    const leftVal = matchSelectedLeft[ex.id];
    if (!leftVal || !ex.pairs) return;
    const targetPair = ex.pairs.find((p) => p.left === leftVal);
    if (targetPair && targetPair.right === rightVal) {
      const updated = { ...(matchedPairs[ex.id] || {}), [leftVal]: rightVal };
      setMatchedPairs((prev) => ({ ...prev, [ex.id]: updated }));
      setMatchSelectedLeft((prev) => ({ ...prev, [ex.id]: null }));
      if (Object.keys(updated).length === ex.pairs.length) {
        onRecordExercise(ex.id, true);
      }
    } else {
      setMatchWrongFlash((prev) => ({ ...prev, [ex.id]: true }));
      window.setTimeout(() => {
        setMatchWrongFlash((prev) => ({ ...prev, [ex.id]: false }));
      }, 600);
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-parchment-300 dark:border-velvet-800">
        <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400 font-mono tabular-nums">
          {EXERCISES.length} ejercicios interactivos · 12 formatos · {completedCount} resueltos correctamente
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold text-velvet-950 dark:text-parchment-50 mt-1">
          Ejercicios interactivos — <span className="hy">Ինտերակտիվ վարժություններ</span>
        </h2>
        <div className="mt-1 text-sm text-velvet-800/80 dark:text-parchment-200/80">
          <TransText
            es="Practicá gramática, vocabulario, comprensión auditiva, orden de palabras y voseo con actividades basadas en el Capítulo 25."
            hy="Կիրառիր քերականությունը, բառապաշարը, լսողական ընկալումը, բառերի դասավորությունը և voseo-ն 25-րդ սերիայի վրա հիմնված առաջադրանքներով։"
            forceShow={globalShowTranslation}
            showIcon
          />
        </div>
      </div>

      {/* Type Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedType('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedType === 'all'
              ? 'bg-burgundy-700 text-white dark:bg-gold-400 dark:text-velvet-950'
              : 'bg-parchment-200/70 dark:bg-velvet-900 text-velvet-800 dark:text-parchment-200 hover:bg-parchment-300/60 dark:hover:bg-velvet-800'
          }`}
        >
          Todos ({EXERCISES.length})
        </button>
        {EXERCISE_TYPE_META.map((meta) => (
          <button
            key={meta.id}
            type="button"
            onClick={() => setSelectedType(meta.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedType === meta.id
                ? 'bg-burgundy-700 text-white dark:bg-gold-400 dark:text-velvet-950'
                : 'bg-parchment-200/70 dark:bg-velvet-900 text-velvet-800 dark:text-parchment-200 hover:bg-parchment-300/60 dark:hover:bg-velvet-800'
            }`}
          >
            {meta.labelEs}
          </button>
        ))}
      </div>

      {/* Exercises Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((ex) => {
          const typeMeta = EXERCISE_TYPE_META.find((m) => m.id === ex.type);
          const solved = exerciseResults[ex.id] === true;

          return (
            <article
              key={ex.id}
              className="rounded-xl p-5 bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                {/* Quiet metadata header */}
                <div className="flex items-center justify-between gap-2 text-xs text-velvet-800/60 dark:text-parchment-200/60">
                  <span className="font-mono tabular-nums">
                    #{String(ex.id).padStart(3, '0')} · {typeMeta?.labelEs}
                  </span>
                  {solved && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Resuelto
                    </span>
                  )}
                </div>

                {/* Prompt */}
                <div className="text-sm sm:text-base font-medium text-velvet-950 dark:text-parchment-50 leading-snug">
                  <TransText
                    es={ex.promptEs}
                    hy={ex.promptHy}
                    block
                    forceShow={globalShowTranslation}
                    showIcon
                  />
                </div>

                {/* MODE A: Multiple Choice (completa, tiempo_verbal, verdadero_falso, traduce_hy, dialogo, identifica_tiempo, voseo_tuteo, error) */}
                {ex.options && ex.correctIndex !== undefined && (
                  <div className="space-y-2 pt-1">
                    {ex.options.map((opt, idx) => {
                      const chosen = mcChosen[ex.id];
                      const isAnswered = chosen !== undefined;
                      const isCorrectOpt = idx === ex.correctIndex;
                      const showGreen = (isAnswered && isCorrectOpt) || (revealCorrectAnswers && isCorrectOpt);
                      const showRed = chosen === idx && !isCorrectOpt;

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleMcSelect(ex, idx)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm border transition-colors cursor-pointer ${
                            showGreen
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 text-emerald-900 dark:text-emerald-200 font-medium'
                              : showRed
                              ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-600 text-rose-900 dark:text-rose-200'
                              : 'bg-parchment-50/70 dark:bg-velvet-950/60 border-parchment-300 dark:border-velvet-800 text-velvet-900 dark:text-parchment-100 hover:border-burgundy-700 dark:hover:border-gold-400'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}

                    {(mcChosen[ex.id] !== undefined || revealCorrectAnswers) && (
                      <p className="hy text-xs text-velvet-800 dark:text-parchment-200 pt-1 leading-relaxed">
                        {ex.explanationHy}
                      </p>
                    )}
                  </div>
                )}

                {/* MODE B: Escucha y escribe + Traduce al español */}
                {(ex.type === 'escucha' || ex.type === 'traduce_es') && (
                  <div className="space-y-3 pt-1">
                    {ex.type === 'escucha' && ex.audioText && (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => speakSpanish(ex.audioText!, 0.92)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-burgundy-700 hover:bg-burgundy-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                          Escuchar frase
                        </button>
                        <button
                          type="button"
                          onClick={() => speakSpanish(ex.audioText!, 0.65)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-parchment-300 dark:border-velvet-800 text-xs font-medium text-velvet-900 dark:text-parchment-100 hover:bg-parchment-100 dark:hover:bg-velvet-800 cursor-pointer"
                        >
                          Más lento (0.65x)
                        </button>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={textInputs[ex.id] || ''}
                        onChange={(e) => {
                          setTextInputs((prev) => ({ ...prev, [ex.id]: e.target.value }));
                          setTextStatus((prev) => ({ ...prev, [ex.id]: null }));
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleTextCheck(ex);
                        }}
                        placeholder="Escribí tu respuesta en español..."
                        className="flex-1 px-3 py-2 text-sm rounded-lg bg-parchment-50 dark:bg-velvet-950 border border-parchment-300 dark:border-velvet-800 text-velvet-950 dark:text-parchment-50 focus:outline-none focus:border-burgundy-700 dark:focus:border-gold-400"
                      />
                      <button
                        type="button"
                        onClick={() => handleTextCheck(ex)}
                        className="px-3.5 py-2 rounded-lg bg-burgundy-700 hover:bg-burgundy-600 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Comprobar
                      </button>
                    </div>

                    {(textStatus[ex.id] !== undefined && textStatus[ex.id] !== null) || revealCorrectAnswers ? (
                      <div className="text-xs space-y-1">
                        {textStatus[ex.id] === true && (
                          <p className="flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            ¡Correcto!
                          </p>
                        )}
                        {textStatus[ex.id] === false && (
                          <p className="flex items-center gap-1.5 font-medium text-rose-700 dark:text-rose-400">
                            <XCircle className="w-3.5 h-3.5" />
                            Revisá la escritura.
                          </p>
                        )}
                        <p className="hy text-velvet-800 dark:text-parchment-200 leading-relaxed">
                          {ex.explanationHy}
                        </p>
                      </div>
                    ) : null}
                  </div>
                )}

                {/* MODE C: Ordena las palabras */}
                {ex.type === 'ordena' && ex.wordsToOrder && (
                  <div className="space-y-3 pt-1">
                    {/* Built sentence zone */}
                    <div className="min-h-[46px] p-2.5 rounded-lg bg-parchment-100/80 dark:bg-velvet-950 border border-dashed border-parchment-300 dark:border-velvet-800 flex flex-wrap gap-1.5">
                      {(orderedPicks[ex.id] || []).length === 0 ? (
                        <span className="text-xs text-velvet-800/50 dark:text-parchment-200/50 self-center">
                          Hacé clic en las palabras en orden...
                        </span>
                      ) : (
                        (orderedPicks[ex.id] || []).map((wordIdx) => (
                          <button
                            key={`picked-${wordIdx}`}
                            type="button"
                            onClick={() => handleOrderToggleWord(ex, wordIdx)}
                            className="px-2.5 py-1 rounded-md bg-burgundy-700 text-white text-xs font-medium cursor-pointer"
                          >
                            {ex.wordsToOrder![wordIdx]}
                          </button>
                        ))
                      )}
                    </div>

                    {/* Available word bank */}
                    <div className="flex flex-wrap gap-1.5">
                      {ex.wordsToOrder.map((w, idx) => {
                        const used = (orderedPicks[ex.id] || []).includes(idx);
                        return (
                          <button
                            key={`bank-${idx}`}
                            type="button"
                            disabled={used}
                            onClick={() => handleOrderToggleWord(ex, idx)}
                            className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                              used
                                ? 'opacity-30 border-parchment-200 dark:border-velvet-800 cursor-default'
                                : 'bg-white dark:bg-velvet-800 border-parchment-300 dark:border-velvet-700 text-velvet-950 dark:text-parchment-50 hover:border-burgundy-700 dark:hover:border-gold-400 cursor-pointer'
                            }`}
                          >
                            {w}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleOrderCheck(ex)}
                        className="px-3.5 py-1.5 rounded-lg bg-burgundy-700 hover:bg-burgundy-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        Verificar orden
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOrderedPicks((prev) => ({ ...prev, [ex.id]: [] }));
                          setOrderStatus((prev) => ({ ...prev, [ex.id]: null }));
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-parchment-300 dark:border-velvet-800 text-xs text-velvet-800 dark:text-parchment-200 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Limpiar
                      </button>
                    </div>

                    {(orderStatus[ex.id] !== undefined && orderStatus[ex.id] !== null) || revealCorrectAnswers ? (
                      <div className="text-xs space-y-1">
                        {orderStatus[ex.id] === true && (
                          <p className="flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            ¡Orden perfecto!
                          </p>
                        )}
                        {orderStatus[ex.id] === false && (
                          <p className="flex items-center gap-1.5 font-medium text-rose-700 dark:text-rose-400">
                            <XCircle className="w-3.5 h-3.5" />
                            Orden correcto: {ex.orderedSentence}
                          </p>
                        )}
                        {orderStatus[ex.id] == null && revealCorrectAnswers && (
                          <p className="text-gold-700 dark:text-gold-300 font-medium">
                            Solución: {ex.orderedSentence}
                          </p>
                        )}
                        <p className="hy text-velvet-800 dark:text-parchment-200">{ex.explanationHy}</p>
                      </div>
                    ) : null}
                  </div>
                )}

                {/* MODE D: Relaciona las expresiones */}
                {ex.type === 'relaciona' && ex.pairs && (
                  <div className="space-y-3 pt-1">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="space-y-1.5">
                        {ex.pairs.map((p) => {
                          const isMatched = Boolean((matchedPairs[ex.id] || {})[p.left]);
                          const isSel = matchSelectedLeft[ex.id] === p.left;
                          return (
                            <button
                              key={p.left}
                              type="button"
                              disabled={isMatched}
                              onClick={() =>
                                setMatchSelectedLeft((prev) => ({
                                  ...prev,
                                  [ex.id]: isSel ? null : p.left,
                                }))
                              }
                              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                                isMatched
                                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-600 text-emerald-800 dark:text-emerald-300'
                                  : isSel
                                  ? 'bg-burgundy-700 border-burgundy-700 text-white'
                                  : 'bg-parchment-50 dark:bg-velvet-950 border-parchment-300 dark:border-velvet-800 text-velvet-950 dark:text-parchment-50 hover:border-burgundy-700 cursor-pointer'
                              }`}
                            >
                              {p.left}
                            </button>
                          );
                        })}
                      </div>

                      <div className="space-y-1.5">
                        {[...ex.pairs]
                          .sort((a, b) => a.right.localeCompare(b.right))
                          .map((p) => {
                            const matchedRights = Object.values(matchedPairs[ex.id] || {});
                            const isMatched = matchedRights.includes(p.right);
                            return (
                              <button
                                key={p.right}
                                type="button"
                                disabled={isMatched}
                                onClick={() => handleMatchRightClick(ex, p.right)}
                                className={`w-full text-left px-3 py-2 rounded-lg text-xs hy border transition-colors ${
                                  isMatched
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-600 text-emerald-800 dark:text-emerald-300'
                                    : matchWrongFlash[ex.id]
                                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-velvet-950 dark:text-parchment-50'
                                    : 'bg-parchment-50 dark:bg-velvet-950 border-parchment-300 dark:border-velvet-800 text-velvet-950 dark:text-parchment-50 hover:border-gold-500 cursor-pointer'
                                }`}
                              >
                                {p.right}
                              </button>
                            );
                          })}
                      </div>
                    </div>

                    {Object.keys(matchedPairs[ex.id] || {}).length === ex.pairs.length && (
                      <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        ¡Todas las parejas relacionadas correctamente!
                      </p>
                    )}

                    {revealCorrectAnswers && Object.keys(matchedPairs[ex.id] || {}).length < ex.pairs.length && (
                      <div className="text-xs text-gold-700 dark:text-gold-300 space-y-0.5 pt-1">
                        {ex.pairs.map((p) => (
                          <div key={p.left}>
                            <strong>{p.left}</strong> → <span className="hy">{p.right}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {ex.timeSec !== undefined && (
                <div className="pt-2 border-t border-parchment-200 dark:border-velvet-800">
                  <button
                    type="button"
                    onClick={() => onJumpToVideo(ex.timeSec!)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Ver contexto en el episodio
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
