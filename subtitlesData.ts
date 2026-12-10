import { SubtitleItem, SubtitleVocabItem } from './types';
import { RawSubTuple, SUBTITLES_PART_1 } from './subtitlesPart1';
import { SUBTITLES_PART_2 } from './subtitlesPart2';
import { SUBTITLES_PART_3 } from './subtitlesPart3';
import { SUBTITLES_PART_4 } from './subtitlesPart4';

interface PhraseRule {
  pattern: RegExp;
  term: string;
  translation: string;
  note?: string;
  exampleEs?: string;
  exampleHy?: string;
}

const PHRASE_RULES: PhraseRule[] = [
  { pattern: /\bde golpe\b/i, term: 'de golpe', translation: 'հանկարծ, միանգամից', exampleEs: 'De golpe empezó a llover en Buenos Aires.', exampleHy: 'Բուենոս Այրեսում հանկարծ անձրև սկսվեց։' },
  { pattern: /\benamor[a-záéíóú]+/i, term: 'enamorarse de alguien', translation: 'սիրահարվել ինչ-որ մեկին', exampleEs: 'Ivo se está enamorando de Milagros.', exampleHy: 'Իվոն սիրահարվում է Միլագրոսին։' },
  { pattern: /\bmatar de risa\b/i, term: 'matar de risa', translation: 'ծիծաղից կոտորել', exampleEs: 'Mili siempre lo hace matar de risa.', exampleHy: 'Միլին միշտ նրան ծիծաղից կոտորում է։' },
  { pattern: /\bpavadas?\b/i, term: 'pavadas', translation: 'անհեթեթություններ, հիմարություններ', exampleEs: 'Dejá de decir pavadas.', exampleHy: 'Դադարիր անհեթեթություններ ասել։' },
  { pattern: /\bocurrente\b/i, term: 'ocurrente', translation: 'սրամիտ, հնարամիտ' },
  { pattern: /\btravies[ao]s?\b/i, term: 'travieso/a', translation: 'չարաճճի' },
  { pattern: /\brechazo\b/i, term: 'rechazo', translation: 'մերժում' },
  { pattern: /\bcruz[a-záéíóú]+ por la mente\b/i, term: 'cruzarse por la mente', translation: 'մտքով անցնել' },
  { pattern: /\bcaso cerrado\b/i, term: 'caso cerrado', translation: 'փակված հարց' },
  { pattern: /\bpretendiente\b/i, term: 'pretendiente', translation: 'երկրպագու, սիրահետող' },
  { pattern: /\bgast[a-záéíóú]+ el sueldo\b/i, term: 'gastarse el sueldo', translation: 'ամբողջ աշխատավարձը ծախսել' },
  { pattern: /\bplata prestada\b/i, term: 'pedir plata prestada', translation: 'պարտքով գումար խնդրել' },
  { pattern: /\bchanta\b/i, term: 'chanta', translation: 'անվստահելի, խաբեբա մարդ (արգ.)' },
  { pattern: /\blucas?\b/i, term: 'luca', translation: 'հազար պեսո (խոսակցական արգ.)' },
  { pattern: /\bmucama\b/i, term: 'mucama', translation: 'տնային սպասուհի' },
  { pattern: /\bsirvienta\b/i, term: 'sirvienta', translation: 'սպասուհի' },
  { pattern: /\bopon[a-záéíóú]+|opuso\b/i, term: 'oponerse a algo', translation: 'ինչ-որ բանի դեմ լինել' },
  { pattern: /\bhizo cargo|hacerse cargo\b/i, term: 'hacerse cargo de alguien', translation: 'ինչ-որ մեկի խնամքն իր վրա վերցնել' },
  { pattern: /\ben el fondo\b/i, term: 'en el fondo', translation: 'հոգու խորքում, իրականում' },
  { pattern: /\bpor interés\b/i, term: 'casarse por interés', translation: 'շահի համար ամուսնանալ' },
  { pattern: /\bda bola|dar bola\b/i, term: 'dar bola', translation: 'ուշադրություն դարձնել (արգ.)' },
  { pattern: /\bbolillas?\b/i, term: 'dar bolilla', translation: 'ուշադրություն դարձնել (արգ.)' },
  { pattern: /\bplomo\b/i, term: 'ser un plomo', translation: 'ձանձրալի կամ նյարդայնացնող լինել (արգ.)' },
  { pattern: /\balquiler\b/i, term: 'alquiler', translation: 'վարձակալություն' },
  { pattern: /\bobrero\b/i, term: 'obrero', translation: 'բանվոր' },
  { pattern: /\baprovech[a-záéíóú]+\b/i, term: 'aprovecharse de alguien', translation: 'օգտվել ինչ-որ մեկից' },
  { pattern: /\bculpa\b/i, term: 'tener la culpa', translation: 'մեղավոր լինել' },
  { pattern: /\besperanza\b/i, term: 'tener esperanza', translation: 'հույս ունենալ' },
  { pattern: /\bde emoción\b/i, term: 'de emoción', translation: 'հուզմունքից' },
  { pattern: /\bherencia\b/i, term: 'herencia', translation: 'ժառանգություն' },
  { pattern: /\bno tenés un peso\b/i, term: 'no tener un peso', translation: 'ոչ մի կոպեկ չունենալ' },
  { pattern: /\bderecho a\b/i, term: 'tener derecho a', translation: 'իրավունք ունենալ' },
  { pattern: /\bpor adelantado\b/i, term: 'por adelantado', translation: 'կանխավճարով, նախապես' },
  { pattern: /\bde humor\b/i, term: 'estar de humor', translation: 'տրամադրություն ունենալ' },
  { pattern: /\bdecepcion[a-záéíóú]+\b/i, term: 'decepcionar', translation: 'հիասթափեցնել' },
  { pattern: /\bhecho caso|hacer caso\b/i, term: 'hacer caso', translation: 'լսել, խորհուրդը հաշվի առնել' },
  { pattern: /\ba pie de página\b/i, term: 'a pie de página', translation: 'էջի ներքևի հատվածում' },
  { pattern: /\bde lo contrario\b/i, term: 'de lo contrario', translation: 'հակառակ դեպքում' },
  { pattern: /\bsolventar\b/i, term: 'solventar los gastos', translation: 'հոգալ ծախսերը' },
  { pattern: /\brevancha\b/i, term: 'revancha', translation: 'պատասխան հանդիպում' },
  { pattern: /\bfallar\b/i, term: 'fallarle a alguien', translation: 'ինչ-որ մեկին հուսախաբ անել' },
  { pattern: /\bes más\b/i, term: 'es más', translation: 'ավելին, դեռ ավելին' },
  { pattern: /\bcomo si\b/i, term: 'como si + subjuntivo', translation: 'կարծես թե' },
  { pattern: /\ba no ser que\b/i, term: 'a no ser que', translation: 'եթե միայն չ...' },
  { pattern: /\bno tiene por qué\b/i, term: 'no tiene por qué', translation: 'չարժի / պարտավոր չէ' },
  { pattern: /\bconvento\b/i, term: 'convento', translation: 'մենաստան' },
  { pattern: /\bpartido\b/i, term: 'partido', translation: 'խաղ, հանդիպում' },
  { pattern: /\bplata\b/i, term: 'plata', translation: 'փող, գումար (արգ.)' },
  { pattern: /\bguita\b/i, term: 'guita', translation: 'փող (արգ. ժարգոն)' },
  { pattern: /\bdeuda\b/i, term: 'deuda', translation: 'պարտք' },
  { pattern: /\bsueldo\b/i, term: 'sueldo', translation: 'աշխատավարձ' },
  { pattern: /\bpatrón\b/i, term: 'patrón', translation: 'տանտեր, գործատու' },
  { pattern: /\bdoña\b/i, term: 'la Doña', translation: 'տիկինը (Անխելիկայի մականունը)' },
  { pattern: /\bviuda\b/i, term: 'viuda', translation: 'այրի' },
  { pattern: /\bjuicio\b/i, term: 'juicio', translation: 'դատ, դատավարություն' },
  { pattern: /\btribunales\b/i, term: 'tribunales', translation: 'դատարաններ' },
  { pattern: /\barquero\b/i, term: 'arquero', translation: 'դարպասապահ (արգ.)' },
  { pattern: /\bhincha\b/i, term: 'hincha', translation: 'երկրպագու (արգ.)' },
  { pattern: /\bmangos\b/i, term: 'mangos', translation: 'պեսո, փող (արգ. ժարգոն)' },
  { pattern: /\bchupamedias\b/i, term: 'chupamedias', translation: 'քծնող (արգ. ժարգոն)' },
  { pattern: /\bcaradura\b/i, term: 'caradura', translation: 'անամոթ, լկտի' },
  { pattern: /\bvos\b|\bsos\b|\btenés\b|\bquerés\b|\bpodés\b|\bsabés\b|\bentendés\b|\bmirá\b|\bandá\b|\bandate\b|\bvení\b|\bdecime\b|\bdejame\b|\bcontestame\b|\bjugás\b/i, term: 'voseo argentino', translation: 'արգենտինական դիմելաձև («vos»)' },
];

function getChapterIdForTime(t: number): number {
  if (t <= 199) return 1;
  if (t <= 360) return 2;
  if (t <= 447) return 3;
  if (t <= 614) return 4;
  if (t <= 715) return 5;
  if (t <= 945) return 6;
  if (t <= 1054) return 7;
  if (t <= 1156) return 8;
  if (t <= 1405) return 9;
  if (t <= 1517) return 10;
  if (t <= 1646) return 11;
  if (t <= 1724) return 12;
  if (t <= 1870) return 13;
  if (t <= 2093) return 14;
  if (t <= 2305) return 15;
  return 16;
}

function inferGrammarNote(spanish: string, category: SubtitleItem['category']): string {
  if (category === 'music') {
    return 'Երաժշտական հատված սերիալից։ Երգի տեքստերում հաճախ կիրառվում են փոխաբերական արտահայտություններ և ստորադասական եղանակ (Subjuntivo)։';
  }
  if (category === 'technical') {
    return 'Տեխնիկական գրառում բնօրինակ ենթագրերից՝ դասախոսական բովանդակության մաս չէ։';
  }
  if (category === 'pause') {
    return 'Տեսարանի անցում կամ դրամատիկ դադար։';
  }
  if (category === 'unclear') {
    return 'Ավտոմատ սուբտիտրում այս կարճ հատվածը հստակ չի լսվում կամ արտահայտում է զգացմունքային բացականչություն։';
  }

  const s = spanish.toLowerCase();
  if (/\b(vos|sos|tenés|querés|podés|sabés|entendés|mirá|andá|andate|vení|decime|dejame|contestame|jugás|hacés|decís|pensás|trabajás|comés|salí|calmate)\b/.test(s)) {
    return 'Արգենտինական voseo ձև (Բուենոս Այրեսի խոսակցական իսպաներեն)՝ ներկա ժամանակում կամ հրամայականում շեշտը տեղափոխվում է վերջին վանկ։';
  }
  if (/\bcomo si\b/.test(s)) {
    return '«Como si + Imperfecto / Pluscuamperfecto de subjuntivo»՝ անիրական համեմատություն («կարծես թե»)։';
  }
  if (/\bhubiera|hubiese\b/.test(s)) {
    return 'Pretérito pluscuamperfecto de subjuntivo՝ անցյալում չիրականացած պայման կամ ենթադրություն։';
  }
  if (/\b(voy a|vas a|va a|vamos a|van a)\s+[a-záéíóú]+r\b/.test(s)) {
    return '«Ir a + infinitivo»՝ մոտ ապագա կամ հաստատուն մտադրություն։';
  }
  if (/\b(tengo|tenés|tiene|tenemos|tienen|tuve|tenía|tener)\s+que\b/.test(s)) {
    return '«Tener que + infinitivo»՝ անձնական անհրաժեշտություն կամ պարտավորություն։';
  }
  if (/\b(seguir|seguís|sigo|sigue)\s+[a-záéíóú]+(ando|iendo)\b/.test(s)) {
    return '«Seguir + gerundio»՝ գործողության շարունակականություն։';
  }
  if (/\bpara que\b/.test(s)) {
    return '«Para que + Subjuntivo»՝ նպատակի երկրորդական նախադասություն։';
  }
  if (/\b(estaba|tenía|quería|podía|sabía|era|venía|sufría|decía|pensaba)\b/.test(s)) {
    return 'Pretérito imperfecto՝ անցյալում նկարագրություն, սովորույթ կամ տևական վիճակ։';
  }
  if (/\b(he|has|ha|hemos|han)\s+[a-záéíóú]+(ado|ido|dicho|hecho|visto|puesto|escrito|muerto)\b/.test(s)) {
    return 'Pretérito perfecto compuesto՝ ներկայի հետ կապված անցյալ գործողություն։';
  }
  if (/\b(fuiste|fue|hizo|dijo|contó|murió|llegué|mató|llamó|encontré|gasté|opuso|mintió)\b/.test(s)) {
    return 'Pretérito indefinido՝ ավարտված և կոնկրետ անցյալ գործողություն։';
  }
  if (/\bno\s+(me|te|se|le|la|lo)?\s*[a-záéíóú]+(es|as|a|e)\b/.test(s) && s.includes('!')) {
    return 'Ժխտական հրամայական եղանակ՝ կազմվում է Presente de subjuntivo-ով։';
  }
  if (s.startsWith('¿')) {
    return 'Հարցական նախադասություն խոսակցական արգենտինական հնչերանգով։ Իսպաներենում պարտադիր է բացվող «¿» նշանը։';
  }
  return 'Բնական արգենտինական խոսակցական արտահայտություն 25-րդ սերիայի երկխոսությունից։';
}

function buildSubtitles(): SubtitleItem[] {
  const rawAll: RawSubTuple[] = [
    ...SUBTITLES_PART_1,
    ...SUBTITLES_PART_2,
    ...SUBTITLES_PART_3,
    ...SUBTITLES_PART_4,
  ];

  // Handle duplicate timestamps smoothly by spacing them by 0.8s increments
  const adjustedStarts: number[] = [];
  for (let i = 0; i < rawAll.length; i++) {
    let st = rawAll[i][0];
    if (i > 0 && st <= adjustedStarts[i - 1]) {
      st = Number((adjustedStarts[i - 1] + 0.85).toFixed(2));
    }
    adjustedStarts.push(st);
  }

  return rawAll.map((tuple, idx) => {
    const [rawTime, spanish, armenian, category, speaker, literal, customGrammar, exEs, exHy] = tuple;
    const startTime = adjustedStarts[idx];
    const nextStart = idx < adjustedStarts.length - 1 ? adjustedStarts[idx + 1] : rawTime + 6;
    const maxWindow = category === 'music' ? 12 : 7;
    const endTime = Number(Math.max(startTime + 0.8, Math.min(nextStart, startTime + maxWindow)).toFixed(2));

    const vocab: SubtitleVocabItem[] = [];
    let matchedExample: { es: string; hy: string } | undefined =
      exEs && exHy ? { es: exEs, hy: exHy } : undefined;

    if (category === 'dialogue') {
      for (const rule of PHRASE_RULES) {
        if (rule.pattern.test(spanish)) {
          vocab.push({ term: rule.term, translation: rule.translation, note: rule.note });
          if (!matchedExample && rule.exampleEs && rule.exampleHy) {
            matchedExample = { es: rule.exampleEs, hy: rule.exampleHy };
          }
          if (vocab.length >= 4) break;
        }
      }
    }

    return {
      id: idx + 1,
      startTime,
      endTime,
      spanish,
      armenian,
      literal,
      vocabulary: vocab,
      grammar: customGrammar || inferGrammarNote(spanish, category),
      example: matchedExample,
      category,
      speaker,
      chapterId: getChapterIdForTime(rawTime),
    };
  });
}

export const SUBTITLES: SubtitleItem[] = buildSubtitles();
