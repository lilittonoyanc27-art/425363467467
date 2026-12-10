import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookMarked,
  BookOpen,
  ClipboardCheck,
  Compass,
  Film,
  GraduationCap,
  HelpCircle,
  Layers,
  MessageSquare,
  Moon,
  Play,
  Sparkles,
  Sun,
  Theater,
  Volume2,
} from 'lucide-react';
import { CHAPTERS } from './chaptersData';
import { ChaptersView } from './ChaptersView';
import { DICTIONARY_ENTRIES } from './dictionaryData';
import { DictionaryView } from './DictionaryView';
import { EXERCISES } from './exercisesData';
import { ExercisesView } from './ExercisesView';
import { GRAMMAR_TOPICS } from './grammarData';
import { GrammarView } from './GrammarView';
import { ProgressView } from './ProgressView';
import { QUIZ_QUESTIONS } from './quizData';
import { QuizView } from './QuizView';
import { RoleplayView } from './RoleplayView';
import { ROLEPLAY_SCENARIOS, SPEAKING_QUESTIONS } from './speakingRoleplayData';
import { SpeakingView } from './SpeakingView';
import {
  DEFAULT_PROGRESS,
  formatTime,
  loadProgress,
  loadTeacherSettings,
  loadTheme,
  saveProgress,
  saveTeacherSettings,
  saveTheme,
  speakSpanish,
} from './storage';
import { SUBTITLES } from './subtitlesData';
import { TeacherModeView } from './TeacherModeView';
import { TransText } from './TransText';
import { CharacterId, SectionId, StudentProgress, TeacherSettings } from './types';
import { VideoPlayerView } from './VideoPlayerView';
import { VoseoView } from './VoseoView';

const WORKSPACE_TABS: { id: SectionId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'inicio', label: 'Inicio', icon: Compass },
  { id: 'video', label: 'Video y subtítulos', icon: Film },
  { id: 'capitulos', label: '16 Capítulos', icon: Layers },
  { id: 'diccionario', label: 'Diccionario', icon: BookMarked },
  { id: 'voseo', label: 'Voseo argentino', icon: Sparkles },
  { id: 'gramatica', label: 'Gramática', icon: BookOpen },
  { id: 'comprension', label: 'Comprensión (50)', icon: HelpCircle },
  { id: 'ejercicios', label: 'Ejercicios (108)', icon: ClipboardCheck },
  { id: 'conversacion', label: 'Conversación (30)', icon: MessageSquare },
  { id: 'rol', label: 'Juego de rol', icon: Theater },
  { id: 'progreso', label: 'Progreso', icon: BarChart3 },
  { id: 'profesor', label: 'Modo profesor', icon: GraduationCap },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('inicio');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [teacher, setTeacher] = useState<TeacherSettings>(() => loadTeacherSettings());
  const [seekRequest, setSeekRequest] = useState<{ time: number; seq: number } | null>(null);
  const [selectedGrammarTopicId, setSelectedGrammarTopicId] = useState<string | null>(null);
  const [heroQuoteRevealed, setHeroQuoteRevealed] = useState<boolean>(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  // Persist student progress
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Persist teacher settings
  useEffect(() => {
    saveTeacherSettings(teacher);
  }, [teacher]);

  const handleJumpToVideo = useCallback((timeSec: number) => {
    setSeekRequest((prev) => ({ time: timeSec, seq: (prev?.seq ?? 0) + 1 }));
    setActiveSection('video');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback((section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenGrammarTopic = useCallback((topicId: string) => {
    setSelectedGrammarTopicId(topicId);
    setActiveSection('gramatica');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleSavedWord = useCallback((wordKey: string) => {
    setProgress((prev) => {
      const exists = prev.savedWords.includes(wordKey);
      return {
        ...prev,
        savedWords: exists
          ? prev.savedWords.filter((w) => w !== wordKey)
          : [...prev.savedWords, wordKey],
      };
    });
  }, []);

  const handleToggleStudiedExpression = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.studiedExpressions.includes(id);
      return {
        ...prev,
        studiedExpressions: exists
          ? prev.studiedExpressions.filter((w) => w !== id)
          : [...prev.studiedExpressions, id],
      };
    });
  }, []);

  const handleAddWatchedSeconds = useCallback((delta: number, currentSec: number) => {
    setProgress((prev) => ({
      ...prev,
      watchedSeconds: prev.watchedSeconds + delta,
      lastTimestamp: Math.floor(currentSec),
    }));
  }, []);

  const handleToggleChapterComplete = useCallback((id: number) => {
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(id);
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((c) => c !== id)
          : [...prev.completedChapters, id],
      };
    });
  }, []);

  const handleToggleCompletedGrammar = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.completedGrammar.includes(id);
      return {
        ...prev,
        completedGrammar: exists
          ? prev.completedGrammar.filter((g) => g !== id)
          : [...prev.completedGrammar, id],
      };
    });
  }, []);

  const handleAnswerQuiz = useCallback((questionId: number, selected: number, correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [questionId]: { selected, correct },
      },
    }));
  }, []);

  const handleResetQuiz = useCallback(() => {
    setProgress((prev) => ({ ...prev, quizAnswers: {} }));
  }, []);

  const handleRecordExercise = useCallback((id: number, correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      exerciseResults: { ...prev.exerciseResults, [id]: correct },
    }));
  }, []);

  const handleRecordVoseoResult = useCallback((id: number, correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      voseoResults: { ...prev.voseoResults, [id]: correct },
    }));
  }, []);

  const handleSaveSpeakingNote = useCallback((questionId: number, note: string) => {
    setProgress((prev) => ({
      ...prev,
      speakingNotes: { ...prev.speakingNotes, [questionId]: note },
    }));
  }, []);

  const handleCompleteRoleplay = useCallback((id: CharacterId) => {
    setProgress((prev) =>
      prev.roleplayCompleted.includes(id)
        ? prev
        : { ...prev, roleplayCompleted: [...prev.roleplayCompleted, id] }
    );
  }, []);

  const handleUpdateTeacher = useCallback((patch: Partial<TeacherSettings>) => {
    setTeacher((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleResetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const quickStats = useMemo(() => {
    const quizOk = Object.values(progress.quizAnswers).filter((q) => q.correct).length;
    const exOk = Object.values(progress.exerciseResults).filter(Boolean).length;
    const vosOk = Object.values(progress.voseoResults).filter(Boolean).length;
    return {
      minutes: Math.floor(progress.watchedSeconds / 60),
      correct: quizOk + exOk + vosOk,
      words: new Set([...progress.savedWords, ...progress.studiedExpressions]).size,
    };
  }, [progress]);

  const practiceActive =
    activeSection === 'comprension' ||
    activeSection === 'ejercicios' ||
    activeSection === 'conversacion' ||
    activeSection === 'rol' ||
    activeSection === 'voseo';

  return (
    <div className="min-h-screen bg-parchment-50 dark:bg-velvet-950 text-[#23181b] dark:text-[#f3ece4] transition-colors duration-200 flex flex-col">
      {/* Strictly 3-Zone Top Bar: Brand — 5 single-line nav links — 1 primary CTA */}
      <header className="sticky top-0 z-40 border-b border-parchment-300/90 dark:border-velvet-800 bg-parchment-50/95 dark:bg-velvet-950/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('inicio')}
            className="font-editorial text-lg sm:text-xl font-bold tracking-wide text-burgundy-800 dark:text-gold-300 whitespace-nowrap cursor-pointer"
          >
            MUÑECA BRAVA
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => handleNavigate('video')}
              className={`whitespace-nowrap transition-colors cursor-pointer ${
                activeSection === 'video'
                  ? 'text-burgundy-700 dark:text-gold-400'
                  : 'text-[#523d42] dark:text-[#cfc0c4] hover:text-burgundy-700 dark:hover:text-gold-300'
              }`}
            >
              Episodio
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('capitulos')}
              className={`whitespace-nowrap transition-colors cursor-pointer ${
                activeSection === 'capitulos'
                  ? 'text-burgundy-700 dark:text-gold-400'
                  : 'text-[#523d42] dark:text-[#cfc0c4] hover:text-burgundy-700 dark:hover:text-gold-300'
              }`}
            >
              Capítulos
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('diccionario')}
              className={`whitespace-nowrap transition-colors cursor-pointer ${
                activeSection === 'diccionario'
                  ? 'text-burgundy-700 dark:text-gold-400'
                  : 'text-[#523d42] dark:text-[#cfc0c4] hover:text-burgundy-700 dark:hover:text-gold-300'
              }`}
            >
              Diccionario
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('gramatica')}
              className={`whitespace-nowrap transition-colors cursor-pointer ${
                activeSection === 'gramatica'
                  ? 'text-burgundy-700 dark:text-gold-400'
                  : 'text-[#523d42] dark:text-[#cfc0c4] hover:text-burgundy-700 dark:hover:text-gold-300'
              }`}
            >
              Gramática
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('ejercicios')}
              className={`whitespace-nowrap transition-colors cursor-pointer ${
                practiceActive
                  ? 'text-burgundy-700 dark:text-gold-400'
                  : 'text-[#523d42] dark:text-[#cfc0c4] hover:text-burgundy-700 dark:hover:text-gold-300'
              }`}
            >
              Práctica
            </button>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <button
            type="button"
            onClick={() => handleNavigate('profesor')}
            className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
              activeSection === 'profesor'
                ? 'bg-gold-500 text-velvet-950'
                : 'bg-burgundy-700 hover:bg-burgundy-800 text-white'
            }`}
          >
            Modo profesor
          </button>
        </div>
      </header>

      {/* Secondary Workspace Toolbar (non-sticky for clean mobile viewport budget) */}
      <div className="border-b border-parchment-200 dark:border-velvet-800 bg-parchment-100/75 dark:bg-velvet-900/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1 overflow-x-auto thin-scroll py-0.5">
            {WORKSPACE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavigate(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-burgundy-700 text-white dark:bg-gold-400 dark:text-velvet-950'
                      : 'text-[#594349] dark:text-[#c7b8bc] hover:bg-parchment-200/80 dark:hover:bg-velvet-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-950 px-2.5 py-1.5 text-xs font-medium text-[#3c2b2f] dark:text-[#e5d9dc] hover:border-burgundy-600 dark:hover:border-gold-400 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-gold-400" />
                <span className="hidden sm:inline">Claro</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-burgundy-700" />
                <span className="hidden sm:inline">Oscuro</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {activeSection === 'inicio' && (
          <div className="space-y-14">
            {/* Cinematic 90s Telenovela Hero */}
            <section className="relative overflow-hidden rounded-2xl border border-parchment-300 dark:border-velvet-800 bg-gradient-to-br from-burgundy-950 via-burgundy-900 to-[#260912] text-[#faf5ef] p-7 sm:p-11 lg:p-14 shadow-xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 82% 20%, rgba(209, 167, 79, 0.42), transparent 46%), radial-gradient(circle at 12% 88%, rgba(168, 36, 71, 0.45), transparent 48%)',
                }}
              />

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-300">
                    BUENOS AIRES · 1998 · NIVEL A2–C1 · ESPAÑOL RIOPLATENSE
                  </p>

                  <div className="space-y-2.5">
                    <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]">
                      MUÑECA BRAVA
                    </h1>
                    <p className="font-editorial text-xl sm:text-2xl text-gold-200 italic">
                      Capítulo 25 — Aprende español con Milagros e Ivo
                    </p>
                    <p className="hy text-base sm:text-lg text-[#eedfe3] pt-1">
                      Սովորիր իսպաներեն «Վայրի հրեշտակ» սերիալի միջոցով։
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#dfcfd3] max-w-2xl leading-relaxed">
                    Episodio completo de 41:47 minutos con {SUBTITLES.length} subtítulos reales
                    sincronizados, traducción al armenio al hacer clic, gramática de la escena,
                    voseo argentino, diccionario interactivo y práctica guiada.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => handleJumpToVideo(progress.lastTimestamp || 0)}
                      className="inline-flex items-center gap-2 rounded-lg bg-gold-400 hover:bg-gold-300 text-velvet-950 font-semibold px-6 py-3 text-sm sm:text-base transition-colors cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      {progress.lastTimestamp > 10
                        ? `Continuar Capítulo 25 (${formatTime(progress.lastTimestamp)})`
                        : 'Empezar el Capítulo 25'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavigate('capitulos')}
                      className="inline-flex items-center gap-2 rounded-lg border border-gold-300/45 bg-white/5 hover:bg-white/12 text-white font-medium px-5 py-3 text-sm sm:text-base transition-colors cursor-pointer"
                    >
                      Explorar los 16 capítulos
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="pt-4 border-t border-white/15 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#dfd0d4]">
                    <span>{SUBTITLES.length} subtítulos reales</span>
                    <span>·</span>
                    <span>{DICTIONARY_ENTRIES.length} expresiones del episodio</span>
                    <span>·</span>
                    <span>{GRAMMAR_TOPICS.length} temas de gramática</span>
                    <span>·</span>
                    <span>{QUIZ_QUESTIONS.length + EXERCISES.length + 20} actividades</span>
                  </div>
                </div>

                {/* Right interactive sample subtitle card */}
                <div className="lg:col-span-5">
                  <div className="rounded-xl border border-gold-300/30 bg-velvet-950/75 backdrop-blur-sm p-6 space-y-4">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-gold-300">
                      <span>ESCENA DESTACADA · 00:55</span>
                      <button
                        type="button"
                        onClick={() => speakSpanish('¡Dejémonos de pavadas!')}
                        aria-label="Escuchar frase destacada"
                        className="p-1.5 rounded-md hover:bg-white/10 text-gold-300 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setHeroQuoteRevealed((r) => !r)}
                      className="w-full text-left group cursor-pointer space-y-2"
                    >
                      <blockquote className="font-editorial text-2xl sm:text-3xl text-white group-hover:text-gold-200 transition-colors">
                        «¡Dejémonos de pavadas!»
                      </blockquote>
                      <p className="text-xs text-gold-300/90">
                        {heroQuoteRevealed || teacher.globalShowTranslation
                          ? 'Ocultar explicación'
                          : 'Haz clic en la frase para ver la traducción y explicación en armenio'}
                      </p>
                    </button>

                    {(heroQuoteRevealed || teacher.globalShowTranslation) && (
                      <div className="space-y-3 pt-3 border-t border-white/15 text-sm">
                        <p className="hy text-gold-200 font-medium">
                          Եկեք վերջ տանք այդ հիմարություններին։
                        </p>
                        <p className="text-xs hy text-[#e4d5d9]">
                          <strong>Pavadas</strong> — անհեթեթություններ, հիմարություններ (արգենտինական
                          խոսակցական բառ)։ <strong>Dejémonos de...</strong> — «եկեք դադարենք...»
                          (հրամայական՝ nosotros ձևով)։
                        </p>
                        <div className="rounded-lg bg-white/5 p-3 text-xs space-y-1">
                          <div className="text-gold-200 font-medium">Otro ejemplo:</div>
                          <div className="text-white">Dejá de decir pavadas.</div>
                          <div className="hy text-[#d8c7cb]">Դադարիր անհեթեթություններ ասել։</div>
                        </div>
                      </div>
                    )}

                    <div className="pt-2 flex items-center justify-between gap-2 text-xs text-[#d6c5c9] border-t border-white/10">
                      <span>
                        Tu avance: <strong className="text-white font-mono">{quickStats.minutes}m</strong> ·{' '}
                        <strong className="text-white font-mono">{quickStats.words}</strong> palabras ·{' '}
                        <strong className="text-white font-mono">{quickStats.correct}</strong> aciertos
                      </span>
                      <button
                        type="button"
                        onClick={() => handleJumpToVideo(55)}
                        className="text-gold-300 hover:text-gold-200 font-medium whitespace-nowrap cursor-pointer"
                      >
                        Ir a 00:55 →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Characters of Episode 25 */}
            <section className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-700 dark:text-gold-400">
                    PROTAGONISTAS DEL CAPÍTULO 25 · ԿԵՐՊԱՐՆԵՐԸ
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
                    Aprende escuchando a cada personaje
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate('rol')}
                  className="text-sm font-medium text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer self-start sm:self-auto"
                >
                  Practicar juego de rol con los 7 personajes →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {ROLEPLAY_SCENARIOS.map((char) => (
                  <button
                    key={char.characterId}
                    type="button"
                    onClick={() => handleNavigate('rol')}
                    className="group text-left rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 hover:border-burgundy-600 dark:hover:border-gold-400 p-5 transition-all cursor-pointer flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className="w-12 h-12 rounded-full shrink-0 flex items-center justify-center font-editorial text-lg font-bold text-white shadow-sm"
                        style={{ backgroundColor: char.accentColor }}
                      >
                        {char.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-editorial text-lg font-semibold text-[#23181b] dark:text-[#f7f2eb] group-hover:text-burgundy-700 dark:group-hover:text-gold-300 transition-colors">
                          {char.characterName}
                        </h3>
                        <p className="text-xs text-[#614a50] dark:text-[#c7b8bc] mt-0.5">
                          {char.characterRoleEs}
                        </p>
                        <p className="text-xs hy text-[#7c656b] dark:text-[#a8969b] mt-1">
                          {char.characterRoleHy}
                        </p>
                      </div>
                    </div>
                    <div className="text-xs text-burgundy-700 dark:text-gold-400 font-medium flex items-center justify-between pt-2 border-t border-parchment-200 dark:border-velvet-800">
                      <span>Diálogo con {char.partnerName}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Full Study Modules Grid */}
            <section className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-700 dark:text-gold-400">
                  RUTA DE ESTUDIO · ՈՒՍՈՒՄՆԱԿԱՆ ԲԱԺԻՆՆԵՐ
                </p>
                <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
                  Todo lo que necesitas para dominar el episodio
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    section: 'video' as SectionId,
                    icon: Film,
                    title: 'Video interactivo y subtítulos',
                    meta: `41:47 · ${SUBTITLES.length} líneas`,
                    es: 'Haz clic en cualquier réplica para abrir la traducción al armenio, gramática y ejemplos sin interrumpir el video.',
                    hy: 'Սեղմիր ցանկացած արտահայտության վրա՝ տեսանյութը չընդհատելով հայերեն թարգմանությունն ու բացատրությունը բացելու համար։',
                  },
                  {
                    section: 'capitulos' as SectionId,
                    icon: Layers,
                    title: '16 capítulos temáticos',
                    meta: `${progress.completedChapters.length}/16 completados`,
                    es: 'Recorre la historia escena por escena con resúmenes, vocabulario clave y preguntas de comprensión.',
                    hy: 'Ուսումնասիրիր սերիան ըստ 16 տեսարանների՝ բառապաշարով և հարցերով։',
                  },
                  {
                    section: 'diccionario' as SectionId,
                    icon: BookMarked,
                    title: 'Diccionario del episodio',
                    meta: `${DICTIONARY_ENTRIES.length} expresiones`,
                    es: 'Modismos porteños, verbos clave y frases reales con salto directo al minuto exacto del video.',
                    hy: 'Արգենտինական արտահայտություններ, դարձվածքներ և անձնական բառարան։',
                  },
                  {
                    section: 'voseo' as SectionId,
                    icon: Sparkles,
                    title: 'Español de Argentina (Voseo)',
                    meta: 'Tabla + 20 ejercicios',
                    es: 'Aprende cómo hablan Milagros e Ivo: vos sos, mirá, vení, contestame y pronunciación de LL / Y.',
                    hy: 'Սովորիր արգենտինական voseo ձևերն ու արտասանությունը։',
                  },
                  {
                    section: 'gramatica' as SectionId,
                    icon: BookOpen,
                    title: 'Gramática desde el guion',
                    meta: `${GRAMMAR_TOPICS.length} temas A2–C1`,
                    es: 'Tiempos del pasado, subjuntivo, imperativo voseante, condicional y perífrasis explicados en armenio.',
                    hy: '20 քերականական թեմա՝ հայերեն կանոններով և սերիայի իրական օրինակներով։',
                  },
                  {
                    section: 'comprension' as SectionId,
                    icon: HelpCircle,
                    title: 'Test de comprensión',
                    meta: `${QUIZ_QUESTIONS.length} preguntas`,
                    es: 'Comprueba cuánto entendiste de la trama con explicación en armenio y enlace a cada escena.',
                    hy: '50 հարցից բաղկացած թեստ՝ մանրամասն հայերեն բացատրություններով։',
                  },
                  {
                    section: 'ejercicios' as SectionId,
                    icon: ClipboardCheck,
                    title: 'Ejercicios interactivos',
                    meta: `${EXERCISES.length} tareas · 12 tipos`,
                    es: 'Dictados con audio, orden de frases, tiempos verbales, detección de errores y diálogo incompleto.',
                    hy: '12 տեսակի ինտերակտիվ վարժություններ՝ ակնթարթային ստուգումով։',
                  },
                  {
                    section: 'conversacion' as SectionId,
                    icon: MessageSquare,
                    title: 'Práctica de conversación',
                    meta: `${SPEAKING_QUESTIONS.length} preguntas abiertas`,
                    es: 'Debate sobre las decisiones de Milagros, Ivo y Angélica con respuestas modelo en español y armenio.',
                    hy: '30 բանավոր հարց՝ օրինակելի պատասխաններով և քո նշումների պահպանմամբ։',
                  },
                  {
                    section: 'profesor' as SectionId,
                    icon: GraduationCap,
                    title: 'Modo profesor',
                    meta: 'Aula + tareas + reloj',
                    es: 'Controla traducciones, muestra claves, usa el temporizador de clase y genera hojas de tarea.',
                    hy: 'Դասավանդման գործիքներ, ժամաչափ և տնային աշխատանքի ստեղծում։',
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.section}
                      className="rounded-xl border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900 p-5 flex flex-col justify-between gap-4 hover:border-burgundy-600 dark:hover:border-gold-400 transition-colors"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <Icon className="w-5 h-5 text-burgundy-700 dark:text-gold-400" />
                          <span className="text-xs font-mono text-[#7c656b] dark:text-[#b7a5aa]">
                            {card.meta}
                          </span>
                        </div>
                        <h3 className="font-editorial text-xl font-semibold text-[#23181b] dark:text-[#f7f2eb]">
                          {card.title}
                        </h3>
                        <div className="text-sm text-[#594349] dark:text-[#c9b9bd]">
                          <TransText
                            es={card.es}
                            hy={card.hy}
                            forceShow={teacher.globalShowTranslation}
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleNavigate(card.section)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-burgundy-700 dark:text-gold-400 hover:underline self-start cursor-pointer"
                      >
                        Abrir sección
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {activeSection === 'video' && (
          <VideoPlayerView
            seekRequest={seekRequest}
            globalShowTranslation={teacher.globalShowTranslation}
            savedWords={progress.savedWords}
            onToggleSavedWord={handleToggleSavedWord}
            onAddWatchedSeconds={handleAddWatchedSeconds}
          />
        )}

        {activeSection === 'capitulos' && (
          <ChaptersView
            completedChapters={progress.completedChapters}
            globalShowTranslation={teacher.globalShowTranslation}
            revealCorrectAnswers={teacher.revealCorrectAnswers}
            onToggleChapterComplete={handleToggleChapterComplete}
            onJumpToVideo={handleJumpToVideo}
          />
        )}

        {activeSection === 'diccionario' && (
          <DictionaryView
            savedWords={progress.savedWords}
            studiedExpressions={progress.studiedExpressions}
            globalShowTranslation={teacher.globalShowTranslation}
            onToggleSavedWord={handleToggleSavedWord}
            onToggleStudied={handleToggleStudiedExpression}
            onJumpToVideo={handleJumpToVideo}
          />
        )}

        {activeSection === 'voseo' && (
          <VoseoView
            voseoResults={progress.voseoResults}
            globalShowTranslation={teacher.globalShowTranslation}
            revealCorrectAnswers={teacher.revealCorrectAnswers}
            onRecordVoseoResult={handleRecordVoseoResult}
          />
        )}

        {activeSection === 'gramatica' && (
          <GrammarView
            completedGrammar={progress.completedGrammar}
            globalShowTranslation={teacher.globalShowTranslation}
            revealCorrectAnswers={teacher.revealCorrectAnswers}
            selectedTopicId={selectedGrammarTopicId}
            onToggleCompletedGrammar={handleToggleCompletedGrammar}
            onJumpToVideo={handleJumpToVideo}
          />
        )}

        {activeSection === 'comprension' && (
          <QuizView
            quizAnswers={progress.quizAnswers}
            globalShowTranslation={teacher.globalShowTranslation}
            revealCorrectAnswers={teacher.revealCorrectAnswers}
            onAnswerQuiz={handleAnswerQuiz}
            onResetQuiz={handleResetQuiz}
            onJumpToVideo={handleJumpToVideo}
          />
        )}

        {activeSection === 'ejercicios' && (
          <ExercisesView
            exerciseResults={progress.exerciseResults}
            globalShowTranslation={teacher.globalShowTranslation}
            revealCorrectAnswers={teacher.revealCorrectAnswers}
            onRecordExercise={handleRecordExercise}
            onJumpToVideo={handleJumpToVideo}
          />
        )}

        {activeSection === 'conversacion' && (
          <SpeakingView
            speakingNotes={progress.speakingNotes}
            globalShowTranslation={teacher.globalShowTranslation}
            onSaveNote={handleSaveSpeakingNote}
          />
        )}

        {activeSection === 'rol' && (
          <RoleplayView
            completedCharacters={progress.roleplayCompleted}
            globalShowTranslation={teacher.globalShowTranslation}
            onCompleteCharacter={handleCompleteRoleplay}
          />
        )}

        {activeSection === 'progreso' && (
          <ProgressView
            progress={progress}
            globalShowTranslation={teacher.globalShowTranslation}
            onResetProgress={handleResetProgress}
            onJumpToVideo={handleJumpToVideo}
            onNavigate={handleNavigate}
            onRemoveSavedWord={handleToggleSavedWord}
          />
        )}

        {activeSection === 'profesor' && (
          <TeacherModeView
            settings={teacher}
            progress={progress}
            onUpdateSettings={handleUpdateTeacher}
            onToggleStudiedExpression={handleToggleStudiedExpression}
            onJumpToVideo={handleJumpToVideo}
            onOpenGrammarTopic={handleOpenGrammarTopic}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-parchment-200 dark:border-velvet-800 bg-parchment-100/60 dark:bg-velvet-900/50 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6e565c] dark:text-[#b5a3a8]">
          <div className="font-editorial text-sm font-semibold text-burgundy-800 dark:text-gold-300">
            MUÑECA BRAVA — Capítulo 25
          </div>
          <div className="hy text-center sm:text-right">
            Սովորիր իսպաներեն «Վայրի հրեշտակ» սերիալի միջոցով · A2–C1 · 00:01–41:47
          </div>
        </div>
      </footer>
    </div>
  );
}
