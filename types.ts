export type SectionId =
  | 'inicio'
  | 'video'
  | 'capitulos'
  | 'diccionario'
  | 'voseo'
  | 'gramatica'
  | 'comprension'
  | 'ejercicios'
  | 'conversacion'
  | 'rol'
  | 'profesor'
  | 'progreso';

export type SubtitleMode = 'spanish' | 'bilingual' | 'click' | 'none';

export type SubtitleCategory = 'dialogue' | 'music' | 'pause' | 'technical' | 'unclear';

export interface SubtitleVocabItem {
  term: string;
  translation: string;
  note?: string;
}

export interface SubtitleItem {
  id: number;
  startTime: number;
  endTime: number;
  spanish: string;
  armenian: string;
  literal?: string;
  vocabulary: SubtitleVocabItem[];
  grammar: string;
  example?: { es: string; hy: string };
  category: SubtitleCategory;
  speaker?: string;
  chapterId: number;
}

export type DictionaryCategory =
  | 'modismos'
  | 'argentinismos'
  | 'sentimientos'
  | 'familia_sociedad'
  | 'dinero_trabajo'
  | 'verbos_clave'
  | 'conectores';

export interface DictionaryEntry {
  id: string;
  spanish: string;
  armenian: string;
  explanation: string;
  exampleEs: string;
  exampleHy: string;
  timeSec: number;
  timeLabel: string;
  category: DictionaryCategory;
  featured?: boolean;
}

export interface ChapterItem {
  id: number;
  startTime: number;
  endTime: number;
  timeRange: string;
  title: string;
  titleHy: string;
  summaryEs: string;
  summaryHy: string;
  characters: string[];
  keyWords: { es: string; hy: string }[];
  questions: { es: string; hy: string }[];
  miniExercise: {
    promptEs: string;
    promptHy: string;
    options: string[];
    correctIndex: number;
    explanationHy: string;
  };
}

export interface GrammarTopic {
  id: string;
  title: string;
  titleHy: string;
  level: 'A2' | 'B1' | 'B2' | 'C1';
  summaryHy: string;
  rulesHy: string[];
  tableHeaders: string[];
  tableRows: string[][];
  episodeExample: {
    es: string;
    hy: string;
    timeSec: number;
    timeLabel: string;
    noteHy?: string;
  };
  moreExamples: { es: string; hy: string }[];
  practice: {
    questionEs: string;
    questionHy: string;
    options: string[];
    correctIndex: number;
    explanationHy: string;
  }[];
}

export interface QuizQuestion {
  id: number;
  questionEs: string;
  questionHy: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationHy: string;
  timeSec: number;
  timeLabel: string;
  chapterId: number;
}

export type ExerciseType =
  | 'completa'
  | 'tiempo_verbal'
  | 'verdadero_falso'
  | 'ordena'
  | 'relaciona'
  | 'traduce_es'
  | 'traduce_hy'
  | 'escucha'
  | 'dialogo'
  | 'identifica_tiempo'
  | 'voseo_tuteo'
  | 'error';

export interface ExerciseItem {
  id: number;
  type: ExerciseType;
  promptEs: string;
  promptHy: string;
  contextEs?: string;
  audioText?: string;
  options?: string[];
  correctIndex?: number;
  acceptedAnswers?: string[];
  wordsToOrder?: string[];
  orderedSentence?: string;
  pairs?: { left: string; right: string }[];
  explanationHy: string;
  timeSec?: number;
}

export interface SpeakingQuestion {
  id: number;
  questionEs: string;
  questionHy: string;
  topicEs: string;
  level: 'A2' | 'B1' | 'B2' | 'C1';
  usefulVocab: string[];
  sampleAnswerEs: string;
  sampleAnswerHy: string;
}

export type CharacterId =
  | 'milagros'
  | 'ivo'
  | 'angelica'
  | 'rocky'
  | 'sor_catalina'
  | 'ramon'
  | 'socorro';

export interface RoleplayTurn {
  partnerLineEs: string;
  partnerLineHy: string;
  situationEs: string;
  situationHy: string;
  suggestedTopics: string[];
  keywords: string[];
  sampleResponseEs: string;
  sampleResponseHy: string;
}

export interface RoleplayScenario {
  characterId: CharacterId;
  characterName: string;
  characterRoleEs: string;
  characterRoleHy: string;
  partnerName: string;
  settingEs: string;
  settingHy: string;
  accentColor: string;
  initials: string;
  turns: RoleplayTurn[];
}

export interface StudentProgress {
  watchedSeconds: number;
  savedWords: string[];
  studiedExpressions: string[];
  completedGrammar: string[];
  completedChapters: number[];
  quizAnswers: Record<number, { selected: number; correct: boolean }>;
  exerciseResults: Record<number, boolean>;
  voseoResults: Record<number, boolean>;
  speakingNotes: Record<number, string>;
  roleplayCompleted: CharacterId[];
  lastTimestamp: number;
}

export interface TeacherSettings {
  globalShowTranslation: boolean;
  revealCorrectAnswers: boolean;
  homeworkChapters: number[];
  homeworkGrammar: string[];
  homeworkWords: string[];
  homeworkNote: string;
}
