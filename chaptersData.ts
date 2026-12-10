import { ChapterItem } from './types';

export const CHAPTERS: ChapterItem[] = [
  {
    id: 1,
    startTime: 1,
    endTime: 81,
    timeRange: '00:01–01:21',
    title: '¿Está Ivo enamorado?',
    titleHy: 'Արդյո՞ք Իվոն սիրահարված է',
    summaryEs:
      'Angélica confronta a Ivo porque fue al convento a jugar un partido de fútbol y llevó regalos a los chicos. Sospecha que se está enamorando de Milagros, pero Ivo lo niega rotundamente.',
    summaryHy:
      'Անխելիկան հարցաքննում է Իվոյին, թե ինչու է գնացել մենաստան՝ ֆուտբոլ խաղալու և նվերներ տանելու երեխաներին։ Նա կասկածում է, որ Իվոն սիրահարվում է Միլագրոսին, բայց Իվոն կտրականապես ժխտում է։',
    characters: ['Angélica', 'Ivo'],
    keyWords: [
      { es: 'de golpe', hy: 'հանկարծ, միանգամից' },
      { es: '¡Dejémonos de pavadas!', hy: 'Եկեք վերջ տանք հիմարություններին' },
      { es: 'enamorarse de alguien', hy: 'սիրահարվել ինչ-որ մեկին' },
      { es: 'contestame', hy: 'պատասխանիր ինձ (voseo)' },
    ],
    questions: [
      { es: '¿Por qué sospecha Angélica de la visita de Ivo al convento?', hy: 'Ինչո՞ւ է Անխելիկան կասկածում Իվոյի՝ մենաստան այցելությանը։' },
      { es: '¿Qué excusa da Ivo para explicar su gesto navideño?', hy: 'Ի՞նչ պատրվակ է բերում Իվոն իր Սուրբ Ծննդյան արարքը բացատրելու համար։' },
    ],
    miniExercise: {
      promptEs: '¿Qué le responde Ivo a Angélica cuando ella le pregunta si le pasa algo con Milagros?',
      promptHy: 'Ի՞նչ է պատասխանում Իվոն Անխելիկային, երբ վերջինս հարցնում է՝ արդյոք զգացմունք ունի Միլագրոսի հանդեպ։',
      options: [
        'Que ya se quiere casar con ella.',
        'Que a él no le pasa nada con esa chica.',
        'Que nunca fue al convento.',
        'Que Milagros se fue de la casa.',
      ],
      correctIndex: 1,
      explanationHy: 'Իվոն պնդում է. «A mí no me pasa nada con esa chica» (Այդ աղջկա նկատմամբ ոչ մի զգացմունք չունեմ)։',
    },
  },
  {
    id: 2,
    startTime: 200,
    endTime: 360,
    timeRange: '03:20–06:00',
    title: 'Los sentimientos y las preocupaciones',
    titleHy: 'Զգացմունքներն ու մտահոգությունները',
    summaryEs:
      'Milagros se siente herida porque cree que Ivo se ríe de ella. Mientras tanto, Ivo admite que Mili lo hace matar de risa, y Angélica intenta tranquilizar a Sor Catalina asegurando que es un caso cerrado.',
    summaryHy:
      'Միլագրոսը վիրավորված է, որովհետև կարծում է՝ Իվոն ծիծաղում է իր վրա։ Մինչդեռ Իվոն խոստովանում է, որ Միլին իրեն ծիծաղից կոտորում է, իսկ Անխելիկան հանգստացնում է քույր Կատալինային՝ ասելով, թե դա փակված հարց է։',
    characters: ['Milagros', 'Angélica', 'Ivo', 'Sor Catalina'],
    keyWords: [
      { es: 'matar de risa', hy: 'ծիծաղից կոտորել' },
      { es: 'ocurrente', hy: 'սրամիտ' },
      { es: 'traviesa', hy: 'չարաճճի' },
      { es: 'caso cerrado', hy: 'փակված հարց' },
    ],
    questions: [
      { es: '¿Por qué se enoja Milagros y dice «ni que soy un payaso»?', hy: 'Ինչո՞ւ է բարկանում Միլագրոսը՝ ասելով «ինչ է՝ ես ծաղրածո՞ւ եմ»։' },
      { es: '¿Por qué Sor Catalina está preocupada por Milagros?', hy: 'Ինչո՞ւ է քույր Կատալինան մտահոգված Միլագրոսի համար։' },
    ],
    miniExercise: {
      promptEs: 'Según Angélica, ¿por qué el llanto de Milagros es buena señal?',
      promptHy: 'Ըստ Անխելիկայի՝ ինչո՞ւ է Միլագրոսի լացը լավ նշան։',
      options: [
        'Porque demuestra que nada ha pasado entre ellos.',
        'Porque a Milagros le gusta llorar.',
        'Porque Ivo viajó a Europa.',
        'Porque Sor Catalina se va a quedar en la mansión.',
      ],
      correctIndex: 0,
      explanationHy: 'Անխելիկան ասում է. «Su llanto es señal de que nada ha pasado»։',
    },
  },
  {
    id: 3,
    startTime: 366,
    endTime: 447,
    timeRange: '06:06–07:27',
    title: 'Las deudas de Rocky',
    titleHy: 'Ռոքիի պարտքերը',
    summaryEs:
      'Socorro le pide un favor a Ramón para alejar a Damián de Martita. Luego, Damián presiona a Rocky para que le devuelva cien lucas que le debe, amenazándolo con contarle a Victoria que es un chanta.',
    summaryHy:
      'Սոկոռոն խնդրում է Ռամոնին օգնել՝ Դամիանին Մարտիտայից հեռու պահելու համար։ Այնուհետև Դամիանը պահանջում է Ռոքիից վերադարձնել պարտք 100 հազար պեսոն՝ սպառնալով պատմել Վիկտորիային, որ նա խաբեբա է։',
    characters: ['Socorro', 'Ramón', 'Damián', 'Rocky'],
    keyWords: [
      { es: 'pretendiente', hy: 'երկրպագու' },
      { es: 'gastarse el sueldo', hy: 'ամբողջ աշխատավարձը ծախսել' },
      { es: 'chanta', hy: 'խաբեբա, անվստահելի մարդ' },
      { es: 'cien lucas', hy: 'հարյուր հազար պեսո' },
    ],
    questions: [
      { es: '¿Por qué Rocky no puede devolverle el dinero a Damián de inmediato?', hy: 'Ինչո՞ւ Ռոքին չի կարող անմիջապես վերադարձնել Դամիանի գումարը։' },
      { es: '¿Qué significa la expresión «violín en bolsa» en este diálogo?', hy: 'Ի՞նչ է նշանակում «violín en bolsa» արտահայտությունն այս երկխոսության մեջ։' },
    ],
    miniExercise: {
      promptEs: '¿Qué hizo Rocky con su sueldo?',
      promptHy: 'Ի՞նչ արեց Ռոքին իր աշխատավարձի հետ։',
      options: [
        'Lo depositó en el banco.',
        'Se lo gastó.',
        'Se lo regaló a Ramón.',
        'Lo perdió en el convento.',
      ],
      correctIndex: 1,
      explanationHy: 'Ռոքին խոստովանում է. «Me gasté el sueldo» (Ամբողջ աշխատավարձս ծախսել եմ)։',
    },
  },
  {
    id: 4,
    startTime: 452,
    endTime: 614,
    timeRange: '07:32–10:14',
    title: 'El amor y los malentendidos',
    titleHy: 'Սերն ու թյուրիմացությունները',
    summaryEs:
      'Ramón coquetea con Marta para cumplir el favor de Socorro, provocando que Marta se ilusione. Victoria toma clases de tango con Rocky, y Milagros le jura a Lina que va a ignorar completamente a Ivo.',
    summaryHy:
      'Ռամոնը սիրախաղ է անում Մարտայի հետ՝ Սոկոռոյի խնդրանքը կատարելու համար, ինչի պատճառով Մարտան պատրանքներ է ունենում։ Վիկտորիան տանգոյի դաս է անում Ռոքիի հետ, իսկ Միլագրոսը Լինային խոստանում է ընդհանրապես չնկատել Իվոյին։',
    characters: ['Ramón', 'Marta', 'Lina', 'Victoria', 'Rocky', 'Milagros'],
    keyWords: [
      { es: 'hacerse la película', hy: 'երևակայել, ֆիլմ խաղալ' },
      { es: 'más claro echale agua', hy: 'լիովին ակնհայտ է' },
      { es: 'punto y aparte', hy: 'վերջակետ, թեման փակ է' },
      { es: 'tener que + infinitivo', hy: 'ստիպված լինել' },
    ],
    questions: [
      { es: '¿Cómo planea Milagros evitar a Ivo si trabajan en la misma casa?', hy: 'Ինչպե՞ս է Միլագրոսը պատրաստվում խուսափել Իվոյից, եթե նույն տանն են աշխատում։' },
      { es: '¿Por qué menciona Ramón a Carlos Gardel?', hy: 'Ինչո՞ւ է Ռամոնը հիշատակում Կառլոս Գարդելին։' },
    ],
    miniExercise: {
      promptEs: '¿Qué le advierte Lina a Milagros sobre Ivo?',
      promptHy: 'Ի՞նչ է զգուշացնում Լինան Միլագրոսին Իվոյի մասին։',
      options: [
        'Que lo va a tener que ver todos los días.',
        'Que Ivo se mudó de la mansión.',
        'Que Ivo la va a echar de la cocina.',
        'Que él no sabe jugar al fútbol.',
      ],
      correctIndex: 0,
      explanationHy: 'Լինան ասում է. «Lo vas a tener que ver todos los días»։',
    },
  },
  {
    id: 5,
    startTime: 616,
    endTime: 713,
    timeRange: '10:16–11:53',
    title: 'Las diferencias sociales',
    titleHy: 'Սոցիալական տարբերությունները',
    summaryEs:
      'Sor Catalina admira que Angélica no haya echado a Milagros y comenta que no es común que una madre rica acepte que su hijo ame a una mucama. Angélica se indigna ante los prejuicios y revela un gran secreto: su madre fue sirvienta.',
    summaryHy:
      'Քույր Կատալինան հիանում է, որ Անխելիկան չի հեռացրել Միլագրոսին և նշում է, որ սովորական չէ, երբ հարուստ մայրը չի առարկում որդու և սպասուհու սիրուն։ Անխելիկան վրդովվում է նախապաշարմունքներից և բացահայտում է իր գաղտնիքը. իր մայրը սպասուհի է եղել։',
    characters: ['Sor Catalina', 'Angélica'],
    keyWords: [
      { es: 'mucama / sirvienta', hy: 'տնային սպասուհի' },
      { es: 'oponerse a algo', hy: 'դեմ լինել ինչ-որ բանի' },
      { es: 'gente de segunda clase', hy: 'երկրորդ կարգի մարդիկ' },
      { es: 'colocar cartelitos', hy: 'պիտակավորել մարդկանց' },
    ],
    questions: [
      { es: '¿Qué opina Angélica sobre la gente que «coloca cartelitos en la frente»?', hy: 'Ի՞նչ կարծիք ունի Անխելիկան այն մարդկանց մասին, ովքեր «պիտակներ են փակցնում ճակատին»։' },
      { es: '¿Qué revelación hace Angélica al final de esta escena?', hy: 'Ի՞նչ բացահայտում է անում Անխելիկան այս տեսարանի վերջում։' },
    ],
    miniExercise: {
      promptEs: '¿Cuál era la profesión de la madre de Angélica?',
      promptHy: 'Ի՞նչ մասնագիտություն ուներ Անխելիկայի մայրը։',
      options: ['Médica', 'Sirvienta', 'Profesora', 'Abogada'],
      correctIndex: 1,
      explanationHy: 'Անխելիկան բացահայտում է. «Mi madre fue sirvienta»։',
    },
  },
  {
    id: 6,
    startTime: 724,
    endTime: 945,
    timeRange: '12:04–15:45',
    title: 'La historia de Angélica',
    titleHy: 'Անխելիկայի պատմությունը',
    summaryEs:
      'Tras una breve escena donde Damián halaga a Marta, Angélica le cuenta toda su vida a Sor Catalina: su padre era obrero, el patrón la educó tras la muerte de su madre y su marido la humilló y tuvo otra familia. Por eso comprende tanto a Rosario y a Milagros.',
    summaryHy:
      'Մարտայի հանդեպ Դամիանի շողոքորթությունից հետո Անխելիկան քույր Կատալինային պատմում է իր ամբողջ կյանքը. հայրը բանվոր էր, տանտերը նրան կրթեց մոր մահից հետո, իսկ ամուսինը նվաստացնում էր նրան ու ուրիշ ընտանիք ուներ։ Դրա համար էլ նա այդքան լավ է հասկանում Ռոսարիոյին ու Միլագրոսին։',
    characters: ['Marta', 'Damián', 'Angélica', 'Sor Catalina'],
    keyWords: [
      { es: 'hacerse cargo de alguien', hy: 'խնամքն իր վրա վերցնել' },
      { es: 'en el fondo', hy: 'հոգու խորքում' },
      { es: 'casarse por interés', hy: 'շահի համար ամուսնանալ' },
      { es: 'como si fuera un insulto', hy: 'կարծես վիրավորանք լիներ' },
    ],
    questions: [
      { es: '¿Dónde dice Angélica que está la verdadera fineza?', hy: 'Ըստ Անխելիկայի՝ որտե՞ղ է իրական նրբագեղությունը։' },
      { es: '¿Por qué sufrió tanto Angélica durante su matrimonio?', hy: 'Ինչո՞ւ է Անխելիկան այդքան տառապել իր ամուսնության ընթացքում։' },
    ],
    miniExercise: {
      promptEs: '¿Quién se hizo cargo de Angélica cuando murió su madre?',
      promptHy: 'Ո՞վ ստանձնեց Անխելիկայի խնամքը նրա մոր մահից հետո։',
      options: ['Su hermano mayor', 'El patrón de la casa', 'Sor Catalina', 'Su marido'],
      correctIndex: 1,
      explanationHy: 'Անխելիկան պատմում է. «El patrón quería mucho a mi madre. Y cuando ella murió, se hizo cargo de mí»։',
    },
  },
  {
    id: 7,
    startTime: 950,
    endTime: 1054,
    timeRange: '15:50–17:35',
    title: 'La hipocresía y los conflictos',
    titleHy: 'Կեղծավորությունն ու կոնֆլիկտները',
    summaryEs:
      'Milagros se desahoga con Lina criticando la hipocresía de quienes rezan en misa pero desprecian a los pobres. Por otro lado, Ramón rechaza ir al cine con Marta y le dice a Socorro que ya no aguanta engañar a su hija.',
    summaryHy:
      'Միլագրոսը Լինայի մոտ սիրտը թեթևացնում է՝ քննադատելով նրանց կեղծավորությունը, ովքեր եկեղեցում աղոթում են, բայց արհամարհում աղքատներին։ Մյուս կողմից, Ռամոնը մերժում է Մարտայի հետ կինո գնալ և ասում Սոկոռոյին, որ այլևս չի կարող խաբել նրա դստերը։',
    characters: ['Milagros', 'Lina', 'Marta', 'Ramón', 'Socorro'],
    keyWords: [
      { es: 'chupamedias', hy: 'քծնող (արգ.)' },
      { es: 'dar bola', hy: 'ուշադրություն դարձնել' },
      { es: 'ser un plomo', hy: 'ձանձրալի, նյարդայնացնող լինել' },
      { es: 'seguir + gerundio', hy: 'շարունակել (անել մի բան)' },
    ],
    questions: [
      { es: '¿Qué critica Milagros sobre algunas personas que van a la iglesia?', hy: 'Ի՞նչ է քննադատում Միլագրոսը եկեղեցի գնացող որոշ մարդկանց մեջ։' },
      { es: '¿Qué le pide Ramón a Socorro al terminar el favor?', hy: 'Ի՞նչ է խնդրում Ռամոնը Սոկոռոյից լավությունն ավարտելուց հետո։' },
    ],
    miniExercise: {
      promptEs: '¿Qué significa la frase de Ramón: «No seas plomo»?',
      promptHy: 'Ի՞նչ է նշանակում Ռամոնի «No seas plomo» արտահայտությունը։',
      options: [
        'No seas tan generosa.',
        'No seas pesada ni molesta.',
        'No te vayas de la casa.',
        'No llegues tarde al cine.',
      ],
      correctIndex: 1,
      explanationHy: 'Արգենտինայում «ser un plomo» նշանակում է ձանձրալի կամ նյարդայնացնող մարդ լինել։',
    },
  },
  {
    id: 8,
    startTime: 1055,
    endTime: 1156,
    timeRange: '17:35–19:16',
    title: 'Los planes de Año Nuevo',
    titleHy: 'Ամանորի ծրագրերը',
    summaryEs:
      'Ivo y Andrea planean pasar Año Nuevo juntos. Andrea comenta que piensa mudarse a la mansión para ahorrar el dinero del alquiler, pero Ivo insiste en pagar el departamento para mantener un espacio privado.',
    summaryHy:
      'Իվոն և Անդրեան պլանավորում են միասին անցկացնել Ամանորը։ Անդրեան ասում է, որ մտածում է տեղափոխվել առանձնատուն՝ վարձակալության գումարը խնայելու համար, բայց Իվոն պնդում է ինքը վճարել բնակարանի համար՝ առանձին տարածք պահելու նպատակով։',
    characters: ['Ivo', 'Andrea'],
    keyWords: [
      { es: 'alquiler', hy: 'վարձակալություն' },
      { es: 'ahorrar', hy: 'խնայել' },
      { es: 'departamento', hy: 'բնակարան (արգ.)' },
      { es: 'cerca tuyo', hy: 'քեզ մոտ (արգ.)' },
    ],
    questions: [
      { es: '¿Por qué quiere Andrea mudarse a la casa de Ivo?', hy: 'Ինչո՞ւ է Անդրեան ուզում տեղափոխվել Իվոյի տուն։' },
      { es: '¿Por qué Ivo le pide que no cancele el contrato del alquiler?', hy: 'Ինչո՞ւ է Իվոն խնդրում չչեղարկել վարձակալության պայմանագիրը։' },
    ],
    miniExercise: {
      promptEs: '¿Qué le ofrece Ivo a Andrea con respecto al departamento?',
      promptHy: 'Ի՞նչ է առաջարկում Իվոն Անդրեային բնակարանի վերաբերյալ։',
      options: [
        'Venderlo cuanto antes.',
        'Pagar él el alquiler para conservarlo.',
        'Alquilárselo a Rocky.',
        'Mudarse allí con toda la familia.',
      ],
      correctIndex: 1,
      explanationHy: 'Իվոն ասում է. «Quedate el departamento. Yo pago»։',
    },
  },
  {
    id: 9,
    startTime: 1158,
    endTime: 1403,
    timeRange: '19:18–23:23',
    title: 'El accidente en la construcción',
    titleHy: 'Դժբախտ պատահարը շինհրապարակում',
    summaryEs:
      'Damián interrumpe a Federico para darle una noticia terrible: se cayó una pared en la obra de Núñez y murió un obrero. Mientras Angélica y Bernardo recuerdan con dolor a Rosario, Ivo explota contra su padre acusándolo de asesino por ahorrar dinero.',
    summaryHy:
      'Դամիանը ընդհատում է Ֆեդերիկոյին սարսափելի լուրով. Նունյեսի շինհրապարակում պատ է փլվել և բանվոր է մահացել։ Մինչ Անխելիկան և Բեռնարդոն ցավով հիշում են Ռոսարիոյին, Իվոն պայթում է հոր վրա՝ մեղադրելով նրան փող խնայելու համար մարդ սպանելու մեջ։',
    characters: ['Federico', 'Damián', 'Angélica', 'Bernardo', 'Ivo'],
    keyWords: [
      { es: 'obrero', hy: 'բանվոր' },
      { es: 'aprovecharse de alguien', hy: 'օգտվել ինչ-որ մեկից' },
      { es: 'tener la culpa', hy: 'մեղավոր լինել' },
      { es: 'tener esperanza', hy: 'հույս ունենալ' },
    ],
    questions: [
      { es: '¿Qué ocurrió en el edificio de Núñez?', hy: 'Ի՞նչ պատահեց Նունյեսի շենքում։' },
      { es: '¿Por qué Bernardo sigue culpando a Federico por lo de Rosario?', hy: 'Ինչո՞ւ է Բեռնարդոն շարունակում մեղադրել Ֆեդերիկոյին Ռոսարիոյի հետ կատարվածի համար։' },
    ],
    miniExercise: {
      promptEs: '¿Qué le ordena Federico a Damián al final de la discusión con Ivo?',
      promptHy: 'Ի՞նչ է հրամայում Ֆեդերիկոն Դամիանին Իվոյի հետ վեճի վերջում։',
      options: [
        'Ir inmediatamente a la policía.',
        'Tapar el asunto y pagar para que no salga en primera plana.',
        'Llamar a Milagros.',
        'Cerrar la empresa constructora.',
      ],
      correctIndex: 1,
      explanationHy: 'Ֆեդերիկոն հրամայում է. «Hay que hacer lo que se pueda para tapar este asunto... que no sea noticia de primera plana»։',
    },
  },
  {
    id: 10,
    startTime: 1412,
    endTime: 1502,
    timeRange: '23:32–25:02',
    title: 'Milagros y sus sentimientos',
    titleHy: 'Միլագրոսն ու նրա զգացմունքները',
    summaryEs:
      'En el desayuno del servicio, Milagros no tiene hambre y rechaza la idea de volverse una «dama». Lina nota que está rara y recuerda haberla visto llorando; Mili confiesa que lloró de emoción porque Angélica la llamó «querida».',
    summaryHy:
      'Աշխատակիցների նախաճաշի ժամանակ Միլագրոսը չի ուտում և մերժում է «տիկին» դառնալու միտքը։ Լինան նկատում է, որ նա տարօրինակ է ու հիշում է նրա լացը. Միլին խոստովանում է, որ հուզմունքից է լաց եղել, երբ Անխելիկան իրեն «սիրելիս» է ասել։',
    characters: ['Socorro', 'Gloria', 'Lina', 'Milagros'],
    keyWords: [
      { es: 'de emoción', hy: 'հուզմունքից' },
      { es: 'la Doña', hy: 'տիկինը' },
      { es: 'guita / gente de plata', hy: 'փող / հարուստ մարդիկ' },
      { es: 'venir bien', hy: 'օգտակար լինել' },
    ],
    questions: [
      { es: '¿Por qué dice Milagros que prefiere jugar a la pelota antes que ser una dama?', hy: 'Ինչո՞ւ է Միլագրոսն ասում, որ նախընտրում է գնդակ խաղալ, քան տիկին դառնալ։' },
      { es: '¿Por qué le cuesta creer a Milagros que Angélica la quiera de verdad?', hy: 'Ինչո՞ւ է Միլագրոսի համար դժվար հավատալ, որ Անխելիկան իրեն իրոք սիրում է։' },
    ],
    miniExercise: {
      promptEs: '¿Por qué asegura Milagros que lloró en la sala?',
      promptHy: 'Ըստ Միլագրոսի՝ ինչո՞ւ էր նա լաց լինում սրահում։',
      options: [
        'Porque perdió un partido de fútbol.',
        'De emoción, porque la Doña la llamó «querida».',
        'Porque Lina la retó.',
        'Porque no le gustó el desayuno.',
      ],
      correctIndex: 1,
      explanationHy: 'Միլին ասում է. «De emoción porque la Doña me llamó querida»։',
    },
  },
  {
    id: 11,
    startTime: 1519,
    endTime: 1646,
    timeRange: '25:19–27:26',
    title: 'Los secretos y el cariño',
    titleHy: 'Գաղտնիքներն ու կապվածությունը',
    summaryEs:
      'Milagros encuentra a Pablo triste y conversan sobre sus secretos. Pablo confirma que la quiere y que no le importa que sea mucama, pero admite que aún extraña a su exnovia, lo que hace dudar a Mili.',
    summaryHy:
      'Միլագրոսը տեսնում է, որ Պաբլոն տխուր է, և նրանք խոսում են իրենց գաղտնիքների մասին։ Պաբլոն հաստատում է, որ սիրում է նրան և կարևոր չէ, որ նա սպասուհի է, բայց խոստովանում է, որ դեռ կարոտում է իր նախկին ընկերուհուն, ինչը կասկածի տակ է դնում Միլիին։',
    characters: ['Milagros', 'Pablo'],
    keyWords: [
      { es: 'un montón de secretos', hy: 'մի կույտ գաղտնիքներ' },
      { es: 'es más', hy: 'ավելին' },
      { es: 'estaríamos casados', hy: 'ամուսնացած կլինեինք' },
      { es: 'divina', hy: 'հրաշալի (արգ.)' },
    ],
    questions: [
      { es: '¿Qué pregunta directa le hace Milagros a Pablo al final de la escena?', hy: 'Ի՞նչ ուղիղ հարց է տալիս Միլագրոսը Պաբլոյին տեսարանի վերջում։' },
      { es: '¿Qué condicional usa Pablo para hablar de su exnovia?', hy: 'Ի՞նչ պայմանական կառույց է օգտագործում Պաբլոն իր նախկին ընկերուհու մասին խոսելիս։' },
    ],
    miniExercise: {
      promptEs: 'Completa la frase de Pablo: «Ahora estaríamos casados si no ______ por lo que pasó».',
      promptHy: 'Լրացրու Պաբլոյի նախադասությունը. «Հիմա ամուսնացած կլինեինք, եթե չլիներ տեղի ունեցածը»։',
      options: ['es', 'fuera', 'será', 'fue'],
      correctIndex: 1,
      explanationHy: '2-րդ տիպի պայմանական նախադասության մեջ «si»-ից հետո դրվում է Imperfecto de subjuntivo՝ «si no fuera»։',
    },
  },
  {
    id: 12,
    startTime: 1649,
    endTime: 1724,
    timeRange: '27:29–28:43',
    title: 'La falsa herencia',
    titleHy: 'Կեղծ ժառանգությունը',
    summaryEs:
      'Ramón le confiesa a Marta que la historia de la herencia era una mentira para llamar la atención de otra mujer. Al enterarse de que no tiene un peso, Marta lo insulta y demuestra ante su madre que solo le interesaba el dinero.',
    summaryHy:
      'Ռամոնը Մարտային խոստովանում է, որ ժառանգության պատմությունը սուտ էր՝ մեկ ուրիշ կնոջ ուշադրությունը գրավելու համար։ Իմանալով, որ նա փող չունի, Մարտան վիրավորում է նրան և մոր առաջ ապացուցում, որ իրեն միայն փողն էր հետաքրքրում։',
    characters: ['Ramón', 'Socorro', 'Marta'],
    keyWords: [
      { es: 'herencia', hy: 'ժառանգություն' },
      { es: 'no tener un peso', hy: 'ոչ մի կոպեկ չունենալ' },
      { es: 'dar bolilla', hy: 'ուշադրություն դարձնել' },
      { es: 'fracasado', hy: 'անհաջողակ' },
    ],
    questions: [
      { es: '¿Para quién inventó realmente Ramón lo de la herencia?', hy: 'Ո՞ւմ համար էր Ռամոնն իրականում հորինել ժառանգության պատմությունը։' },
      { es: '¿Cómo reacciona Marta al saber que Ramón solo vive de su sueldo?', hy: 'Ինչպե՞ս է արձագանքում Մարտան՝ իմանալով, որ Ռամոնը միայն աշխատավարձով է ապրում։' },
    ],
    miniExercise: {
      promptEs: '¿Qué significa «no tenés un peso»?',
      promptHy: 'Ի՞նչ է նշանակում «no tenés un peso» արտահայտությունը։',
      options: [
        'No tenés nada de dinero.',
        'No pesás mucho.',
        'No tenés trabajo.',
        'No querés viajar.',
      ],
      correctIndex: 0,
      explanationHy: 'Արգենտինայում «no tener un peso» նշանակում է ոչ մի կոպեկ չունենալ։',
    },
  },
  {
    id: 13,
    startTime: 1726,
    endTime: 1868,
    timeRange: '28:46–31:08',
    title: 'Las clases y las relaciones',
    titleHy: 'Դասերն ու հարաբերությունները',
    summaryEs:
      'Angélica le da a Milagros una clase de buen hablar, pero Ivo entra alterado y echa a Mili para contarle a su abuela que murió un obrero. Luego, Socorro habla con Ramón y confiesa que se alegra de que la herencia fuera falsa porque así él no se irá.',
    summaryHy:
      'Անխելիկան Միլագրոսին ճիշտ խոսելու դաս է տալիս, բայց Իվոն մտնում է հուզված և խնդրում է Միլիին դուրս գալ՝ տատիկին բանվորի մահվան մասին ասելու համար։ Հետո Սոկոռոն խոսում է Ռամոնի հետ և խոստովանում, որ ուրախ է, քանի որ այդպես նա տնից չի գնա։',
    characters: ['Angélica', 'Milagros', 'Ivo', 'Socorro', 'Ramón'],
    keyWords: [
      { es: 'estar de humor', hy: 'տրամադրություն ունենալ' },
      { es: 'andate', hy: 'գնա (voseo)' },
      { es: 'la plata va y viene', hy: 'փողը գալիս է ու գնում' },
      { es: 'en el fondo', hy: 'հոգու խորքում' },
    ],
    questions: [
      { es: '¿Qué palabra corrige Angélica durante la clase de Milagros?', hy: 'Ո՞ր բառն է ուղղում Անխելիկան Միլագրոսի դասի ընթացքում։' },
      { es: '¿Por qué Socorro tiene miedo de empezar una relación con un hombre?', hy: 'Ինչո՞ւ է Սոկոռոն վախենում տղամարդու հետ հարաբերություն սկսելուց։' },
    ],
    miniExercise: {
      promptEs: '¿Por qué le da alegría a Socorro que lo de la herencia haya sido mentira?',
      promptHy: 'Ինչո՞ւ է Սոկոռոյին ուրախացնում, որ ժառանգությունը սուտ է եղել։',
      options: [
        'Porque así Ramón no se va de la casa.',
        'Porque ella quería la herencia.',
        'Porque Martita se fue de viaje.',
        'Porque no le gusta el dinero.',
      ],
      correctIndex: 0,
      explanationHy: 'Սոկոռոն ասում է. «Porque así no se va de casa»։',
    },
  },
  {
    id: 14,
    startTime: 1875,
    endTime: 2093,
    timeRange: '31:15–34:53',
    title: 'Los problemas familiares y laborales',
    titleHy: 'Ընտանեկան և աշխատանքային խնդիրները',
    summaryEs:
      'Luisa exige saber qué pasó en la empresa porque tiene derecho como socia y esposa. Ivo discute con Damián sintiéndose cómplice de la muerte del obrero, Federico echa a Bernardo por intentar consolarlo, y Rocky y Ramón ensayan una serenata fallida sin mariachis.',
    summaryHy:
      'Լուիսան պահանջում է իմանալ՝ ինչ է պատահել ընկերությունում, քանի որ իրավունք ունի որպես բաժնետեր և կին։ Իվոն վիճում է Դամիանի հետ՝ իրեն մեղավոր զգալով բանվորի մահվան համար, Ֆեդերիկոն վռնդում է Բեռնարդոյին, իսկ Ռոքին ու Ռամոնը փորձում են սերենադ երգել առանց մարիաչիների։',
    characters: ['Luisa', 'Damián', 'Ivo', 'Federico', 'Bernardo', 'Rocky', 'Ramón'],
    keyWords: [
      { es: 'tener derecho a', hy: 'իրավունք ունենալ' },
      { es: 'por adelantado', hy: 'կանխավճարով, նախապես' },
      { es: 'a no ser que', hy: 'եթե միայն չ...' },
      { es: 'pincharse', hy: 'ձախողվել (արգ.)' },
    ],
    questions: [
      { es: '¿Por qué no llegaron los mariachis contratados por Ramón?', hy: 'Ինչո՞ւ չեկան Ռամոնի հրավիրած մարիաչիները։' },
      { es: '¿Por qué Ivo se siente tan culpable por el accidente?', hy: 'Ինչո՞ւ է Իվոն իրեն այդքան մեղավոր զգում դժբախտ պատահարի համար։' },
    ],
    miniExercise: {
      promptEs: '¿Por qué cree Ramón que los mariachis se enojaron?',
      promptHy: 'Ինչո՞ւ է Ռամոնը կարծում, որ մարիաչիները բարկացել են։',
      options: [
        'Porque no les pagó por adelantado.',
        'Porque se olvidó la dirección.',
        'Porque llovía demasiado.',
        'Porque Socorro canceló la serenata.',
      ],
      correctIndex: 0,
      explanationHy: 'Ռամոնն ասում է. «A no ser que se hayan encabronado porque no les pagué por adelantado»։',
    },
  },
  {
    id: 15,
    startTime: 2096,
    endTime: 2303,
    timeRange: '34:56–38:23',
    title: 'Las consecuencias del accidente',
    titleHy: 'Դժբախտ պատահարի հետևանքները',
    summaryEs:
      'Angélica no puede acompañar a Milagros al partido porque está afectada por su hijo y su nieto. Luisa y Federico tienen una pelea brutal donde sale a la luz el secreto del origen de Ivo. Damián consigue 10.000 pesos para la viuda, pero por teléfono solo le ofrece 5.000.',
    summaryHy:
      'Անխելիկան չի կարող ուղեկցել Միլագրոսին խաղին, քանի որ ծանր է տանում որդու և թոռան վիճակը։ Լուիսան և Ֆեդերիկոն դաժան վիճում են, որտեղ բացահայտվում է Իվոյի ծագման գաղտնիքը։ Դամիանը վերցնում է 10.000 պեսո այրու համար, բայց հեռախոսով առաջարկում է միայն 5.000։',
    characters: ['Milagros', 'Angélica', 'Luisa', 'Federico', 'Damián'],
    keyWords: [
      { es: 'decepcionado', hy: 'հիասթափված' },
      { es: 'hacer caso', hy: 'լսել, հաշվի առնել' },
      { es: 'a pie de página', hy: 'էջի ներքևի հատվածում' },
      { es: 'de lo contrario', hy: 'հակառակ դեպքում' },
      { es: 'solventar los gastos', hy: 'հոգալ ծախսերը' },
    ],
    questions: [
      { es: '¿Cuánto dinero pide Damián a Federico y cuánto le ofrece realmente a la viuda?', hy: 'Որքա՞ն գումար է Դամիանը վերցնում Ֆեդերիկոյից և որքա՞ն է իրականում առաջարկում այրուն։' },
      { es: '¿Qué secreto familiar se revela durante la pelea entre Luisa y Federico?', hy: 'Ի՞նչ ընտանեկան գաղտնիք է բացահայտվում Լուիսայի և Ֆեդերիկոյի վեճի ժամանակ։' },
    ],
    miniExercise: {
      promptEs: '¿Dónde salió la noticia del accidente según Damián?',
      promptHy: 'Ըստ Դամիանի՝ թերթի ո՞ր հատվածում տպագրվեց դժբախտ պատահարի լուրը։',
      options: [
        'En la tapa del diario con foto grande.',
        'En un recuadro chiquitito a pie de página, en policiales.',
        'En la sección de deportes.',
        'En todos los canales de televisión.',
      ],
      correctIndex: 1,
      explanationHy: 'Դամիանն ասում է. «En policiales, un recuadro así chiquitito, a pie de página»։',
    },
  },
  {
    id: 16,
    startTime: 2317,
    endTime: 2507,
    timeRange: '38:37–41:47',
    title: 'La revancha y los sentimientos de Ivo',
    titleHy: 'Պատասխան խաղն ու Իվոյի զգացմունքները',
    summaryEs:
      'Milagros va a buscar a Ivo para saber si jugará la revancha de fútbol. Ivo, devastado por la culpa y los materiales de segunda que usó su padre, le pide que se vaya, pero finalmente se quiebra emocionalmente, la llama «Mili» y la besa.',
    summaryHy:
      'Միլագրոսը գնում է Իվոյի մոտ՝ իմանալու, թե արդյոք նա կխաղա պատասխան հանդիպումը։ Մեղքի զգացումից և հոր օգտագործած անորակ շինանյութից կոտրված՝ Իվոն խնդրում է նրան գնալ, բայց վերջում հուզվում է, նրան անվանում է «Միլի» և համբուրում է նրան։',
    characters: ['Milagros', 'Ivo', 'Andrea', 'Damián'],
    keyWords: [
      { es: 'revancha', hy: 'պատասխան հանդիպում' },
      { es: 'fallarle a alguien', hy: 'հուսախաբ անել' },
      { es: 'materiales de segunda', hy: 'անորակ շինանյութ' },
      { es: 'respiración boca a boca', hy: 'արհեստական շնչառություն' },
    ],
    questions: [
      { es: '¿Por qué Milagros se sorprende cuando Ivo la llama «Mili»?', hy: 'Ինչո՞ւ է Միլագրոսը զարմանում, երբ Իվոն իրեն «Միլի» է կանչում։' },
      { es: '¿Qué le responde Milagros en broma después del beso final?', hy: 'Ի՞նչ կատակ է անում Միլագրոսը վերջին համբույրից հետո։' },
    ],
    miniExercise: {
      promptEs: '¿Por qué se siente tan culpable Ivo en esta escena final?',
      promptHy: 'Ինչո՞ւ է Իվոն իրեն այդքան մեղավոր զգում այս վերջին տեսարանում։',
      options: [
        'Porque perdió el partido anterior.',
        'Porque murió un obrero al usar materiales de segunda en la obra.',
        'Porque discutió con Andrea.',
        'Porque olvidó el cumpleaños de Angélica.',
      ],
      correctIndex: 1,
      explanationHy: 'Իվոն ասում է. «¿Acaso Dios compró materiales de segunda para que la ganancia fuera mayor?»։',
    },
  },
];
