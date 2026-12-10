import React, { useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Eye,
} from 'lucide-react';
import { ROLEPLAY_SCENARIOS } from './speakingRoleplayData';
import { CharacterId, RoleplayTurn } from './types';
import { normalizeSpanish, speakSpanish } from './storage';
import { TransText } from './TransText';

interface RoleplayViewProps {
  completedCharacters: CharacterId[];
  globalShowTranslation: boolean;
  onCompleteCharacter: (id: CharacterId) => void;
}

interface EvaluationResult {
  score: number;
  grammarNotesEs: string[];
  grammarNotesHy: string[];
  relevanceOk: boolean;
  voseoDetected: boolean;
  vocabCount: number;
}

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: { transcript: string };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function evaluateRoleplayResponse(text: string, turn: RoleplayTurn): EvaluationResult {
  const clean = text.trim();
  const norm = normalizeSpanish(clean);
  const words = norm.split(' ').filter(Boolean);

  const grammarNotesEs: string[] = [];
  const grammarNotesHy: string[] = [];
  let score = 50;

  // 1. Length & sentence completeness
  if (words.length >= 6) {
    score += 15;
  } else if (words.length >= 3) {
    score += 6;
    grammarNotesEs.push('Intentá desarrollar una frase un poco más completa para sonar más natural.');
    grammarNotesHy.push('Փորձիր մի փոքր ավելի ամբողջական նախադասություն կազմել՝ ավելի բնական հնչելու համար։');
  } else {
    grammarNotesEs.push('Tu respuesta es muy breve. Incluí un verbo conjugado y más contexto.');
    grammarNotesHy.push('Պատասխանդ շատ կարճ է։ Ավելացրու խոնարհված բայ և մի փոքր ավելի մանրամասնություն։');
  }

  // 2. Check Spanish verb presence
  const hasVerb =
    /\b(soy|sos|es|somos|son|estoy|estas|esta|estaba|tengo|tenes|tiene|tuviste|quiero|queres|quiere|queria|puedo|podes|puede|voy|vas|va|vamos|fui|fuiste|fue|se|sabes|sabe|hago|haces|hizo|digo|decis|dijo|creo|pienso|pensas|siento|sienta|gaste|invente|abandona|muri|cayo|llamo|necesit|importa|interesa|espero|esperemos|aguanto|perdon|disculp|respet|prometo|ayud|hablar|jugar|venir|ver|saber)\w*/.test(
      norm
    );
  if (hasVerb) {
    score += 15;
  } else {
    grammarNotesEs.push('Revisá que haya un verbo conjugado en español.');
    grammarNotesHy.push('Ստուգիր, որ նախադասության մեջ լինի ճիշտ խոնարհված իսպաներեն բայ։');
  }

  // 3. Common grammar pitfalls for Spanish learners
  if (/\byo\s+(eres|sos|tiene|quiere|va)\b/.test(norm)) {
    score -= 10;
    grammarNotesEs.push('Atención a la concordancia con «yo» (ej.: yo soy, yo tengo, yo quiero, yo voy).');
    grammarNotesHy.push('Ուշադրություն դարձրու «yo» դերանվան հետ բայի համաձայնեցմանը (yo soy, yo tengo, yo voy)։');
  }
  if (/\bcomo si\s+(es|son|esta|sea)\b/.test(norm)) {
    score -= 8;
    grammarNotesEs.push('Después de «como si» se usa imperfecto de subjuntivo (como si fuera / estuviera).');
    grammarNotesHy.push('«Como si»-ից հետո միշտ օգտագործվում է Imperfecto de subjuntivo (como si fuera)։');
  }
  if (/\bderecho de\b/.test(norm)) {
    score -= 6;
    grammarNotesEs.push('Recordá la preposición correcta: «tener derecho a» (no «de»).');
    grammarNotesHy.push('Հիշիր ճիշտ նախդիրը՝ «tener derecho a» (ոչ թե «de»)։');
  }
  if (/\bsegu[ií]r\s+[a-z]+(ar|er|ir)\b/.test(norm)) {
    score -= 6;
    grammarNotesEs.push('Después de «seguir» usamos gerundio (-ando / -iendo), no infinitivo.');
    grammarNotesHy.push('«Seguir» բայից հետո օգտագործվում է gerundio (-ando / -iendo)։');
  }

  // 4. Contextual relevance to scene (flexible keyword matching — never verbatim!)
  const matchedKeywords = turn.keywords.filter((kw) => norm.includes(normalizeSpanish(kw)));
  const relevanceOk = matchedKeywords.length >= 1;
  if (matchedKeywords.length >= 2) {
    score += 20;
  } else if (matchedKeywords.length === 1) {
    score += 12;
  } else {
    grammarNotesEs.push(
      `Conectá tu respuesta con la escena usando ideas como: ${turn.suggestedTopics.join(', ')}.`
    );
    grammarNotesHy.push(
      `Կապիր պատասխանդ տեսարանի հետ՝ օգտագործելով հետևյալ գաղափարներից. ${turn.suggestedTopics.join(', ')}։`
    );
  }

  // 5. Argentine voseo bonus!
  const voseoDetected =
    /\b(vos|sos|tenes|queres|podes|sabes|entendes|jugas|venis|mira|anda|andate|decime|dejame|contestame|aca|plata|bolilla|bola|canuto|lucas|chanta)\b/.test(
      norm
    );
  if (voseoDetected) {
    score = Math.min(100, score + 5);
    grammarNotesEs.push('¡Muy bien! Usaste rasgos auténticos del español argentino.');
    grammarNotesHy.push('Շատ լավ է։ Դու օգտագործեցիր արգենտինական իսպաներենի բնական ձևեր։');
  }

  if (grammarNotesEs.length === 0) {
    grammarNotesEs.push('¡Excelente respuesta! Buena gramática, vocabulario claro y totalmente adecuada a la escena.');
    grammarNotesHy.push('Հիանալի պատասխան է։ Ճիշտ քերականություն, հստակ բառապաշար և լիովին համապատասխան տեսարանին։');
  }

  return {
    score: Math.max(25, Math.min(100, score)),
    grammarNotesEs,
    grammarNotesHy,
    relevanceOk,
    voseoDetected,
    vocabCount: matchedKeywords.length,
  };
}

export const RoleplayView: React.FC<RoleplayViewProps> = ({
  completedCharacters,
  globalShowTranslation,
  onCompleteCharacter,
}) => {
  const [selectedCharId, setSelectedCharId] = useState<CharacterId>('milagros');
  const [turnIndex, setTurnIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [history, setHistory] = useState<
    {
      turnIdx: number;
      partnerLineEs: string;
      userReply: string;
      evaluation: EvaluationResult;
    }[]
  >([]);
  const [showSample, setShowSample] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const scenario =
    ROLEPLAY_SCENARIOS.find((s) => s.characterId === selectedCharId) || ROLEPLAY_SCENARIOS[0];
  const isFinished = turnIndex >= scenario.turns.length;
  const currentTurn = !isFinished ? scenario.turns[turnIndex] : null;

  const speechSupported =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  const handleSelectCharacter = (id: CharacterId) => {
    setSelectedCharId(id);
    setTurnIndex(0);
    setHistory([]);
    setUserInput('');
    setShowSample(false);
    setVoiceError(null);
  };

  const handleToggleMic = () => {
    setVoiceError(null);
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecCtor =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike; webkitSpeechRecognition?: new () => SpeechRecognitionLike })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike })
        .webkitSpeechRecognition;

    if (!SpeechRecCtor) {
      setVoiceError(
        'Tu navegador no admite reconocimiento de voz. Podés escribir tu respuesta normalmente.'
      );
      return;
    }

    try {
      const rec = new SpeechRecCtor();
      rec.lang = 'es-AR';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (e) => {
        const transcript = e.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          setUserInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      rec.onerror = () => {
        setVoiceError('No se pudo captar el micrófono. Verificá el permiso o escribí tu respuesta.');
        setIsListening(false);
      };
      rec.onend = () => {
        setIsListening(false);
      };
      recognitionRef.current = rec;
      rec.start();
      setIsListening(true);
    } catch {
      setVoiceError('No se pudo activar el reconocimiento de voz.');
      setIsListening(false);
    }
  };

  const handleSubmitTurn = () => {
    if (!currentTurn || !userInput.trim()) return;
    const evaluation = evaluateRoleplayResponse(userInput, currentTurn);
    const nextHistory = [
      ...history,
      {
        turnIdx: turnIndex,
        partnerLineEs: currentTurn.partnerLineEs,
        userReply: userInput.trim(),
        evaluation,
      },
    ];
    setHistory(nextHistory);
    setUserInput('');
    setShowSample(false);

    const nextTurn = turnIndex + 1;
    setTurnIndex(nextTurn);
    if (nextTurn >= scenario.turns.length) {
      onCompleteCharacter(scenario.characterId);
    } else {
      speakSpanish(scenario.turns[nextTurn].partnerLineEs, 0.92);
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-parchment-300 dark:border-velvet-800">
        <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
          7 personajes · Texto o voz (es-AR) · {completedCharacters.length}/7 escenas completadas
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold text-velvet-950 dark:text-parchment-50 mt-1">
          Interpreta al personaje — <span className="hy">Մարմնավորիր կերպարին</span>
        </h2>
        <div className="mt-1 text-sm text-velvet-800/80 dark:text-parchment-200/80">
          <TransText
            es="Elegí un personaje del Capítulo 25 y respondé con tus propias palabras en español. Evaluamos tu gramática, vocabulario y adecuación a la situación."
            hy="Ընտրիր 25-րդ սերիայի կերպարներից մեկին և պատասխանիր քո բառերով իսպաներենով։ Հավելվածը ստուգում է քերականությունը, բառապաշարը և իրավիճակին համապատասխանությունը։"
            forceShow={globalShowTranslation}
            showIcon
          />
        </div>
      </div>

      {/* Character Selector Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {ROLEPLAY_SCENARIOS.map((sc) => {
          const active = sc.characterId === selectedCharId;
          const done = completedCharacters.includes(sc.characterId);
          return (
            <button
              key={sc.characterId}
              type="button"
              onClick={() => handleSelectCharacter(sc.characterId)}
              className={`p-3 rounded-xl border text-left transition-colors cursor-pointer flex flex-col items-start gap-2 ${
                active
                  ? 'bg-burgundy-700 text-white border-burgundy-700 dark:bg-gold-400 dark:text-velvet-950 dark:border-gold-400'
                  : 'bg-white dark:bg-velvet-900 border-parchment-300 dark:border-velvet-800 text-velvet-950 dark:text-parchment-50 hover:border-burgundy-700 dark:hover:border-gold-400'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-editorial font-bold ${
                    active
                      ? 'bg-white/20 text-white dark:bg-velvet-950/20 dark:text-velvet-950'
                      : `${sc.accentColor} text-white`
                  }`}
                >
                  {sc.initials}
                </span>
                {done && <CheckCircle2 className="w-4 h-4 shrink-0 opacity-90" />}
              </div>
              <div className="text-sm font-semibold truncate w-full">{sc.characterName}</div>
            </button>
          );
        })}
      </div>

      {/* Active Roleplay Stage */}
      <div className="rounded-xl p-5 sm:p-6 bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 space-y-5">
        {/* Scene Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-parchment-200 dark:border-velvet-800">
          <div>
            <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
              Vos interpretás a {scenario.characterName} · Tu interlocutor: {scenario.partnerName}
            </p>
            <h3 className="text-xl font-editorial font-semibold text-velvet-950 dark:text-parchment-50 mt-0.5">
              {scenario.characterRoleEs}
            </h3>
            <div className="mt-1 text-sm text-velvet-800/80 dark:text-parchment-200/80">
              <TransText
                es={scenario.settingEs}
                hy={scenario.settingHy}
                forceShow={globalShowTranslation}
                showIcon
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleSelectCharacter(selectedCharId)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-parchment-300 dark:border-velvet-800 text-xs font-medium text-velvet-800 dark:text-parchment-200 hover:bg-parchment-100 dark:hover:bg-velvet-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar escena
          </button>
        </div>

        {/* Previous Turns + Evaluations */}
        {history.length > 0 && (
          <div className="space-y-4">
            {history.map((item) => (
              <div key={item.turnIdx} className="space-y-2.5">
                <div className="p-3.5 rounded-xl bg-parchment-100 dark:bg-velvet-950 text-sm">
                  <span className="text-xs font-semibold text-burgundy-700 dark:text-gold-400 block mb-0.5">
                    {scenario.partnerName}
                  </span>
                  <p className="text-velvet-950 dark:text-parchment-50">{item.partnerLineEs}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-burgundy-50/70 dark:bg-burgundy-950/40 text-sm ml-4 sm:ml-10">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-burgundy-800 dark:text-gold-300">
                      Vos ({scenario.characterName})
                    </span>
                    <span className="font-mono tabular-nums text-xs font-semibold text-burgundy-700 dark:text-gold-400">
                      {item.evaluation.score}/100
                    </span>
                  </div>
                  <p className="text-velvet-950 dark:text-parchment-50">{item.userReply}</p>

                  <div className="mt-2.5 pt-2.5 border-t border-burgundy-200/60 dark:border-velvet-800 space-y-1 text-xs">
                    {item.evaluation.grammarNotesEs.map((n, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <p className="text-velvet-900 dark:text-parchment-100 font-medium">{n}</p>
                        <p className="hy text-burgundy-800 dark:text-gold-300">
                          {item.evaluation.grammarNotesHy[idx]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Current Active Turn OR Completion */}
        {currentTurn ? (
          <div className="space-y-4">
            <div className="p-4 sm:p-5 rounded-xl bg-gold-50/70 dark:bg-velvet-950 border border-gold-300/80 dark:border-gold-700/40 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-burgundy-800 dark:text-gold-400">
                  {scenario.partnerName} te dice (Turno {turnIndex + 1}/{scenario.turns.length}):
                </span>
                <button
                  type="button"
                  onClick={() => speakSpanish(currentTurn.partnerLineEs, 0.9)}
                  className="inline-flex items-center gap-1 font-semibold text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Escuchar
                </button>
              </div>
              <div className="text-base sm:text-lg font-editorial font-medium text-velvet-950 dark:text-parchment-50">
                <TransText
                  es={currentTurn.partnerLineEs}
                  hy={currentTurn.partnerLineHy}
                  block
                  forceShow={globalShowTranslation}
                  showIcon
                />
              </div>
            </div>

            {/* Guidance for student's turn */}
            <div className="text-sm text-velvet-800 dark:text-parchment-200 space-y-1">
              <p className="text-xs font-semibold text-velvet-800/65 dark:text-parchment-200/65">
                Tu objetivo en este turno (clic para ver en armenio):
              </p>
              <TransText
                es={currentTurn.situationEs}
                hy={currentTurn.situationHy}
                block
                forceShow={globalShowTranslation}
                showIcon
              />
              <p className="text-xs text-velvet-800/70 dark:text-parchment-200/70 pt-1">
                <span className="font-semibold">Ideas útiles:</span>{' '}
                {currentTurn.suggestedTopics.join(' · ')}
              </p>
            </div>

            {/* Input Box + Voice + Send */}
            <div className="space-y-2.5">
              <textarea
                rows={3}
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmitTurn();
                  }
                }}
                placeholder={`Respondé en español como ${scenario.characterName}...`}
                className="w-full p-3.5 text-sm rounded-xl bg-parchment-50 dark:bg-velvet-950 border border-parchment-300 dark:border-velvet-800 text-velvet-950 dark:text-parchment-50 focus:outline-none focus:border-burgundy-700 dark:focus:border-gold-400"
              />

              {voiceError && (
                <p className="text-xs text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  {voiceError}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSubmitTurn}
                    disabled={!userInput.trim()}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-burgundy-700 hover:bg-burgundy-600 disabled:opacity-45 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Enviar respuesta
                  </button>

                  {speechSupported && (
                    <button
                      type="button"
                      onClick={handleToggleMic}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                        isListening
                          ? 'bg-rose-600 border-rose-600 text-white'
                          : 'border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-950 text-velvet-900 dark:text-parchment-100 hover:bg-parchment-100 dark:hover:bg-velvet-800'
                      }`}
                    >
                      {isListening ? (
                        <>
                          <MicOff className="w-4 h-4" />
                          Detener voz
                        </>
                      ) : (
                        <>
                          <Mic className="w-4 h-4" />
                          Responder con voz
                        </>
                      )}
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowSample((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {showSample ? 'Ocultar ejemplo' : 'Ver ejemplo posible'}
                </button>
              </div>

              {showSample && (
                <div className="p-3.5 rounded-lg bg-parchment-100 dark:bg-velvet-950 text-xs space-y-1">
                  <p className="font-medium text-velvet-950 dark:text-parchment-50">
                    Ejemplo libre: «{currentTurn.sampleResponseEs}»
                  </p>
                  <p className="hy text-burgundy-800 dark:text-gold-300">
                    {currentTurn.sampleResponseHy}
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 text-center space-y-3">
            <CheckCircle2 className="w-8 h-8 text-emerald-700 dark:text-emerald-400 mx-auto" />
            <h4 className="text-lg font-editorial font-semibold text-velvet-950 dark:text-parchment-50">
              ¡Escena completada como {scenario.characterName}!
            </h4>
            <p className="hy text-sm text-emerald-900 dark:text-emerald-300">
              Հիանալի է։ Դու ավարտեցիր {scenario.characterName}-ի դերային տեսարանը։ Փորձիր նաև մյուս կերպարներին։
            </p>
            <button
              type="button"
              onClick={() => handleSelectCharacter(selectedCharId)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-burgundy-700 hover:bg-burgundy-600 text-white text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Repetir escena
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
