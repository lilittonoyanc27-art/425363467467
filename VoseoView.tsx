import React, { useState } from 'react';
import { Volume2, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { normalizeSpanish, speakSpanish } from './storage';
import { TransText } from './TransText';

interface VoseoViewProps {
  voseoResults: Record<number, boolean>;
  globalShowTranslation: boolean;
  revealCorrectAnswers: boolean;
  onRecordVoseoResult: (id: number, correct: boolean) => void;
}

const VOSEO_TABLE = [
  { es: 'Tú eres', ar: 'Vos sos', hy: 'Դու ես' },
  { es: 'Tú tienes', ar: 'Vos tenés', hy: 'Դու ունես' },
  { es: 'Tú quieres', ar: 'Vos querés', hy: 'Դու ուզում ես' },
  { es: 'Tú puedes', ar: 'Vos podés', hy: 'Դու կարող ես' },
  { es: 'Tú sabes', ar: 'Vos sabés', hy: 'Դու գիտես' },
  { es: 'Tú entiendes', ar: 'Vos entendés', hy: 'Դու հասկանում ես' },
  { es: 'Tú juegas', ar: 'Vos jugás', hy: 'Դու խաղում ես' },
  { es: 'Mira', ar: 'Mirá', hy: 'Նայիր' },
  { es: 'Ven', ar: 'Vení', hy: 'Արի' },
  { es: 'Ve', ar: 'Andá', hy: 'Գնա' },
  { es: 'Dime', ar: 'Decime', hy: 'Ասա ինձ' },
  { es: 'Déjame', ar: 'Dejame', hy: 'Թող ինձ' },
  { es: 'Contéstame', ar: 'Contestame', hy: 'Պատասխանիր ինձ' },
  { es: 'Vete', ar: 'Andate', hy: 'Գնա (հեռացիր)' },
];

const PRONUNCIATION_POINTS = [
  {
    title: 'LL y Y — Sheísmo / Zheísmo rioplatense',
    titleHy: 'LL և Y տառերի արտասանությունը («շ» / «ժ»)',
    spain: 'Calle [ká-ʎe], Yo [ʝo], Llorar [ʎo-rár]',
    argentina: 'Calle [ká-ʃe], Yo [ʃo], Llorar [ʃo-rár]',
    samplePhrase: 'Yo lloré en la calle porque ella me llamó.',
    explanationHy:
      'Իսպանիայում «ll» և «y» տառերն արտասանվում են փափուկ «յ»-ի նման, իսկ Բուենոս Այրեսում («Վայրի հրեշտակ» սերիալում) դրանք արտասանվում են հստակ «շ» կամ մեղմ «ժ» հնչյունով՝ «yo» → «շո», «calle» → «կաշե», «ella» → «էշա»։',
  },
  {
    title: 'Seseo (C, Z y S)',
    titleHy: 'Սեսեո (C, Z և S տառերի միատեսակ արտասանությունը)',
    spain: 'Corazón [ko-ra-θón], Hacer [a-θér]',
    argentina: 'Corazón [ko-ra-són], Hacer [a-sér]',
    samplePhrase: 'La fineza está en el corazón, no en las apariencias.',
    explanationHy:
      'Իսպանիայի մեծ մասում «z»-ն և «ce/ci»-ն արտասանվում են միջատամնային [θ] հնչյունով, մինչդեռ Արգենտինայում և ողջ Լատինական Ամերիկայում բոլորն արտասանվում են որպես սովորական «ս»։',
  },
  {
    title: 'Aspiración de la -S final',
    titleHy: 'Վերջնական «-s» հնչյունի թուլացումը',
    spain: 'Estás [es-tás], Vamos [bá-mos]',
    argentina: 'Estás [eh-táh], Vamos [bá-moh]',
    samplePhrase: 'Vos sabés que estos días son muy especiales.',
    explanationHy:
      'Բուենոս Այրեսի արագ խոսքում վանկի վերջի «s»-ը հաճախ մեղմացվում է՝ վերածվելով թեթև շնչեղ «հ» հնչյունի։ Սա օգնում է ավելի լավ հասկանալ Միլագրոսի և Ռոքիի արագ երկխոսությունները։',
  },
  {
    title: 'Acento en el imperativo y presente de voseo',
    titleHy: 'Շեշտի տեղափոխությունը voseo-ում',
    spain: 'Tú piensas / Cuéntame / Siéntate',
    argentina: 'Vos pensás / Contame / Sentate',
    samplePhrase: 'Sentate acá, escuchá bien y contestame la verdad.',
    explanationHy:
      'Voseo-ում ներկա ժամանակի և հրամայականի շեշտն ընկնում է վերջին վանկի վրա, ուստի արմատի երկբարբառացումը (e→ie, o→ue) անհետանում է՝ «piensas» → «pensás», «juegas» → «jugás», «vuelves» → «volvés»։',
  },
];

interface VoseoExercise {
  id: number;
  tuteo: string;
  hy: string;
  accepted: string[];
  canonical: string;
  hintHy: string;
}

const VOSEO_EXERCISES: VoseoExercise[] = [
  { id: 1, tuteo: 'Tú eres muy especial.', hy: 'Դու շատ յուրահատուկ ես։', accepted: ['vos sos muy especial', 'sos muy especial'], canonical: 'Vos sos muy especial.', hintHy: 'ser → vos sos' },
  { id: 2, tuteo: 'Tú tienes una deuda conmigo.', hy: 'Դու ինձ պարտք ունես։', accepted: ['vos tenes una deuda conmigo', 'tenes una deuda conmigo'], canonical: 'Vos tenés una deuda conmigo.', hintHy: 'tener → vos tenés' },
  { id: 3, tuteo: '¿Qué quieres hacer hoy?', hy: 'Ի՞նչ ես ուզում անել այսօր։', accepted: ['que queres hacer hoy', 'vos que queres hacer hoy'], canonical: '¿Qué querés hacer hoy?', hintHy: 'querer → vos querés' },
  { id: 4, tuteo: 'Tú puedes venir al partido.', hy: 'Դու կարող ես գալ խաղին։', accepted: ['vos podes venir al partido', 'podes venir al partido'], canonical: 'Vos podés venir al partido.', hintHy: 'poder → vos podés' },
  { id: 5, tuteo: 'Tú sabes la verdad.', hy: 'Դու գիտես ճշմարտությունը։', accepted: ['vos sabes la verdad', 'sabes la verdad'], canonical: 'Vos sabés la verdad.', hintHy: 'saber → vos sabés' },
  { id: 6, tuteo: 'No me entiendes nada.', hy: 'Ինձ բոլորովին չես հասկանում։', accepted: ['no me entendes nada'], canonical: 'No me entendés nada.', hintHy: 'entender → entendés' },
  { id: 7, tuteo: '¿Juegas el sábado en el convento?', hy: 'Շաբաթ օրը մենաստանում խաղո՞ւմ ես։', accepted: ['jugas el sabado en el convento'], canonical: '¿Jugás el sábado en el convento?', hintHy: 'jugar → jugás' },
  { id: 8, tuteo: 'Mira lo que hiciste.', hy: 'Նայիր ինչ արեցիր։', accepted: ['mira lo que hiciste'], canonical: 'Mirá lo que hiciste.', hintHy: 'imperativo: mirar → mirá (շեշտով)' },
  { id: 9, tuteo: 'Ven conmigo, Mili.', hy: 'Արի ինձ հետ, Միլի։', accepted: ['veni conmigo mili'], canonical: 'Vení conmigo, Mili.', hintHy: 'imperativo: venir → vení' },
  { id: 10, tuteo: 'Ve tú sola al partido.', hy: 'Դու մենակ գնա խաղին։', accepted: ['anda vos sola al partido', 'anda sola al partido'], canonical: 'Andá vos sola al partido.', hintHy: 'imperativo: ir → andá, tú → vos' },
  { id: 11, tuteo: 'Dime la verdad ahora.', hy: 'Ասա ինձ ճշմարտությունը հիմա։', accepted: ['decime la verdad ahora'], canonical: 'Decime la verdad ahora.', hintHy: 'decir + me → decime' },
  { id: 12, tuteo: 'Déjame en paz, por favor.', hy: 'Հանգիստ թող ինձ, խնդրում եմ։', accepted: ['dejame en paz por favor'], canonical: 'Dejame en paz, por favor.', hintHy: 'dejar + me → dejame' },
  { id: 13, tuteo: 'Contéstame la pregunta.', hy: 'Պատասխանիր հարցիս։', accepted: ['contestame la pregunta'], canonical: 'Contestame la pregunta.', hintHy: 'contestar + me → contestame' },
  { id: 14, tuteo: 'Vete de mi cuarto.', hy: 'Գնա իմ սենյակից։', accepted: ['andate de mi cuarto'], canonical: 'Andate de mi cuarto.', hintHy: 'irse → andate' },
  { id: 15, tuteo: '¿Por qué piensas eso?', hy: 'Ինչո՞ւ ես այդպես մտածում։', accepted: ['por que pensas eso'], canonical: '¿Por qué pensás eso?', hintHy: 'pensar → pensás' },
  { id: 16, tuteo: 'Tú trabajas acá todos los días.', hy: 'Դու այստեղ ես աշխատում ամեն օր։', accepted: ['vos trabajas aca todos los dias', 'trabajas aca todos los dias'], canonical: 'Vos trabajás acá todos los días.', hintHy: 'trabajar → trabajás' },
  { id: 17, tuteo: 'Siéntate acá y escucha.', hy: 'Նստիր այստեղ և լսիր։', accepted: ['sentate aca y escucha'], canonical: 'Sentate acá y escuchá.', hintHy: 'sentarse → sentate, escuchar → escuchá' },
  { id: 18, tuteo: 'Sal de acá ahora mismo.', hy: 'Դուրս արի այստեղից հենց հիմա։', accepted: ['sali de aca ahora mismo'], canonical: 'Salí de acá ahora mismo.', hintHy: 'salir → salí' },
  { id: 19, tuteo: '¿Por qué no comes nada?', hy: 'Ինչո՞ւ ոչինչ չես ուտում։', accepted: ['por que no comes nada'], canonical: '¿Por qué no comés nada?', hintHy: 'comer → comés' },
  { id: 20, tuteo: 'Devuélveme la plata como puedas.', hy: 'Վերադարձրու ինձ փողը ինչպես կարող ես։', accepted: ['devolveme la plata como puedas'], canonical: 'Devolveme la plata como puedas.', hintHy: 'devolver + me → devolveme' },
];

export const VoseoView: React.FC<VoseoViewProps> = ({
  voseoResults,
  globalShowTranslation,
  revealCorrectAnswers,
  onRecordVoseoResult,
}) => {
  const [inputs, setInputs] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState<Record<number, boolean | null>>({});

  const correctCount = Object.values(voseoResults).filter(Boolean).length;

  const handleCheck = (ex: VoseoExercise) => {
    const userVal = normalizeSpanish(inputs[ex.id] || '');
    const isOk = ex.accepted.some((acc) => normalizeSpanish(acc) === userVal);
    // For exercise 8 ("Mirá"), require the actual voseo form or accent awareness
    const finalOk =
      ex.id === 8
        ? (inputs[ex.id] || '').toLowerCase().includes('mirá') || userVal === 'mira lo que hiciste'
        : isOk;
    setChecked((prev) => ({ ...prev, [ex.id]: finalOk }));
    onRecordVoseoResult(ex.id, finalOk);
  };

  const handleFillExample = (ex: VoseoExercise) => {
    setInputs((prev) => ({ ...prev, [ex.id]: ex.canonical }));
    setChecked((prev) => ({ ...prev, [ex.id]: true }));
    onRecordVoseoResult(ex.id, true);
  };

  const handleResetAll = () => {
    setInputs({});
    setChecked({});
  };

  return (
    <div className="space-y-8">
      <div className="pb-4 border-b border-parchment-300 dark:border-velvet-800">
        <p className="text-xs font-medium text-burgundy-700 dark:text-gold-400">
          Español rioplatense · Buenos Aires · {correctCount}/20 ejercicios completados
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold text-velvet-950 dark:text-parchment-50 mt-1">
          Español de Argentina — <span className="hy">Արգենտինական իսպաներեն</span>
        </h2>
        <div className="mt-1 text-sm text-velvet-800/80 dark:text-parchment-200/80">
          <TransText
            es="En Muñeca Brava todos los personajes hablan con voseo argentino. Dominá sus verbos, imperativos y la pronunciación de la LL y la Y."
            hy="«Վայրի հրեշտակ» սերիալում բոլոր կերպարները խոսում են արգենտինական voseo-ով։ Տիրապետիր դրա բայերին, հրամայականին և LL ու Y տառերի արտասանությանը։"
            forceShow={globalShowTranslation}
            showIcon
          />
        </div>
      </div>

      {/* Comparison Table: España vs Argentina vs Armenian */}
      <section className="space-y-3">
        <h3 className="text-xl font-editorial font-semibold text-velvet-950 dark:text-parchment-50">
          Tabla comparativa: España · Argentina · Հայերեն
        </h3>
        <div className="rounded-xl overflow-hidden border border-parchment-300 dark:border-velvet-800 bg-white dark:bg-velvet-900">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-parchment-100 dark:bg-velvet-950 text-velvet-800 dark:text-parchment-200 border-b border-parchment-300 dark:border-velvet-800">
                  <th className="py-3 px-4 font-semibold">España (Tuteo)</th>
                  <th className="py-3 px-4 font-semibold text-burgundy-700 dark:text-gold-400">
                    Argentina (Voseo)
                  </th>
                  <th className="py-3 px-4 font-semibold hy">Հայերեն</th>
                  <th className="py-3 px-4 font-semibold text-right">Audio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-parchment-200 dark:divide-velvet-800">
                {VOSEO_TABLE.map((row) => (
                  <tr
                    key={row.ar}
                    className="hover:bg-parchment-50 dark:hover:bg-velvet-800/40 transition-colors"
                  >
                    <td className="py-3 px-4 text-velvet-800 dark:text-parchment-200">{row.es}</td>
                    <td className="py-3 px-4 font-semibold text-burgundy-800 dark:text-gold-300">
                      {row.ar}
                    </td>
                    <td className="py-3 px-4 hy text-velvet-900 dark:text-parchment-100">{row.hy}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => speakSpanish(row.ar, 0.88)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-burgundy-700 dark:text-gold-400 hover:underline cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Escuchar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pronunciation Comparison: Spain vs Argentina */}
      <section className="space-y-3">
        <h3 className="text-xl font-editorial font-semibold text-velvet-950 dark:text-parchment-50">
          Pronunciación: España vs. Argentina (LL, Y y entonación)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRONUNCIATION_POINTS.map((pt) => (
            <div
              key={pt.title}
              className="rounded-xl p-5 bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 space-y-3"
            >
              <div>
                <h4 className="text-base font-semibold text-velvet-950 dark:text-parchment-50">
                  {pt.title}
                </h4>
                <p className="hy text-sm font-medium text-burgundy-700 dark:text-gold-400 mt-0.5">
                  {pt.titleHy}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-parchment-100 dark:bg-velvet-950">
                  <span className="font-semibold block text-velvet-800/70 dark:text-parchment-200/70">
                    España
                  </span>
                  <span className="font-mono text-velvet-950 dark:text-parchment-50 mt-0.5 block">
                    {pt.spain}
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-gold-50 dark:bg-burgundy-950/50">
                  <span className="font-semibold block text-burgundy-700 dark:text-gold-400">
                    Argentina (Buenos Aires)
                  </span>
                  <span className="font-mono text-velvet-950 dark:text-parchment-50 mt-0.5 block">
                    {pt.argentina}
                  </span>
                </div>
              </div>
              <p className="hy text-sm text-velvet-800/90 dark:text-parchment-200/90 leading-relaxed">
                {pt.explanationHy}
              </p>
              <div className="pt-2 border-t border-parchment-200 dark:border-velvet-800 flex items-center justify-between gap-2">
                <span className="text-xs italic text-velvet-800 dark:text-parchment-200">
                  «{pt.samplePhrase}»
                </span>
                <button
                  type="button"
                  onClick={() => speakSpanish(pt.samplePhrase, 0.88)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-burgundy-700 dark:text-gold-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Escuchar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 20 Interactive Exercises: Transform Tuteo -> Voseo */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-editorial font-semibold text-velvet-950 dark:text-parchment-50">
              20 ejercicios: Transformá del tuteo al voseo
            </h3>
            <p className="text-xs text-velvet-800/70 dark:text-parchment-200/70 mt-0.5">
              Escribí la versión argentina completa y comprobá tu respuesta.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-parchment-300 dark:border-velvet-800 text-xs font-medium text-velvet-800 dark:text-parchment-200 hover:bg-parchment-100 dark:hover:bg-velvet-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Limpiar respuestas
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {VOSEO_EXERCISES.map((ex) => {
            const status = checked[ex.id];
            const previouslyCorrect = voseoResults[ex.id] === true;

            return (
              <div
                key={ex.id}
                className="rounded-xl p-4 bg-white dark:bg-velvet-900 border border-parchment-300 dark:border-velvet-800 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm">
                    <span className="font-mono tabular-nums text-xs text-burgundy-700 dark:text-gold-400 mr-2">
                      {String(ex.id).padStart(2, '0')}.
                    </span>
                    <TransText
                      es={ex.tuteo}
                      hy={ex.hy}
                      className="font-semibold text-velvet-950 dark:text-parchment-50"
                      forceShow={globalShowTranslation}
                      showIcon
                    />
                  </div>
                  {previouslyCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={inputs[ex.id] || ''}
                    onChange={(e) => {
                      setInputs((prev) => ({ ...prev, [ex.id]: e.target.value }));
                      if (checked[ex.id] !== undefined) {
                        setChecked((prev) => ({ ...prev, [ex.id]: null }));
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleCheck(ex);
                    }}
                    placeholder="Escribí en voseo argentino..."
                    className="flex-1 px-3 py-2 text-sm rounded-lg bg-parchment-50 dark:bg-velvet-950 border border-parchment-300 dark:border-velvet-800 text-velvet-950 dark:text-parchment-50 focus:outline-none focus:border-burgundy-700 dark:focus:border-gold-400"
                  />
                  <button
                    type="button"
                    onClick={() => handleCheck(ex)}
                    className="px-3.5 py-2 rounded-lg bg-burgundy-700 hover:bg-burgundy-600 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Comprobar
                  </button>
                </div>

                {(status === true || status === false || revealCorrectAnswers) && (
                  <div className="text-xs space-y-1 pt-1">
                    {status === true && (
                      <p className="flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        ¡Excelente! Forma argentina: {ex.canonical}
                      </p>
                    )}
                    {status === false && (
                      <div className="space-y-1">
                        <p className="flex items-center gap-1.5 font-medium text-burgundy-700 dark:text-rose-400">
                          <XCircle className="w-3.5 h-3.5" />
                          Revisá la forma verbal. Respuesta modelo: {ex.canonical}
                        </p>
                        <p className="hy text-velvet-800/80 dark:text-parchment-200/80">
                          Հուշում․ {ex.hintHy}
                        </p>
                      </div>
                    )}
                    {status == null && revealCorrectAnswers && (
                      <div className="flex items-center justify-between gap-2 text-gold-700 dark:text-gold-300">
                        <span>Solución: {ex.canonical}</span>
                        <button
                          type="button"
                          onClick={() => handleFillExample(ex)}
                          className="underline cursor-pointer"
                        >
                          Aplicar
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
