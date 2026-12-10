import { GrammarTopic } from './types';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'preterito-indefinido',
    title: 'Pretérito indefinido',
    titleHy: 'Անցյալ կատարյալ (պարզ անցյալ)',
    level: 'A2',
    summaryHy:
      'Օգտագործվում է անցյալում ավարտված, կոնկրետ ժամանակի հետ կապված գործողություններ նկարագրելու համար։',
    rulesHy: [
      'Նկարագրում է մեկանգամյա և ավարտված գործողություն անցյալում։',
      '«Ir» և «ser» բայերն ունեն նույն անկանոն ձևերը՝ fui, fuiste, fue, fuimos, fueron։',
      'Արգենտինական իսպաներենում «vos» դերանվան հետ օգտագործվում է նույն ձևը, ինչ «tú»-ի հետ (fuiste, viajaste)։',
    ],
    tableHeaders: ['Persona', '-AR (viajar)', '-ER/-IR (vivir)', 'Ir / Ser'],
    tableRows: [
      ['Yo', 'viajé', 'viví', 'fui'],
      ['Vos / Tú', 'viajaste', 'viviste', 'fuiste'],
      ['Él / Ella / Usted', 'viajó', 'vivió', 'fue'],
      ['Nosotros', 'viajamos', 'vivimos', 'fuimos'],
      ['Ellos / Ustedes', 'viajaron', 'vivieron', 'fueron'],
    ],
    episodeExample: {
      es: 'Fuiste al convento a jugar un partido.',
      hy: 'Դու գնացիր մենաստան՝ ֆուտբոլ խաղալու։',
      timeSec: 1,
      timeLabel: '00:01',
    },
    moreExamples: [
      { es: 'Mi madre fue sirvienta.', hy: 'Իմ մայրը սպասուհի է եղել։' },
      { es: 'Murió un obrero en la obra de Núñez.', hy: 'Նունյեսի շինհրապարակում բանվոր մահացավ։' },
    ],
    practice: [
      {
        questionEs: 'Ayer Ivo ______ al convento con regalos para los chicos.',
        questionHy: 'Երեկ Իվոն նվերներով գնաց մենաստան՝ երեխաների մոտ։',
        options: ['iba', 'fue', 'ha ido', 'vaya'],
        correctIndex: 1,
        explanationHy: 'Կոնկրետ ավարտված անցյալ գործողության համար («ayer») ընտրում ենք Pretérito indefinido՝ «fue»։',
      },
      {
        questionEs: 'Rocky ______ todo su sueldo antes de pagarle a Damián.',
        questionHy: 'Ռոքին ծախսեց իր ամբողջ աշխատավարձը Դամիանին վճարելուց առաջ։',
        options: ['se gastó', 'se gastaba', 'se gasta', 'se gastará'],
        correctIndex: 0,
        explanationHy: 'Ավարտված փաստ է անցյալում՝ «se gastó»։',
      },
    ],
  },
  {
    id: 'preterito-imperfecto',
    title: 'Pretérito imperfecto',
    titleHy: 'Անցյալ անկատար',
    level: 'A2',
    summaryHy:
      'Օգտագործվում է անցյալում երկարատև վիճակներ, զգացմունքներ, սովորույթներ և իրավիճակի ֆոն նկարագրելու համար։',
    rulesHy: [
      'Արտահայտում է անցյալի զգացմունքներ ու վիճակներ (estaba enamorada, tenía miedo)։',
      'Արտահայտում է անցյալում կրկնվող գործողություններ (me gritaba, casi nunca venía)։',
      'Միայն երեք անկանոն բայ կա՝ ser (era), ir (iba), ver (veía)։',
    ],
    tableHeaders: ['Persona', '-AR (estar)', '-ER/-IR (querer)', 'Ser'],
    tableRows: [
      ['Yo', 'estaba', 'quería', 'era'],
      ['Vos / Tú', 'estabas', 'querías', 'eras'],
      ['Él / Ella', 'estaba', 'quería', 'era'],
      ['Nosotros', 'estábamos', 'queríamos', 'éramos'],
      ['Ellos', 'estaban', 'querían', 'eran'],
    ],
    episodeExample: {
      es: 'Yo estaba enamorada.',
      hy: 'Ես սիրահարված էի։',
      timeSec: 896,
      timeLabel: '14:56',
    },
    moreExamples: [
      { es: 'Estaban los chicos pobres en el convento.', hy: 'Այնտեղ աղքատ երեխաներն էին։' },
      { es: 'Mi madre sufría mucho cuando la discriminaban.', hy: 'Մայրս շատ էր տառապում, երբ նրան խտրականության էին ենթարկում։' },
    ],
    practice: [
      {
        questionEs: 'Cuando Angélica se casó, ella ______ muy enamorada.',
        questionHy: 'Երբ Անխելիկան ամուսնացավ, նա շատ սիրահարված էր։',
        options: ['estuvo', 'estaba', 'está', 'estará'],
        correctIndex: 1,
        explanationHy: 'Անցյալի երկարատև զգացմունքային վիճակը արտահայտվում է Pretérito imperfecto-ով՝ «estaba»։',
      },
      {
        questionEs: 'El marido de Angélica casi nunca ______ por la casa.',
        questionHy: 'Անխելիկայի ամուսինը գրեթե երբեք տուն չէր գալիս։',
        options: ['vino', 'venía', 'vendrá', 'venga'],
        correctIndex: 1,
        explanationHy: 'Անցյալում կրկնվող սովորույթ («casi nunca») → «venía»։',
      },
    ],
  },
  {
    id: 'preterito-perfecto',
    title: 'Pretérito perfecto',
    titleHy: 'Անցյալ վաղակատար (ներկայի հետ կապված)',
    level: 'B1',
    summaryHy:
      'Կազմվում է «haber» (ներկա) + participio կառույցով՝ ցույց տալու համար անցյալ գործողություն, որի ազդեցությունը շարունակվում է ներկայում։',
    rulesHy: [
      'Կառուցվածքը՝ he / has / ha / hemos / han + participio (-ado / -ido)։',
      '«He estado + gerundio» ձևը շեշտում է մինչ ներկա պահը տևած գործողությունը։',
      'Արգենտինայում հազվադեպ է օգտագործվում առօրյայում, բայց Անխելիկայի պես կիրթ կերպարները կիրառում են հուզական կամ կապակցված անցյալի համար։',
    ],
    tableHeaders: ['Persona', 'Haber', 'Participio', 'Ejemplo'],
    tableRows: [
      ['Yo', 'he', 'hablado', 'he estado hablando'],
      ['Tú / Vos', 'has', 'dicho', 'has dicho la verdad'],
      ['Él / Ella', 'ha', 'pasado', 'nada ha pasado'],
      ['Nosotros', 'hemos', 'visto', 'hemos visto todo'],
      ['Ellos', 'han', 'hecho', 'han hecho mucho'],
    ],
    episodeExample: {
      es: 'He estado hablando de cosas que me tocan muy hondo.',
      hy: 'Ես խոսել եմ այնպիսի բաների մասին, որոնք ինձ խորապես հուզում են։',
      timeSec: 1207,
      timeLabel: '20:07',
    },
    moreExamples: [
      { es: 'Su llanto es señal de que nada ha pasado.', hy: 'Նրա լացը նշան է, որ ոչինչ չի պատահել։' },
      { es: 'No lo he visto hoy.', hy: 'Ես նրան այսօր չեմ տեսել։' },
    ],
    practice: [
      {
        questionEs: 'Angélica ______ estado hablando con Sor Catalina sobre su pasado.',
        questionHy: 'Անխելիկան խոսել է քույր Կատալինայի հետ իր անցյալի մասին։',
        options: ['ha', 'he', 'había', 'hubiera'],
        correctIndex: 0,
        explanationHy: '3-րդ դեմք եզակի՝ «ha estado hablando»։',
      },
      {
        questionEs: 'Según Angélica, nada grave ______ pasado todavía.',
        questionHy: 'Ըստ Անխելիկայի՝ դեռ ոչ մի լուրջ բան տեղի չի ունեցել։',
        options: ['han', 'has', 'ha', 'he'],
        correctIndex: 2,
        explanationHy: '«Nada» ենթական միշտ 3-րդ դեմք եզակի է՝ «ha pasado»։',
      },
    ],
  },
  {
    id: 'pluscuamperfecto-subjuntivo',
    title: 'Pretérito pluscuamperfecto de subjuntivo',
    titleHy: 'Ստորադասական վաղակատար անցյալ',
    level: 'C1',
    summaryHy:
      'Օգտագործվում է անցյալում չիրականացած պայմանների, ենթադրությունների կամ ափսոսանքի համար։',
    rulesHy: [
      'Կազմվում է՝ hubiera / hubiese + participio (-ado / -ido)։',
      'Խոսակցական արգենտինական իսպաներենում «hubiera + participio» հաճախ փոխարինում է Condicional compuesto-ին («habría echado»)։',
      'Կիրառվում է նաև «si» և «como si» շաղկապներից հետո անցյալի անիրական իրավիճակների համար։',
    ],
    tableHeaders: ['Persona', 'Forma -ra (más usual)', 'Forma -se', 'Participio'],
    tableRows: [
      ['Yo', 'hubiera', 'hubiese', 'echado'],
      ['Vos / Tú', 'hubieras', 'hubieses', 'llamado'],
      ['Él / Ella', 'hubiera', 'hubiese', 'olido'],
      ['Nosotros', 'hubiéramos', 'hubiésemos', 'dicho'],
      ['Ellos', 'hubieran', 'hubiesen', 'hecho'],
    ],
    episodeExample: {
      es: 'Otra en su lugar ya la hubiera echado.',
      hy: 'Նրա փոխարեն մեկ ուրիշն արդեն աշխատանքից ազատած կլիներ նրան։',
      timeSec: 624,
      timeLabel: '10:24',
      noteHy: 'Նշում․ այս օրինակը նորմալացվել է ավտոմատ տրանսկրիպցիայից («Otra su lugar ya lo hubiera echado» → «Otra en su lugar ya la hubiera echado»)՝ պահպանելով բնօրինակ քերականական կառույցը։',
    },
    moreExamples: [
      { es: 'En este momento me hubiera llamado.', hy: 'Մինչ այս պահը ինձ զանգած կլիներ։' },
      { es: 'Fue como si hubiese olido la tragedia desde un principio.', hy: 'Կարծես ամենասկզբից էլ զգացած լինեի ողբերգությունը։' },
    ],
    practice: [
      {
        questionEs: 'Otra señora en su lugar ya la ______ echado de la mansión.',
        questionHy: 'Ձեր փոխարեն մեկ ուրիշ տիկին արդեն նրան հեռացրած կլիներ առանձնատնից։',
        options: ['hubiera', 'haya', 'había', 'ha'],
        correctIndex: 0,
        explanationHy: 'Անիրական անցյալի ենթադրություն՝ «hubiera echado»։',
      },
      {
        questionEs: 'Si Rosario estuviese viva, ya me ______ buscado.',
        questionHy: 'Եթե Ռոսարիոն ողջ լիներ, արդեն ինձ փնտրած կլիներ։',
        options: ['haya', 'hubiera', 'ha', 'había'],
        correctIndex: 1,
        explanationHy: 'Չիրականացած պայմանի հետևանքը՝ «hubiera buscado»։',
      },
    ],
  },
  {
    id: 'condicional-compuesto',
    title: 'Condicional compuesto',
    titleHy: 'Բարդ պայմանական եղանակ',
    level: 'B2',
    summaryHy:
      'Արտահայտում է անցյալում հնարավոր, բայց չիրականացած գործողություն կամ մեղմ գնահատական։',
    rulesHy: [
      'Դասական կառուցվածքը՝ habría / habrías / habría / habríamos / habrían + participio։',
      'Մոդալ բայերի դեպքում («poder», «deber») շատ հաճախ օգտագործվում է նաև «podría haber + participio» համարժեք կառույցը։',
      'Հարմար է ափսոսանք, քննադատություն կամ հիացմունք արտահայտելու համար։',
    ],
    tableHeaders: ['Estructura', 'Ejemplo', 'Traducción'],
    tableRows: [
      ['habría + participio', 'Yo habría hecho lo mismo.', 'Ես նույնը կանեի։'],
      ['podría haber + participio', 'No lo podría haber dicho mejor.', 'Ես չէի կարող ավելի լավ ասել։'],
      ['podrías haber + participio', 'Podrías haber sido modelo.', 'Կարող էիր մոդել դառնալ։'],
    ],
    episodeExample: {
      es: 'No lo podría haber dicho mejor.',
      hy: 'Ես չէի կարող ավելի լավ ասել։',
      timeSec: 48,
      timeLabel: '00:48',
    },
    moreExamples: [
      { es: 'Podrías haber sido una modelo estupenda.', hy: 'Դու կարող էիր հրաշալի մոդել լինել։' },
      { es: '¿Qué habrías hecho vos en el lugar de Ivo?', hy: 'Ի՞նչ կանեիր դու Իվոյի փոխարեն։' },
    ],
    practice: [
      {
        questionEs: 'No lo podría ______ dicho mejor, abuela.',
        questionHy: 'Չէի կարող ավելի լավ ասել, տատիկ։',
        options: ['tener', 'haber', 'hacer', 'ser'],
        correctIndex: 1,
        explanationHy: 'Կատարյալ անորոշ ձևը կազմվում է միայն «haber» օժանդակ բայով՝ «haber dicho»։',
      },
      {
        questionEs: 'Federico ______ podido evitar el accidente con buenos materiales.',
        questionHy: 'Ֆեդերիկոն կկարողանար խուսափել պատահարից լավ նյութերով։',
        options: ['habría', 'habrá', 'haya', 'ha'],
        correctIndex: 0,
        explanationHy: 'Չիրականացած հնարավորություն անցյալում՝ «habría podido»։',
      },
    ],
  },
  {
    id: 'presente-subjuntivo',
    title: 'Presente de subjuntivo',
    titleHy: 'Ստորադասական եղանակի ներկա',
    level: 'B1',
    summaryHy:
      'Արտահայտում է հավանականություն, կասկած, ցանկություն, հույզ կամ պահանջ («puede ser que», «espero que», «no quiero que»)։',
    rulesHy: [
      '«-AR» բայերը ստանում են «-e» վերջավորություններ (hable, juegues), իսկ «-ER/-IR» բայերը՝ «-a» (sienta, vuelva, oponga)։',
      '«Puede ser que», «espero que», «no es común que», «para que» արտահայտություններից հետո պարտադիր է Subjuntivo։',
      'Ժխտական հրամայականը նույնպես կազմվում է Presente de subjuntivo-ով (No juegues, no seas plomo)։',
    ],
    tableHeaders: ['Persona', 'Sentir (e→ie)', 'Volver (o→ue)', 'Oponerse'],
    tableRows: [
      ['Yo', 'sienta', 'vuelva', 'me oponga'],
      ['Vos / Tú', 'sientas', 'vuelvas', 'te opongas'],
      ['Él / Ella', 'sienta', 'vuelva', 'se oponga'],
      ['Nosotros', 'sintamos', 'volvamos', 'nos opongamos'],
      ['Ellos', 'sientan', 'vuelvan', 'se opongan'],
    ],
    episodeExample: {
      es: 'Puede ser que sienta un cariño especial por Milagros.',
      hy: 'Հնարավոր է, որ նա առանձնահատուկ կապվածություն զգա Միլագրոսի նկատմամբ։',
      timeSec: 318,
      timeLabel: '05:18',
    },
    moreExamples: [
      { es: 'No quiero que vuelva a pasar.', hy: 'Չեմ ուզում, որ դա կրկին տեղի ունենա։' },
      { es: 'Espero que esta vez no ocurra nada extraño.', hy: 'Հուսով եմ՝ այս անգամ տարօրինակ ոչինչ չի պատահի։' },
    ],
    practice: [
      {
        questionEs: 'Puede ser que Ivo ______ un cariño especial por Milagros.',
        questionHy: 'Հնարավոր է, որ Իվոն առանձնահատուկ կապվածություն զգա Միլագրոսի նկատմամբ։',
        options: ['siente', 'sienta', 'sentía', 'sintió'],
        correctIndex: 1,
        explanationHy: '«Puede ser que»-ից հետո պարտադիր է Presente de subjuntivo՝ «sienta»։',
      },
      {
        questionEs: 'No es común que su madre no se ______ a esa relación.',
        questionHy: 'Սովորական չէ, որ նրա մայրը չառարկի այդ հարաբերությանը։',
        options: ['opone', 'oponga', 'opuso', 'opondrá'],
        correctIndex: 1,
        explanationHy: 'Գնահատողական «no es común que» կառույցը պահանջում է Subjuntivo՝ «se oponga»։',
      },
    ],
  },
  {
    id: 'imperfecto-subjuntivo',
    title: 'Imperfecto de subjuntivo',
    titleHy: 'Ստորադասական անցյալ անկատար',
    level: 'B2',
    summaryHy:
      'Կիրառվում է անիրական համեմատություններում («como si»), անցյալի նպատակային նախադասություններում և 2-րդ տիպի պայմանականներում։',
    rulesHy: [
      'Կազմվում է Pretérito indefinido-ի 3-րդ դեմք հոգնակիից (fueron → fuera / fuese, dieron → diera)։',
      'Արգենտինայում «-ra» ձևը (fuera, diera, estuviera) ամենատարածվածն է, բայց հանդիպում է նաև «-se» (estuviese)։',
      '«Como si»-ից հետո ՄԻՇՏ դրվում է Imperfecto կամ Pluscuamperfecto de subjuntivo։',
    ],
    tableHeaders: ['Infinitivo', 'Indefinido (ellos)', 'Imperfecto subj. (-ra)', 'Ejemplo del cap.'],
    tableRows: [
      ['ser', 'fueron', 'fuera', 'como si fuera un insulto'],
      ['dar', 'dieron', 'diera', 'para que me diera bolilla'],
      ['estar', 'estuvieron', 'estuviera / estuviese', 'si estuviera feliz'],
      ['tapar', 'taparon', 'tapara', 'para que tapara su pecado'],
    ],
    episodeExample: {
      es: 'Como si fuera un insulto.',
      hy: 'Կարծես դա վիրավորանք լիներ։',
      timeSec: 887,
      timeLabel: '14:47',
    },
    moreExamples: [
      { es: 'Todo eso lo inventé para que me diera bolilla otra persona.', hy: 'Այդ ամենը հորինեցի, որ մեկ ուրիշը ուշադրություն դարձնի ինձ։' },
      { es: '¿Acaso Dios compró materiales de segunda para que la ganancia fuera mayor?', hy: 'Մի՞թե Աստված է անորակ նյութեր գնել, որ շահույթն ավելի մեծ լինի։' },
    ],
    practice: [
      {
        questionEs: 'Su marido le gritaba «sirvienta», como si ______ un insulto.',
        questionHy: 'Ամուսինը նրա վրա գոռում էր «սպասուհի», կարծես դա վիրավորանք լիներ։',
        options: ['es', 'sea', 'fuera', 'será'],
        correctIndex: 2,
        explanationHy: '«Como si»-ից հետո միշտ դրվում է Imperfecto de subjuntivo՝ «fuera»։',
      },
      {
        questionEs: 'Ramón inventó la herencia para que Socorro le ______ bolilla.',
        questionHy: 'Ռամոնը հորինեց ժառանգությունը, որ Սոկոռոն իրեն ուշադրություն դարձնի։',
        options: ['da', 'diera', 'dio', 'dará'],
        correctIndex: 1,
        explanationHy: 'Անցյալ ժամանակի «inventó»-ից հետո «para que»-ն պահանջում է Imperfecto de subjuntivo՝ «diera»։',
      },
    ],
  },
  {
    id: 'oraciones-condicionales',
    title: 'Oraciones condicionales',
    titleHy: 'Պայմանական նախադասություններ',
    level: 'B2',
    summaryHy:
      'Ցույց են տալիս իրական, հիպոթետիկ կամ անցյալում չիրականացած պայման և դրա հետևանքը։',
    rulesHy: [
      '1-ին տիպ (իրական)՝ Si + Presente → Presente / Ir a + inf. (Si querés, vamos al cine).',
      '2-րդ տիպ (անիրական ներկա/ապագա)՝ Si + Imperfecto de subjuntivo → Condicional simple (Estaríamos casados si no fuera por lo que pasó).',
      '3-րդ տիպ (անիրական անցյալ)՝ Si + Pluscuamperfecto de subjuntivo → Condicional compuesto / Hubiera + participio։',
    ],
    tableHeaders: ['Tipo', 'Cláusula con «si»', 'Resultado', 'Ejemplo'],
    tableRows: [
      ['1. Real', 'Si + Presente', 'Presente / Futuro', 'Si es un secreto, no pregunto.'],
      ['2. Hipotética', 'Si + Imp. subj.', 'Condicional simple', 'Deberíamos alarmarnos si estuviera feliz.'],
      ['Mixta / 3.', 'Si + Imp./Plusc. subj.', 'Condicional / Hubiera', 'Si estuviese viva, me hubiera llamado.'],
    ],
    episodeExample: {
      es: 'Ahora estaríamos casados si no fuera por lo que pasó.',
      hy: 'Հիմա մենք ամուսնացած կլինեինք, եթե չլիներ տեղի ունեցածը։',
      timeSec: 1633,
      timeLabel: '27:13',
    },
    moreExamples: [
      { es: 'Deberíamos alarmarnos si estuviera feliz.', hy: 'Մենք պետք է անհանգստանայինք, եթե նա երջանիկ լիներ։' },
      { es: 'Si mi hermana estuviese viva, me hubiera llamado.', hy: 'Եթե քույրս ողջ լիներ, արդեն ինձ զանգած կլիներ։' },
    ],
    practice: [
      {
        questionEs: 'Ahora ______ casados si no fuera por lo que pasó.',
        questionHy: 'Հիմա մենք ամուսնացած կլինեինք, եթե չլիներ տեղի ունեցածը։',
        options: ['estamos', 'estaremos', 'estaríamos', 'estuviéramos'],
        correctIndex: 2,
        explanationHy: 'Հիմնական նախադասության մեջ 2-րդ տիպի պայմանականը պահանջում է Condicional simple՝ «estaríamos»։',
      },
      {
        questionEs: 'Deberíamos alarmarnos si Milagros ______ feliz.',
        questionHy: 'Պետք է անհանգստանայինք, եթե Միլագրոսը երջանիկ լիներ։',
        options: ['está', 'esté', 'estuviera', 'estará'],
        correctIndex: 2,
        explanationHy: '«Si»-ից հետո երբեք չի դրվում Condicional կամ Presente de subjuntivo՝ միայն «estuviera»։',
      },
    ],
  },
  {
    id: 'ir-a-infinitivo',
    title: 'Ir a + infinitivo',
    titleHy: 'Մոտ ապագա և մտադրություն (Ir a + անորոշ)',
    level: 'A2',
    summaryHy:
      'Արգենտինական իսպաներենում ապագան արտահայտելու ամենագործածական ձևն է՝ ծրագրերի, մտադրությունների և վստահ կանխատեսումների համար։',
    rulesHy: [
      'Կազմվում է՝ voy / vas / va / vamos / van + a + infinitivo։',
      'Անցյալում չիրականացած ծրագրի համար կիրառվում է imperfecto՝ «iba a + infinitivo» (dijiste que me ibas a llevar)։',
      'Դերանունները կարող են դրվել կա՛մ «ir»-ից առաջ (me lo va a sacar), կա՛մ անորոշի վերջում (va a sacármelo)։',
    ],
    tableHeaders: ['Persona', 'Presente', 'Imperfecto (pasado)', 'Ejemplo'],
    tableRows: [
      ['Yo', 'voy a', 'iba a', 'Voy a seguir trabajando.'],
      ['Vos / Tú', 'vas a', 'ibas a', 'No me vas a fallar.'],
      ['Él / Ella', 'va a', 'iba a', 'Va a ser un partido magnífico.'],
      ['Nosotros', 'vamos a', 'íbamos a', 'Vamos a pasar fin de año juntos.'],
    ],
    episodeExample: {
      es: 'Voy a seguir trabajando.',
      hy: 'Ես շարունակելու եմ աշխատել։',
      timeSec: 1049,
      timeLabel: '17:29',
    },
    moreExamples: [
      { es: 'No voy a recibir ninguna herencia.', hy: 'Ես ոչ մի ժառանգություն չեմ ստանալու։' },
      { es: 'Voy a hacer como que no lo veo.', hy: 'Կձևացնեմ, թե նրան չեմ տեսնում։' },
    ],
    practice: [
      {
        questionEs: 'Ahora, si me permite, ______ a seguir trabajando.',
        questionHy: 'Իսկ հիմա, եթե թույլ տաք, ես շարունակելու եմ աշխատել։',
        options: ['voy', 'vas', 'va', 'vamos'],
        correctIndex: 0,
        explanationHy: '1-ին դեմք եզակի՝ «voy a seguir trabajando»։',
      },
      {
        questionEs: 'Milagros le dice a Ivo: «No me ______ a fallar».',
        questionHy: 'Միլագրոսն ասում է Իվոյին. «Դու ինձ հուսախաբ չես անի»։',
        options: ['voy', 'vas', 'va', 'van'],
        correctIndex: 1,
        explanationHy: '2-րդ դեմք (vos/tú)՝ «no me vas a fallar»։',
      },
    ],
  },
  {
    id: 'seguir-gerundio',
    title: 'Seguir + gerundio',
    titleHy: 'Շարունակել անել (Seguir + դերբայ)',
    level: 'B1',
    summaryHy:
      'Ցույց է տալիս, որ նախկինում սկսված գործողությունը դեռ շարունակվում է։',
    rulesHy: [
      'Կազմվում է «seguir» բայի խոնարհված ձև + gerundio (-ando / -iendo)։',
      '«Seguir» բայը անկանոն է (e → i)՝ sigo, seguís (voseo) / sigues, sigue, seguimos, siguen։',
      'Հոմանիշ է «continuar + gerundio» կառույցին, բայց առօրյա խոսքում «seguir»-ը շատ ավելի բնական է։',
    ],
    tableHeaders: ['Persona', 'Seguir (voseo AR)', 'Gerundio', 'Traducción'],
    tableRows: [
      ['Yo', 'sigo', 'trabajando', 'շարունակում եմ աշխատել'],
      ['Vos', 'seguís', 'culpando', 'շարունակում ես մեղադրել'],
      ['Él / Ella', 'sigue', 'llorando', 'շարունակում է լաց լինել'],
      ['Infinitivo', 'seguir', 'engañando', 'շարունակել խաբել'],
    ],
    episodeExample: {
      es: 'No aguanto seguir engañando a su hija.',
      hy: 'Ես այլևս չեմ դիմանում նրա դստերը շարունակ խաբելուն։',
      timeSec: 1035,
      timeLabel: '17:15',
    },
    moreExamples: [
      { es: 'Lo seguís culpando, ¿verdad?', hy: 'Դու շարունակում ես նրան մեղադրել, չէ՞։' },
      { es: 'Voy a seguir trabajando.', hy: 'Ես շարունակելու եմ աշխատել։' },
    ],
    practice: [
      {
        questionEs: 'Ramón dice que no aguanta seguir ______ a Martita.',
        questionHy: 'Ռամոնն ասում է, որ չի դիմանում շարունակ խաբել Մարտիտային։',
        options: ['engañar', 'engañando', 'engañado', 'engaña'],
        correctIndex: 1,
        explanationHy: '«Seguir» բայից հետո միշտ օգտագործվում է gerundio՝ «engañando»։',
      },
      {
        questionEs: 'Angélica le pregunta a Bernardo: «¿Lo ______ culpando?»',
        questionHy: 'Անխելիկան հարցնում է Բեռնարդոյին. «Շարունակո՞ւմ ես նրան մեղադրել»։',
        options: ['seguís', 'seguía', 'seguiste', 'seguirás'],
        correctIndex: 0,
        explanationHy: 'Արգենտինական voseo ներկա ժամանակ՝ «vos seguís culpando»։',
      },
    ],
  },
  {
    id: 'tener-que-infinitivo',
    title: 'Tener que + infinitivo',
    titleHy: 'Անհրաժեշտություն և պարտադրանք (Tener que + անորոշ)',
    level: 'A2',
    summaryHy:
      'Արտահայտում է անձնական պարտավորություն կամ անխուսափելի անհրաժեշտություն։',
    rulesHy: [
      'Միշտ խոնարհվում է ենթակայի հետ՝ tengo que, tenés que (voseo), tiene que, tenemos que։',
      'Հաճախ համադրվում է ապագայի հետ՝ «vas a tener que + infinitivo» (ստիպված կլինես)։',
      'Ի տարբերություն անդեմ «hay que»-ի՝ «tener que»-ն միշտ ունի կոնկրետ կատարող։',
    ],
    tableHeaders: ['Tiempo', 'Forma (vos)', 'Ejemplo del episodio'],
    tableRows: [
      ['Presente', 'tenés que', 'Tenés que verlo.'],
      ['Futuro (ir a)', 'vas a tener que', 'Lo vas a tener que ver todos los días.'],
      ['Condicional', 'tendrías que', 'Ya tendrías que estar en la empresa.'],
    ],
    episodeExample: {
      es: 'Lo vas a tener que ver todos los días.',
      hy: 'Դու ստիպված կլինես նրան ամեն օր տեսնել։',
      timeSec: 602,
      timeLabel: '10:02',
    },
    moreExamples: [
      { es: 'Vas a tener que disculparme.', hy: 'Ստիպված կլինես ինձ ներել։' },
      { es: 'Te tengo que hablar del asunto.', hy: 'Քեզ հետ պետք է խոսեմ այդ գործի մասին։' },
    ],
    practice: [
      {
        questionEs: 'Como trabajás acá, lo vas a ______ que ver todos los días.',
        questionHy: 'Քանի որ այստեղ ես աշխատում, ստիպված կլինես նրան ամեն օր տեսնել։',
        options: ['tener', 'haber', 'deber', 'poder'],
        correctIndex: 0,
        explanationHy: 'Պարտադրանքի կառույցը «tener que + infinitivo» է։',
      },
      {
        questionEs: 'A esta hora vos ya ______ que estar en la empresa.',
        questionHy: 'Այս ժամին դու արդեն պետք է ընկերությունում լինեիր։',
        options: ['tenés', 'tendrías', 'tuviste', 'tengas'],
        correctIndex: 1,
        explanationHy: 'Հանդիմանանք կամ խորհուրդ՝ Condicional simple «tendrías que»։',
      },
    ],
  },
  {
    id: 'tener-derecho-a',
    title: 'Tener derecho a',
    titleHy: 'Իրավունք ունենալ (Tener derecho a)',
    level: 'B1',
    summaryHy:
      'Արտահայտում է բարոյական կամ իրավական իրավունք՝ ինչ-որ բան անելու կամ ստանալու։',
    rulesHy: [
      'Կառուցվածքը՝ tener derecho a + infinitivo կամ գոյական։',
      'Ուշադրություն՝ նախդիրը միշտ «a» է (երբեք ոչ «de» կամ «para»)։',
      'Ժխտական ձևը՝ «no tener derecho a» (իրավունք չունենալ)։',
    ],
    tableHeaders: ['Estructura', 'Ejemplo', 'Traducción'],
    tableRows: [
      ['tener derecho a + inf.', 'Tengo derecho a saber.', 'Ես իմանալու իրավունք ունեմ։'],
      ['no tener derecho a + inf.', 'No tenés derecho a gritarme.', 'Դու իրավունք չունես ինձ վրա գոռալու։'],
      ['tener derecho a + sust.', 'Tiene derecho a la verdad.', 'Նա ճշմարտության իրավունք ունի։'],
    ],
    episodeExample: {
      es: 'Tengo derecho a saber.',
      hy: 'Ես իմանալու իրավունք ունեմ։',
      timeSec: 1913,
      timeLabel: '31:53',
    },
    moreExamples: [
      { es: 'Soy su mujer y tengo derecho a saber qué pasó.', hy: 'Ես նրա կինն եմ և իմանալու իրավունք ունեմ՝ ինչ է պատահել։' },
      { es: 'Todos tenemos derecho a ser respetados.', hy: 'Բոլորս էլ հարգված լինելու իրավունք ունենք։' },
    ],
    practice: [
      {
        questionEs: 'Luisa insiste: «Tengo derecho ______ saber qué pasó en la empresa».',
        questionHy: 'Լուիսան պնդում է. «Ես իմանալու իրավունք ունեմ՝ ինչ է պատահել ընկերությունում»։',
        options: ['de', 'a', 'en', 'con'],
        correctIndex: 1,
        explanationHy: '«Tener derecho» արտահայտությունը միշտ պահանջում է «a» նախդիրը։',
      },
      {
        questionEs: 'Nadie tiene derecho a ______ a una persona por ser pobre.',
        questionHy: 'Ոչ ոք իրավունք չունի խտրականության ենթարկելու մարդուն աղքատ լինելու համար։',
        options: ['discriminar', 'discriminando', 'discriminado', 'discrimina'],
        correctIndex: 0,
        explanationHy: 'Նախդիրից («a») հետո միշտ դրվում է անորոշ դերբայ (infinitivo)՝ «discriminar»։',
      },
    ],
  },
  {
    id: 'como-si-subjuntivo',
    title: 'Como si + subjuntivo',
    titleHy: 'Անիրական համեմատություն (Como si + Subjuntivo)',
    level: 'B2',
    summaryHy:
      'Օգտագործվում է երևակայական կամ իրականությանը չհամապատասխանող համեմատություն կազմելու համար («կարծես թե»)։',
    rulesHy: [
      '«Como si»-ից հետո ՄԻՇՏ կիրառվում է Imperfecto de subjuntivo (-ra/-se) կամ Pluscuamperfecto de subjuntivo (hubiera/hubiese + participio)։',
      'Երբեք չի օգտագործվում Presente de indicativo կամ Presente de subjuntivo։',
      'Այս սերիայում հանդիպում է երեք անգամ՝ Անխելիկայի, Միլագրոսի և Բեռնարդոյի խոսքում։',
    ],
    tableHeaders: ['Tiempo referido', 'Estructura', 'Ejemplo del episodio'],
    tableRows: [
      ['Simultáneo', 'como si + Imp. subj.', 'Como si fuera un insulto.'],
      ['Simultáneo', 'como si + Imp. subj.', 'Miran para otro lado como si les diera arcadas.'],
      ['Anterior', 'como si + Plusc. subj.', 'Como si hubiese olido la tragedia.'],
    ],
    episodeExample: {
      es: 'Miran para otro lado como si les diera arcadas.',
      hy: 'Մյուս կողմ են նայում, կարծես սրտխառնոց ունենային։',
      timeSec: 981,
      timeLabel: '16:21',
    },
    moreExamples: [
      { es: 'Me gritaba sirvienta, como si fuera un insulto.', hy: 'Գոռում էր սպասուհի, կարծես վիրավորանք լիներ։' },
      { es: 'Fue como si hubiese olido la tragedia desde un principio.', hy: 'Կարծես ամենասկզբից էլ զգացած լինեի ողբերգությունը։' },
    ],
    practice: [
      {
        questionEs: 'Cuando ven a un pobre, miran para otro lado como si les ______ arcadas.',
        questionHy: 'Երբ աղքատ մարդ են տեսնում, մյուս կողմ են նայում, կարծես սրտխառնոց ունենային։',
        options: ['da', 'dé', 'diera', 'dio'],
        correctIndex: 2,
        explanationHy: '«Como si»-ից հետո պարտադիր է Imperfecto de subjuntivo՝ «diera»։',
      },
      {
        questionEs: 'Fue como si Bernardo ______ olido la tragedia desde el principio.',
        questionHy: 'Կարծես Բեռնարդոն ամենասկզբից զգացած լիներ ողբերգությունը։',
        options: ['ha', 'haya', 'hubiese', 'había'],
        correctIndex: 2,
        explanationHy: 'Նախորդող անցյալ գործողության համար՝ «como si hubiese olido»։',
      },
    ],
  },
  {
    id: 'a-no-ser-que',
    title: 'A no ser que + subjuntivo',
    titleHy: 'Բացառող պայման (A no ser que + Subjuntivo)',
    level: 'B2',
    summaryHy:
      'Նշանակում է «եթե միայն չ...» (հոմանիշ՝ «a menos que», «salvo que») և ՄԻՇՏ պահանջում է Subjuntivo։',
    rulesHy: [
      'Ներկա կամ ապագա պայմանի համար՝ a no ser que + Presente de subjuntivo։',
      'Արդեն տեղի ունեցած հնարավոր պատճառի համար՝ a no ser que + Pretérito perfecto de subjuntivo (se hayan encabronado)։',
      'Երբեք չի օգտագործվում սահմանական եղանակով (Indicativo)։',
    ],
    tableHeaders: ['Contexto', 'Estructura', 'Ejemplo'],
    tableRows: [
      ['Futuro / Presente', 'a no ser que + Pres. subj.', 'Vamos a jugar, a no ser que llueva.'],
      ['Pasado reciente', 'a no ser que + Perf. subj.', 'A no ser que se hayan enojado porque no pagué.'],
    ],
    episodeExample: {
      es: 'A no ser que se hayan encabronado porque no les pagué por adelantado.',
      hy: 'Եթե միայն չեն բարկացել, որովհետև կանխավճարով չվճարեցի։',
      timeSec: 1937,
      timeLabel: '32:17',
    },
    moreExamples: [
      { es: 'Ivo va a ir al partido, a no ser que pase algo grave.', hy: 'Իվոն կգնա խաղին, եթե միայն լուրջ բան չպատահի։' },
      { es: 'No canceles el contrato, a no ser que necesites la plata.', hy: 'Մի չեղարկիր պայմանագիրը, եթե միայն փողը քեզ պետք չլինի։' },
    ],
    practice: [
      {
        questionEs: 'No llegaron los mariachis, a no ser que se ______ enojado por el pago.',
        questionHy: 'Մարիաչիները չեկան, եթե միայն չեն բարկացել վճարման պատճառով։',
        options: ['han', 'hayan', 'habían', 'son'],
        correctIndex: 1,
        explanationHy: '«A no ser que» շաղկապը միշտ պահանջում է Subjuntivo՝ «se hayan enojado»։',
      },
      {
        questionEs: 'Milagros irá a la revancha, a no ser que Angélica le ______ quedarse.',
        questionHy: 'Միլագրոսը կգնա պատասխան խաղին, եթե միայն Անխելիկան չխնդրի իրեն մնալ։',
        options: ['pide', 'pida', 'pidió', 'pedirá'],
        correctIndex: 1,
        explanationHy: 'Presente de subjuntivo՝ «pida»։',
      },
    ],
  },
  {
    id: 'no-tiene-por-que',
    title: 'No tiene por qué',
    titleHy: 'Կարիք չունի / չարժի (No tener por qué)',
    level: 'B1',
    summaryHy:
      'Արտահայտում է, որ որևէ գործողության պատճառ կամ անհրաժեշտություն չկա, ինչպես նաև ծառայում է որպես քաղաքավարի պատասխան շնորհակալությանը։',
    rulesHy: [
      'Գրվում է առանձին և շեշտով՝ «por qué» (ոչ թե «porque»)։',
      'Կառուցվածքը՝ no tener por qué + infinitivo (No tenés por qué preocuparte)։',
      'Առանց բայի՝ «No tiene por qué» = «Չարժի շնորհակալություն հայտնել» (պաշտոնական «de nada»)։',
    ],
    tableHeaders: ['Uso', 'Ejemplo', 'Traducción'],
    tableRows: [
      ['Cortesía (agradecimiento)', 'No tiene por qué, señora.', 'Չարժի շնորհակալություն հայտնել, տիկին։'],
      ['Falta de obligación', 'No tenés por qué mentirme.', 'Դու կարիք չունես ինձ ստելու։'],
    ],
    episodeExample: {
      es: 'No tiene por qué, señora. No tiene por qué.',
      hy: 'Չարժի շնորհակալություն հայտնել, տիկին։ Չարժի։',
      timeSec: 2289,
      timeLabel: '38:09',
    },
    moreExamples: [
      { es: 'No tenés por qué sentirte culpable.', hy: 'Դու կարիք չունես քեզ մեղավոր զգալու։' },
      { es: 'No tienen por qué pagarme hoy.', hy: 'Պարտավոր չեք ինձ այսօր վճարել։' },
    ],
    practice: [
      {
        questionEs: 'Damián responde con falsa cortesía: «No tiene ______ qué, señora».',
        questionHy: 'Դամիանը կեղծ քաղաքավարությամբ պատասխանում է. «Չարժի, տիկին»։',
        options: ['para', 'por', 'de', 'a'],
        correctIndex: 1,
        explanationHy: 'Կայուն արտահայտությունը՝ «no tener por qué»։',
      },
      {
        questionEs: 'Socorro no tiene por qué ______ por el dinero de Ramón.',
        questionHy: 'Սոկոռոն կարիք չունի անհանգստանալու Ռամոնի փողերի համար։',
        options: ['preocuparse', 'se preocupa', 'preocupado', 'preocupando'],
        correctIndex: 0,
        explanationHy: '«No tener por qué»-ից հետո դրվում է բայի անորոշ ձևը՝ «preocuparse»։',
      },
    ],
  },
  {
    id: 'de-lo-contrario',
    title: 'De lo contrario',
    titleHy: 'Հակառակ դեպքում (De lo contrario)',
    level: 'B2',
    summaryHy:
      'Տրամաբանական կապակցիչ՝ ներկայացնելու այն բացասական կամ այլընտրանքային հետևանքը, որը կլինի, եթե առաջին պայմանը չկատարվի։',
    rulesHy: [
      'Հոմանիշ է «si no» կապակցիչին, բայց ունի ավելի հստակ և կազմակերպված երանգ։',
      'Սովորաբար դրվում է նախադասության կամ երկրորդ մասի սկզբում՝ ստորակետով կամ «porque»-ից հետո։',
      'Հետևում է սահմանական եղանակը (Indicativo) կամ Condicional։',
    ],
    tableHeaders: ['Conector', 'Equivalente', 'Ejemplo'],
    tableRows: [
      ['De lo contrario', 'Si no', 'Hay que taparle la boca; de lo contrario, habla mal de la empresa.'],
      ['Porque de lo contrario', 'Porque si no', 'Devolveme la plata, porque de lo contrario se lo cuento a Victoria.'],
    ],
    episodeExample: {
      es: 'Porque de lo contrario alguien le pregunta y habla mal de la empresa.',
      hy: 'Որովհետև հակառակ դեպքում մեկը կհարցնի նրան, ու նա վատ կխոսի ընկերության մասին։',
      timeSec: 2231,
      timeLabel: '37:11',
    },
    moreExamples: [
      { es: 'Tenés que avisar si jugás; de lo contrario, buscamos otro arquero.', hy: 'Պետք է ասես՝ խաղո՞ւմ ես, հակառակ դեպքում ուրիշ դարպասապահ կփնտրենք։' },
      { es: 'Pagá la deuda; de lo contrario, tendrás problemas.', hy: 'Վճարիր պարտքը, հակառակ դեպքում խնդիրներ կունենաս։' },
    ],
    practice: [
      {
        questionEs: 'Hay que ayudar a la viuda; ______, hablará mal de la empresa.',
        questionHy: 'Պետք է օգնել այրուն, հակառակ դեպքում նա վատ կխոսի ընկերության մասին։',
        options: ['de lo contrario', 'en el fondo', 'es más', 'al fin'],
        correctIndex: 0,
        explanationHy: 'Պայմանի հակառակ հետևանքը արտահայտվում է «de lo contrario» կապակցիչով։',
      },
      {
        questionEs: '¿Qué significa exactamente «de lo contrario»?',
        questionHy: 'Ի՞նչ է նշանակում «de lo contrario» արտահայտությունը։',
        options: ['Հակառակ դեպքում', 'Հոգու խորքում', 'Ավելին', 'Կանխավճարով'],
        correctIndex: 0,
        explanationHy: '«De lo contrario» = հակառակ դեպքում։',
      },
    ],
  },
  {
    id: 'es-mas',
    title: 'Es más',
    titleHy: 'Ավելին, դեռ ավելին (Es más)',
    level: 'B1',
    summaryHy:
      'Խոսքային կապակցիչ, որն ավելացնում է նախորդից էլ ավելի ուժեղ փաստարկ կամ կարևոր մանրամասնություն։',
    rulesHy: [
      'Հանդիպում է շատ հաճախ այս սերիայում (Դամիանի և Պաբլոյի խոսքում)։',
      'Միշտ առանձնացվում է ստորակետով՝ «Es más, ...»։',
      'Հոմանիշ է «incluso», «además» կապակցիչներին, բայց ուժեղացնում է միտքը։',
    ],
    tableHeaders: ['Función', 'Ejemplo del episodio', 'Traducción'],
    tableRows: [
      ['Reforzar idea', 'Es más, ahora estaríamos casados.', 'Ավելին՝ հիմա ամուսնացած կլինեինք։'],
      ['Añadir acción', 'Es más, ahora mismo voy a llamar a la viuda.', 'Ավելին՝ հենց հիմա կզանգեմ այրուն։'],
      ['Añadir reclamo', 'Es más, a esta hora ya tendrías que estar ahí.', 'Ավելին՝ այս ժամին արդեն այնտեղ պիտի լինեիր։'],
    ],
    episodeExample: {
      es: 'Es más, ahora estaríamos casados si no fuera por lo que pasó.',
      hy: 'Ավելին՝ հիմա մենք ամուսնացած կլինեինք, եթե չլիներ տեղի ունեցածը։',
      timeSec: 1633,
      timeLabel: '27:13',
    },
    moreExamples: [
      { es: 'Mirá, es más, ahora mismo voy a llamar a la viuda.', hy: 'Նայիր, ավելին՝ հենց հիմա կզանգեմ այրուն։' },
      { es: 'Es más, pensaba que esta chica había sido modelo.', hy: 'Ավելին՝ մտածում էի, որ այս աղջիկը մոդել է եղել։' },
    ],
    practice: [
      {
        questionEs: 'Yo la adoraba; ______, ahora estaríamos casados.',
        questionHy: 'Ես նրան պաշտում էի, ավելին՝ հիմա ամուսնացած կլինեինք։',
        options: ['de lo contrario', 'es más', 'a no ser que', 'por adelantado'],
        correctIndex: 1,
        explanationHy: 'Նախորդ միտքն ուժեղացնող կապակցիչը «es más» է։',
      },
      {
        questionEs: '¿Para qué se usa el conector «es más»?',
        questionHy: 'Ինչի՞ համար է կիրառվում «es más» կապակցիչը։',
        options: [
          'Նախորդ միտքն ավելի ուժեղ փաստով լրացնելու համար',
          'Հակադրություն կամ մերժում արտահայտելու համար',
          'Ժամանակի ավարտը ցույց տալու համար',
          'Պատճառը ժխտելու համար',
        ],
        correctIndex: 0,
        explanationHy: '«Es más»-ը ուժեղացնում և լրացնում է նախորդ փաստարկը։',
      },
    ],
  },
  {
    id: 'hacerse-cargo-de',
    title: 'Hacerse cargo de',
    titleHy: 'Իր վրա վերցնել խնամքը / պատասխանատվությունը',
    level: 'B1',
    summaryHy:
      'Անդրադարձ արտահայտություն, որը նշանակում է ստանձնել որևէ մեկի խնամքը կամ որևէ գործի պատասխանատվությունը։',
    rulesHy: [
      'Կառուցվածքը՝ hacerse cargo de + մարդ / գոյական / անորոշ բայ։',
      'Ուշադրություն՝ «hacer» բայը անկանոն է (me hago, se hizo, me haré)։',
      'Միշտ պահանջում է «de» նախդիրը։',
    ],
    tableHeaders: ['Tiempo', 'Conjugación', 'Traducción'],
    tableRows: [
      ['Presente', 'me hago cargo de...', 'իմ վրա եմ վերցնում...'],
      ['Indefinido', 'se hizo cargo de mí', 'իմ խնամքն իր վրա վերցրեց'],
      ['Futuro (ir a)', 'me voy a hacer cargo de todo', 'ամեն ինչի պատասխանատվությունն իմ վրա կվերցնեմ'],
    ],
    episodeExample: {
      es: 'Cuando ella murió, el patrón se hizo cargo de mí.',
      hy: 'Երբ նա մահացավ, տանտերը իմ խնամքն իր վրա վերցրեց։',
      timeSec: 833,
      timeLabel: '13:53',
    },
    moreExamples: [
      { es: 'Federico debe hacerse cargo de sus errores.', hy: 'Ֆեդերիկոն պետք է իր վրա վերցնի իր սխալների պատասխանատվությունը։' },
      { es: 'Yo me hago cargo del alquiler.', hy: 'Վարձակալության ծախսը ես իմ վրա եմ վերցնում։' },
    ],
    practice: [
      {
        questionEs: 'Cuando murió la madre de Angélica, el patrón se ______ cargo de ella.',
        questionHy: 'Երբ Անխելիկայի մայրը մահացավ, տանտերը նրա խնամքն իր վրա վերցրեց։',
        options: ['hizo', 'hacía', 'hará', 'haga'],
        correctIndex: 0,
        explanationHy: 'Կոնկրետ անցյալ իրադարձություն՝ Pretérito indefinido «se hizo cargo»։',
      },
      {
        questionEs: 'Completa la preposición: «Nadie quiere hacerse cargo ______ este problema».',
        questionHy: 'Լրացրու նախդիրը. «Ոչ ոք չի ուզում իր վրա վերցնել այս խնդրի պատասխանատվությունը»։',
        options: ['a', 'con', 'de', 'por'],
        correctIndex: 2,
        explanationHy: 'Կայուն կառույցը միշտ «hacerse cargo de» է։',
      },
    ],
  },
  {
    id: 'aprovecharse-de',
    title: 'Aprovecharse de',
    titleHy: 'Օգտվել ինչ-որ մեկից / թուլությունից',
    level: 'B1',
    summaryHy:
      'Տարբերվում է «aprovechar» (օգտագործել առիթը) բայից. անդրադարձ «aprovecharse de» ձևը միշտ ունի բացասական, շահագործողական երանգ։',
    rulesHy: [
      '«Aprovechar algo» (առանց se/de) = օգտագործել լավ հնարավորությունը (aprovechar el sol)։',
      '«Aprovecharse de alguien/algo» (se + de) = անազնվորեն օգտվել մեկի միամտությունից, բարությունից կամ դրությունից։',
      'Միշտ պահանջում է «de» նախդիրը։',
    ],
    tableHeaders: ['Verbo', 'Significado', 'Ejemplo'],
    tableRows: [
      ['aprovechar', 'օգտվել առիթից (դրական)', 'Aprovechemos para tomar sol.'],
      ['aprovecharse de', 'շահագործել, օգտվել (բացասական)', 'Se aprovechó de su ingenuidad.'],
    ],
    episodeExample: {
      es: 'El señor Federico se aprovechó de su ingenuidad.',
      hy: 'Պարոն Ֆեդերիկոն օգտվեց նրա միամտությունից։',
      timeSec: 1274,
      timeLabel: '21:14',
    },
    moreExamples: [
      { es: 'Damián se aprovecha de la situación para quedarse con la mitad del dinero.', hy: 'Դամիանը օգտվում է իրավիճակից՝ գումարի կեսը իրեն պահելու համար։' },
      { es: 'No dejés que se aprovechen de vos.', hy: 'Թույլ մի տուր, որ քեզնից օգտվեն։' },
    ],
    practice: [
      {
        questionEs: 'Bernardo acusa a Federico porque se aprovechó ______ la ingenuidad de Rosario.',
        questionHy: 'Բեռնարդոն մեղադրում է Ֆեդերիկոյին, որովհետև նա օգտվեց Ռոսարիոյի միամտությունից։',
        options: ['a', 'de', 'en', 'con'],
        correctIndex: 1,
        explanationHy: '«Aprovecharse» անդրադարձ բայը միշտ պահանջում է «de» նախդիրը։',
      },
      {
        questionEs: 'Elige la opción correcta para expresar abuso o engaño:',
        questionHy: 'Ընտրիր ճիշտ տարբերակը՝ անարդար օգտվելու իմաստով։',
        options: [
          'Damián se aprovecha de la viuda.',
          'Damián aprovecha a la viuda.',
          'Damián aprovecha con la viuda.',
          'Damián se aprovecha por la viuda.',
        ],
        correctIndex: 0,
        explanationHy: 'Բացասական իմաստով միշտ կիրառվում է «aprovecharse de alguien»։',
      },
    ],
  },
  {
    id: 'deber-infinitivo',
    title: 'Deber + infinitivo',
    titleHy: 'Պարտականություն և ենթադրություն (Deber + անորոշ)',
    level: 'B1',
    summaryHy:
      'Կախված համատեքստից՝ «deber + infinitivo» արտահայտում է բարոյական պարտականություն («պետք է») կամ խիստ հավանական ենթադրություն («հաստատ, երևի»)։',
    rulesHy: [
      'Պարտականություն / խորհուրդ՝ «Deberíamos alarmarnos si estuviera feliz» (մենք պետք է անհանգստանայինք)։',
      'Ենթադրություն ներկայում՝ «debe + estar + gerundio» («lo que debe estar sufriendo ese chico» = ինչ պետք է որ հիմա տառապի այդ երեխան)։',
      'Ենթադրություն անցյալում՝ «debe haber + participio» («debe haber sido modelo» = հաստատ մոդել է եղել)։',
    ],
    tableHeaders: ['Matiz', 'Estructura', 'Ejemplo del episodio'],
    tableRows: [
      ['Consejo / deber', 'debería + inf.', 'Deberíamos alarmarnos si estuviera feliz.'],
      ['Suposición presente', 'debe + estar + ger.', 'Lo que debe estar sufriendo ese chico.'],
      ['Suposición pasada', 'debe haber + part.', 'Esta chica debe haber sido modelo.'],
    ],
    episodeExample: {
      es: 'Sé lo que debe estar sufriendo ese chico.',
      hy: 'Գիտեմ, թե ինչ պետք է որ հիմա տառապի այդ երեխան։',
      timeSec: 938,
      timeLabel: '15:38',
    },
    moreExamples: [
      { es: 'Esta chica debe haber sido modelo.', hy: 'Այս աղջիկը հաստատ մոդել է եղել։' },
      { es: 'Se le debe haber escapado llamarme querida.', hy: 'Հաստատ բերանից է թռել ինձ «սիրելիս» անվանելը։' },
    ],
    practice: [
      {
        questionEs: 'Damián piensa: «Esta chica ______ haber sido modelo».',
        questionHy: 'Դամիանը մտածում է. «Այս աղջիկը հաստատ մոդել է եղել»։',
        options: ['debe', 'tiene', 'hay', 'puede ser'],
        correctIndex: 0,
        explanationHy: 'Անցյալի վերաբերյալ ուժեղ ենթադրություն՝ «debe haber sido»։',
      },
      {
        questionEs: 'Angélica dice que ______ alarmarnos si Milagros estuviera feliz.',
        questionHy: 'Անխելիկան ասում է, որ պետք է անհանգստանայինք, եթե Միլագրոսը երջանիկ լիներ։',
        options: ['debemos', 'deberíamos', 'debimos', 'debamos'],
        correctIndex: 1,
        explanationHy: 'Պայմանական խորհուրդ/պարտականություն՝ «deberíamos»։',
      },
    ],
  },
];
