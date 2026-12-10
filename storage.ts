import { StudentProgress, TeacherSettings } from './types';

export const YOUTUBE_VIDEO_ID = 'jy876qJrj1E';
export const YOUTUBE_URL = 'https://www.youtube.com/watch?v=jy876qJrj1E';
export const EPISODE_DURATION_SEC = 2507; // 41:47

const PROGRESS_KEY = 'muneca_brava_cap25_progress_v1';
const TEACHER_KEY = 'muneca_brava_cap25_teacher_v1';
const THEME_KEY = 'muneca_brava_cap25_theme_v1';

export const DEFAULT_PROGRESS: StudentProgress = {
  watchedSeconds: 0,
  savedWords: [],
  studiedExpressions: [],
  completedGrammar: [],
  completedChapters: [],
  quizAnswers: {},
  exerciseResults: {},
  voseoResults: {},
  speakingNotes: {},
  roleplayCompleted: [],
  lastTimestamp: 0,
};

export const DEFAULT_TEACHER: TeacherSettings = {
  globalShowTranslation: false,
  revealCorrectAnswers: false,
  homeworkChapters: [1, 6],
  homeworkGrammar: ['preterito-indefinido', 'voseo-intro'],
  homeworkWords: ['de-golpe', 'pavadas', 'mucama', 'hacerse-cargo'],
  homeworkNote: '',
};

export function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      savedWords: Array.isArray(parsed.savedWords) ? parsed.savedWords : [],
      studiedExpressions: Array.isArray(parsed.studiedExpressions) ? parsed.studiedExpressions : [],
      completedGrammar: Array.isArray(parsed.completedGrammar) ? parsed.completedGrammar : [],
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      roleplayCompleted: Array.isArray(parsed.roleplayCompleted) ? parsed.roleplayCompleted : [],
      quizAnswers: parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
      exerciseResults: parsed.exerciseResults && typeof parsed.exerciseResults === 'object' ? parsed.exerciseResults : {},
      voseoResults: parsed.voseoResults && typeof parsed.voseoResults === 'object' ? parsed.voseoResults : {},
      speakingNotes: parsed.speakingNotes && typeof parsed.speakingNotes === 'object' ? parsed.speakingNotes : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadTeacherSettings(): TeacherSettings {
  try {
    const raw = localStorage.getItem(TEACHER_KEY);
    if (!raw) return DEFAULT_TEACHER;
    return { ...DEFAULT_TEACHER, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_TEACHER;
  }
}

export function saveTeacherSettings(settings: TeacherSettings): void {
  try {
    localStorage.setItem(TEACHER_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore
  }
  return 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function normalizeSpanish(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¡!¿?.,;:"'()\-—]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speakSpanish(text: string, rate = 0.95): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const arVoice =
      voices.find((v) => v.lang.toLowerCase() === 'es-ar') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('es-')) ||
      null;
    if (arVoice) utterance.voice = arVoice;
    utterance.lang = arVoice ? arVoice.lang : 'es-AR';
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Speech synthesis unavailable
  }
}
