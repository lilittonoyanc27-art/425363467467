import React, { useMemo, useState } from 'react';
import {
  Search,
  Volume2,
  Bookmark,
  BookmarkCheck,
  Play,
  CheckCircle2,
} from 'lucide-react';
import { DICTIONARY_ENTRIES } from './dictionaryData';
import { DictionaryCategory } from './types';
import { speakSpanish } from './storage';
import { TransText } from './TransText';

interface DictionaryViewProps {
  savedWords: string[];
  studiedExpressions: string[];
  globalShowTranslation: boolean;
  onToggleSavedWord: (id: string) => void;
  onToggleStudied: (id: string) => void;
  onJumpToVideo: (timeSec: number) => void;
}

const CATEGORIES: { id: 'all' | 'saved' | DictionaryCategory; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'saved', label: 'Mi diccionario' },
  { id: 'argentinismos', label: 'Argentinismos' },
  { id: 'modismos', label: 'Modismos' },
  { id: 'sentimientos', label: 'Sentimientos' },
  { id: 'dinero_trabajo', label: 'Dinero y trabajo' },
  { id: 'familia_sociedad', label: 'Familia y sociedad' },
  { id: 'verbos_clave', label: 'Verbos clave' },
  { id: 'conectores', label: 'Conectores' },
];

export const DictionaryView: React.FC<DictionaryViewProps> = ({
  savedWords,
  studiedExpressions,
  globalShowTranslation,
  onToggleSavedWord,
  onToggleStudied,
  onJumpToVideo,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | 'saved' | DictionaryCategory>('all');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DICTIONARY_ENTRIES.filter((entry) => {
      if (category === 'saved' && !savedWords.includes(entry.id) && !savedWords.includes(entry.spanish.toLowerCase())) {
        return false;
      }
      if (category !== 'all' && category !== 'saved' && entry.category !== category) {
        return false;
      }
      if (!q) return true;
      return (
        entry.spanish.toLowerCase().includes(q) ||
        entry.armenian.toLowerCase().includes(q) ||
        entry.exampleEs.toLowerCase().includes(q)
      );
    });
  }, [query, category, savedWords]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-parchment-300 dark:border-velvet-800 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
            {DICTIONARY_ENTRIES.length} expresiones del Capítulo 25 · {savedWords.length} guardadas · {studiedExpressions.length} estudiadas
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-velvet-950 dark:text-parchment-50 mt-1">
            Diccionario interactivo — <span className="hy">Ինտերակտիվ բառարան</span>
          </h2>
          <div className="mt-1 text-sm text-velvet-800/80 dark:text-parchment-200/80">
            <TransText
              es="Hacé clic en una expresión o en su ejemplo para ver el detalle en armenio, escuchá la pronunciación rioplatense y saltá directo al minuto exacto del episodio."
              hy="Սեղմիր արտահայտության կամ օրինակի վրա՝ հայերեն մանրամասները տեսնելու, արգենտինական արտասանությունը լսելու և սերիայի ճիշտ րոպեին անցնելու համար։"
              forceShow={globalShowTranslation}
              showIcon
            />
          </div>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-velvet-800/45 dark:text-parchment-200/45" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar en español o armenio..."
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 text-velvet-950 dark:text-parchment-50 placeholder:text-velvet-800/45 dark:placeholder:text-parchment-200/45 focus:outline-none focus:border-burgundy-700 dark:focus:border-gold-400"
          />
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              category === cat.id
                ? 'bg-burgundy-700 text-white dark:bg-gold-400 dark:text-velvet-950'
                : 'bg-parchment-200/70 dark:bg-velvet-900 text-velvet-800 dark:text-parchment-200 hover:bg-parchment-300/60 dark:hover:bg-velvet-800'
            }`}
          >
            {cat.label}
            {cat.id === 'saved' && ` (${savedWords.length})`}
          </button>
        ))}
      </div>

      {/* Entries Grid */}
      {filtered.length === 0 ? (
        <div className="p-10 rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 text-center">
          <p className="text-base font-medium text-velvet-950 dark:text-parchment-50">
            {category === 'saved'
              ? 'Todavía no guardaste expresiones en tu diccionario personal.'
              : 'No se encontraron resultados para tu búsqueda.'}
          </p>
          <p className="hy text-sm text-burgundy-800 dark:text-gold-300 mt-1">
            {category === 'saved'
              ? 'Դեռ արտահայտություններ չես պահպանել քո անձնական բառարանում։'
              : 'Քո որոնման համար արդյունքներ չգտնվեցին։'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((entry) => {
            const isSaved = savedWords.includes(entry.id);
            const isStudied = studiedExpressions.includes(entry.id);
            const showExampleHy = globalShowTranslation || !!revealedIds[entry.id];

            return (
              <article
                key={entry.id}
                className="rounded-xl p-5 bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  {/* Top metadata line (unboxed, typographic separators) */}
                  <div className="flex items-center justify-between gap-2 text-xs text-velvet-800/60 dark:text-parchment-200/60">
                    <span className="font-mono tabular-nums">
                      {entry.timeLabel}
                      {entry.featured ? ' · Esencial' : ''}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => speakSpanish(entry.spanish, 0.9)}
                        title="Pronunciar"
                        aria-label={`Pronunciar ${entry.spanish}`}
                        className="p-1.5 rounded-md hover:bg-parchment-100 dark:hover:bg-velvet-800 text-velvet-800 dark:text-parchment-200 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSavedWord(entry.id)}
                        title={isSaved ? 'Quitar de mi diccionario' : 'Guardar en mi diccionario'}
                        aria-label={`Guardar ${entry.spanish}`}
                        className={`p-1.5 rounded-md hover:bg-parchment-100 dark:hover:bg-velvet-800 cursor-pointer ${
                          isSaved
                            ? 'text-burgundy-700 dark:text-gold-400'
                            : 'text-velvet-800/60 dark:text-parchment-200/60'
                        }`}
                      >
                        {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Term + Armenian */}
                  <div>
                    <h3 className="text-lg font-editorial font-semibold text-velvet-950 dark:text-parchment-50">
                      {entry.spanish}
                    </h3>
                    <p className="hy text-base font-medium text-burgundy-700 dark:text-gold-400 mt-0.5">
                      {entry.armenian}
                    </p>
                  </div>

                  {/* Explanation in Armenian */}
                  <p className="hy text-xs sm:text-sm text-velvet-800/85 dark:text-parchment-200/85 leading-relaxed">
                    {entry.explanation}
                  </p>

                  {/* Episode Example (click to reveal Armenian translation of example) */}
                  <button
                    type="button"
                    onClick={() => toggleReveal(entry.id)}
                    className="w-full text-left pt-3 border-t border-parchment-200 dark:border-velvet-800 cursor-pointer group"
                  >
                    <p className="text-xs font-medium text-velvet-800/55 dark:text-parchment-200/55">
                      Ejemplo del episodio (clic para traducir)
                    </p>
                    <p className="text-sm text-velvet-950 dark:text-parchment-50 italic mt-1 group-hover:text-burgundy-700 dark:group-hover:text-gold-300 transition-colors">
                      «{entry.exampleEs}»
                    </p>
                    {showExampleHy && (
                      <p className="hy text-xs text-burgundy-800 dark:text-gold-300 mt-1 leading-relaxed">
                        {entry.exampleHy}
                      </p>
                    )}
                  </button>
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-parchment-200 dark:border-velvet-800">
                  <button
                    type="button"
                    onClick={() => onJumpToVideo(entry.timeSec)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Ver en {entry.timeLabel}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleStudied(entry.id)}
                    className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                      isStudied
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-velvet-800/60 dark:text-parchment-200/60 hover:text-velvet-950 dark:hover:text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isStudied ? 'Estudiada' : 'Marcar aprendida'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
