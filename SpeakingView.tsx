import React, { useMemo, useState } from 'react';
import { Volume2, Eye, EyeOff, MessageSquare } from 'lucide-react';
import { SPEAKING_QUESTIONS } from './speakingRoleplayData';
import { speakSpanish } from './storage';
import { TransText } from './TransText';

interface SpeakingViewProps {
  speakingNotes: Record<number, string>;
  globalShowTranslation: boolean;
  onSaveNote: (questionId: number, note: string) => void;
}

export const SpeakingView: React.FC<SpeakingViewProps> = ({
  speakingNotes,
  globalShowTranslation,
  onSaveNote,
}) => {
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'A2' | 'B1' | 'B2' | 'C1'>('ALL');
  const [openAnswers, setOpenAnswers] = useState<Record<number, boolean>>({});
  const [openNotes, setOpenNotes] = useState<Record<number, boolean>>({});

  const filtered = useMemo(() => {
    if (levelFilter === 'ALL') return SPEAKING_QUESTIONS;
    return SPEAKING_QUESTIONS.filter((q) => q.level === levelFilter);
  }, [levelFilter]);

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-parchment-300 dark:border-velvet-800 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
            30 preguntas abiertas · Práctica con profesor o autodidacta · A2–C1
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-velvet-950 dark:text-parchment-50 mt-1">
            Práctica de conversación — <span className="hy">Խոսակցական պրակտիկա</span>
          </h2>
          <div className="mt-1 text-sm text-velvet-800/80 dark:text-parchment-200/80">
            <TransText
              es="Hacé clic en cada pregunta para ver su traducción al armenio, prepará tu opinión en voz alta y comparala con la respuesta modelo."
              hy="Սեղմիր յուրաքանչյուր հարցի վրա՝ հայերեն թարգմանությունը տեսնելու, բարձրաձայն պատասխանելու և օրինակելի պատասխանի հետ համեմատելու համար։"
              forceShow={globalShowTranslation}
              showIcon
            />
          </div>
        </div>

        {/* Level Filter */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-parchment-200/80 dark:bg-velvet-800 self-start md:self-auto">
          {(['ALL', 'A2', 'B1', 'B2', 'C1'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-burgundy-700 text-white dark:bg-gold-400 dark:text-velvet-950'
                  : 'text-velvet-800 dark:text-parchment-200'
              }`}
            >
              {lvl === 'ALL' ? 'Todos' : lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((q) => {
          const answerOpen = !!openAnswers[q.id];
          const noteOpen = !!openNotes[q.id];
          const savedNote = speakingNotes[q.id] || '';

          return (
            <article
              key={q.id}
              className="rounded-xl p-5 bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-velvet-800/60 dark:text-parchment-200/60">
                  <span className="font-mono tabular-nums">
                    {String(q.id).padStart(2, '0')} · {q.level} · {q.topicEs}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakSpanish(q.questionEs, 0.9)}
                    className="inline-flex items-center gap-1 font-medium text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Escuchar
                  </button>
                </div>

                <div className="text-base sm:text-lg font-editorial font-semibold text-velvet-950 dark:text-parchment-50 leading-snug">
                  <TransText
                    es={q.questionEs}
                    hy={q.questionHy}
                    block
                    forceShow={globalShowTranslation}
                    showIcon
                  />
                </div>

                {/* Useful Vocabulary line (unboxed, clean separators) */}
                <p className="text-xs text-velvet-800/70 dark:text-parchment-200/70">
                  <span className="font-semibold">Vocabulario útil:</span>{' '}
                  {q.usefulVocab.join(' · ')}
                </p>

                {/* Model Answer Box */}
                {answerOpen && (
                  <div className="p-4 rounded-lg bg-gold-50/75 dark:bg-velvet-950 border border-gold-200 dark:border-velvet-800 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-burgundy-800 dark:text-gold-400">
                        Respuesta modelo
                      </span>
                      <button
                        type="button"
                        onClick={() => speakSpanish(q.sampleAnswerEs, 0.9)}
                        className="inline-flex items-center gap-1 text-xs text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Oír
                      </button>
                    </div>
                    <p className="text-sm text-velvet-950 dark:text-parchment-50 leading-relaxed">
                      {q.sampleAnswerEs}
                    </p>
                    <p className="hy text-xs sm:text-sm text-burgundy-800 dark:text-gold-300 leading-relaxed pt-1 border-t border-gold-200/80 dark:border-velvet-800">
                      {q.sampleAnswerHy}
                    </p>
                  </div>
                )}

                {/* Student Draft Notes */}
                {noteOpen && (
                  <div className="space-y-1.5">
                    <label
                      htmlFor={`note-${q.id}`}
                      className="text-xs font-medium text-velvet-800/70 dark:text-parchment-200/70 block"
                    >
                      Tus ideas para clase (guardado automáticamente):
                    </label>
                    <textarea
                      id={`note-${q.id}`}
                      rows={2}
                      value={savedNote}
                      onChange={(e) => onSaveNote(q.id, e.target.value)}
                      placeholder="Escribí tu respuesta en español..."
                      className="w-full p-2.5 text-sm rounded-lg bg-parchment-50 dark:bg-velvet-950 border border-parchment-300 dark:border-velvet-800 text-velvet-950 dark:text-parchment-50 focus:outline-none focus:border-burgundy-700 dark:focus:border-gold-400"
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-parchment-200 dark:border-velvet-800">
                <button
                  type="button"
                  onClick={() => setOpenAnswers((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer"
                >
                  {answerOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {answerOpen ? 'Ocultar respuesta modelo' : 'Ver respuesta modelo (ES + HY)'}
                </button>

                <button
                  type="button"
                  onClick={() => setOpenNotes((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-velvet-800/75 dark:text-parchment-200/75 hover:text-velvet-950 dark:hover:text-white cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  {savedNote ? 'Ver mis notas' : 'Anotar mi respuesta'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
