// Datos públicos del proyecto Supabase (la clave publishable puede ir en el código).
export const SUPABASE_URL = 'https://tuntcevtgpzaucvxvlzd.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_J7MbunuyfPi4snFEIg7nvQ_UfEtW3nl';

// Precios de la página pública (se editan aquí; son los mismos para todos los cursos).
export const PRECIOS = {
  mensual: { precio: '$14,90', periodo: ' / mes' },
  anual: { precio: '$129', periodo: ' / año', nota: 'equivale a $10,75 al mes (ahorras 28 %)' },
  nivel: { precio: '$79', periodo: ' pago único' },
};

// Suscripción (página pública Abecé). Sin renovación automática: el alumno paga cada periodo con el botón de pago.
//   mensual, anual:   precio por un idioma, en dólares
//   nivel:            precio de un nivel completo de un idioma (pago único); con varios idiomas se aplica el mismo descuento
//   descuentoIdiomas: descuento si elige varios idiomas, según cuántos (2 = 15 %, 3 o más = 25 %)
//   diasGracia:       días de acceso después de la fecha de pago; si no paga, se cierra el acceso hasta que pague
export const SUSCRIPCION = { mensual: 14.90, anual: 129, nivel: 79, descuentoIdiomas: { 2: 0.15, 3: 0.25 }, diasGracia: 14 };
export const MARCA = 'Abecé';

// Pago en línea con la Cajita de Payphone (función «pago» en Supabase; el monto se calcula allá, con los mismos precios de SUSCRIPCION).
//   activo: false = «Tu plan» dice que el pago en línea llega pronto; true = muestra la Cajita de Payphone al alumno con sesión
//   prueba: true = aunque activo sea false, la Cajita aparece para la docente y para quien abra «Tu plan» con &prueba=1 en el enlace
//           (ej. #/pagar?plan=mensual&idiomas=ru&prueba=1). Sirve para probar en abece.ec sin abrir los pagos al público.
export const PAGOS = { activo: true, prueba: false };   // 23 dic: Aleks «Abrir pagos» (Payphone en producción)

// Biblioteca de lectura: libros en el idioma de cada curso (se suben en «Biblioteca», menú de la docente).
//   alumnos:          false = solo la docente la ve (en preparación); true = al terminar una lección, el alumno ve «O puedes leer un libro:»
//                     (abrirla también pide un SQL nuevo en Supabase: hoy la base solo deja leer los libros a la docente)
//   maxDesconocidas:  parte máxima de las palabras del libro que el alumno todavía no conoce (0.02 = 2 %)
//   portadasMax:      cuántas portadas se muestran, como máximo, al terminar una lección
export const BIBLIOTECA = { alumnos: false, maxDesconocidas: 0.02, portadasMax: 4 };

// Tracks por área, desde B1 (todos los idiomas): el alumno sigue el track general o uno especializado (médicos, periodistas…).
// Un track especializado cubre lo que piden los estándares del nivel, con lecciones, vocabulario y situaciones del área.
//   alumnos:    true = el alumno elige su track al llegar a «desdeNivel» y lo cambia en «Mi cuenta». Un track se le ofrece solo si el curso
//               está abierto al público (activo) y el nivel de sus lecciones ya está a la venta (nivelesALaVenta); la docente puede
//               asignar cualquier track en la ficha del alumno (sirve para probar). false = ningún alumno elige
//   desdeNivel: primer nivel con tracks; antes de él todos siguen el general
//   lista:      código del track → nombre visible. El código es el valor de la columna «track» (hojas Escenarios, Ejercicios, Vocabulario,
//               Materiales); vacía = general. Un track aparece en un curso cuando ya tiene lecciones de ese curso desde «desdeNivel».
//   Un alumno de un track ve las lecciones de su track y, del general, solo las que enseñan reglas que su track todavía no cubre en ese nivel.
export const TRACKS = {
  alumnos: true,
  desdeNivel: 'B1',
  lista: {
    medicina: 'Medicina y salud',
    periodismo: 'Periodismo y comunicación',
  },
};

// Cursos de la plataforma: un solo sitio y una sola cuenta para todos los idiomas.
// Cada alumno se inscribe en cada curso por separado (tabla «matriculas» en Supabase, SQL 26).
//   activo:          false = solo lo ve la docente (curso en preparación)
//   slug:            enlace propio del curso para publicidad: …/?curso=ingles
//   carpetaMedios:   carpeta de sus audios e imágenes en Supabase Storage ('' = raíz, la del ruso)
//   formas, ubicacion: archivos propios del curso (formas de palabras y banco de la prueba de ubicación)
//   nivelesALaVenta: niveles que ya se pueden comprar; los demás aparecen como «próximamente»
//   idioma:          todo lo propio del idioma; no hay valores por defecto de otro idioma
//                    (direccion: 'rtl' para idiomas que se escriben de derecha a izquierda, como el árabe y el hebreo)
// Para agregar un curso: una fila en la tabla «cursos» de Supabase (id, nombre, nombre_curso, voz) y un bloque aquí con el mismo id.
export const CURSOS = {
  ru: {
    activo: true,
    nombreCurso: 'Ruso desde cero',
    slug: 'ruso',
    carpetaMedios: '',
    formas: 'formas.json',
    ubicacion: 'ubicacion.json',
    nivelesALaVenta: ['A1'],
    idioma: {
      codigo: 'ru',                // código ISO: voz del dispositivo, transcripción y corrección con IA
      voz: 'ru-RU',                // voz del dispositivo
      transcripcion: 'rus',        // código de idioma para ElevenLabs (transcripción de clases)
      nombre: 'ruso',              // «escribe en ruso», «nivel A1 de ruso»
      adjetivoF: 'rusa',           // «voz rusa», «letras rusas», «lengua rusa»
      nombreSistema: 'Ruso',       // nombre del idioma en los menús de Android, iPhone y Mac
      nombreNativo: 'Русский',     // nombre del idioma en Windows
      letras: 'а-яё',              // letras del idioma (minúsculas, rango para expresiones regulares) para reconocer sus palabras
      alfabetoPropio: true,        // alfabeto distinto del español: lección de letras, teclado en pantalla y guía de teclado
      // grupos del alfabeto: [ejercicio de cada grupo, letras]. Ninguna regla aparece antes de conocer sus letras. Vacío = sin alfabeto.
      alfabeto: [['EJ0003', 'АОКМТС'], ['EJ0007', 'РУВХН'], ['EJ0013', 'БИЛГПДФЗЭ'], ['EJ0018', 'ЖЧЦШЩЮЯЁЙЫЬЪЕ']],
      teclado: ['йцукенгшщзхъ', 'фывапролджэ', 'ячсмитьбюё'],   // teclado en pantalla (filas); null = sin teclado
      cursiva: true,               // letra cursiva propia (trazo de letras manuscritas)
      equivalencias: [['ё', 'е']], // letras que se aceptan como iguales al corregir y al buscar palabras
      saludo: 'Привет',            // «Привет, Ana!» en el inicio
      bienvenidaNativa: '¡Добро пожаловать',
      felicitacion: 'Поздравляем!',
      vamos: 'Поехали!',
      pruebaVoz: 'Привет!',        // frase para probar la voz del dispositivo
      sobreMi: 'Расскажи о себе',  // título del texto de la prueba de ubicación
      escribeAqui: 'Пиши здесь…',
      examenOficial: 'ТРКИ',       // examen oficial de referencia (el certificado de la plataforma no lo reemplaza)
      // Lecciones: la prueba gratis abre solo LECCIONES_PRUEBA; LECCIONES_INICIO no cuentan como «ya avanzó» para la prueba de ubicación
      leccionesPrueba: ['E01'],
      leccionesInicio: ['E01', 'E01B', 'E03'],
      // textos de la página pública y la bienvenida
      heroe: 'Aprende ruso desde cero, a tu ritmo',
      publico: 'Curso para hispanohablantes',
      pruebaIncluye: 'Primera lección completa: primeras letras, sonidos, letra cursiva y primeras palabras',
      primerasLecciones: [
        ['Primeras palabras', 'las primeras letras (А, М, О, К, С, Т…), cómo suena cada una, la letra cursiva, tus primeras palabras parecidas al español y cómo decir «esto es…» (это).'],
        ['Curso fonético', 'el resto del alfabeto, con sus sonidos, su cursiva y las reglas de pronunciación.'],
        ['«Привет! Как тебя зовут?»', 'saludar, presentarte, preguntar «¿cómo te llamas?» y videos cortos de clase.'],
      ],
      finPrueba: '¡Ya lees tus primeras palabras en ruso!',
      ejemploAcento: 'заво́д',     // ejemplo de palabra con tilde de acento en el editor de palabras
    },
  },
  en: {
    activo: true,
    nombreCurso: 'Inglés desde cero',
    slug: 'ingles',
    carpetaMedios: 'en/',
    formas: 'en/formas.json',
    ubicacion: 'en/ubicacion.json',
    nivelesALaVenta: [],
    idioma: {
      codigo: 'en',                // código ISO
      voz: 'en-US',                // voz del dispositivo (inglés de EE. UU.; 'en-GB' para británico)
      transcripcion: 'eng',        // código de idioma para ElevenLabs (transcripción de clases)
      nombre: 'inglés',            // «escribe en inglés», «nivel A1 de inglés»
      adjetivoF: 'inglesa',        // «voz inglesa»
      nombreSistema: 'Inglés',     // nombre del idioma en los menús de Android, iPhone y Mac
      nombreNativo: 'English',     // nombre del idioma en Windows
      letras: "a-z'",              // letras del idioma (rango para expresiones regulares); el apóstrofo une don't, I'm
      alfabetoPropio: false,       // mismo alfabeto que el español: sin lección de letras, sin teclado en pantalla
      alfabeto: [],
      teclado: null,
      cursiva: false,
      equivalencias: [],
      saludo: 'Hi',                // «Hi, Ana!» en el inicio
      bienvenidaNativa: 'Welcome',
      felicitacion: 'Congratulations!',
      vamos: "Let's go!",
      pruebaVoz: 'Hello!',         // frase para probar la voz del dispositivo
      sobreMi: 'Tell me about yourself',
      escribeAqui: 'Write here…',
      examenOficial: '',           // examen oficial de referencia; vacío por ahora
      leccionesPrueba: ['E01'],    // se ajusta al crear las lecciones A1
      leccionesInicio: ['E01'],
      heroe: 'Aprende inglés desde cero, a tu ritmo',
      publico: 'Curso para hispanohablantes',
      pruebaIncluye: 'Primera lección completa',   // se precisa al crear las lecciones A1
      primerasLecciones: [],       // [título, qué aprende] de las primeras lecciones, para la página pública
      finPrueba: '¡Ya dices tus primeras frases en inglés!',
      ejemploAcento: '',           // inglés no usa tilde de acento
    },
  },
  fr: {
    activo: true,
    nombreCurso: 'Francés desde cero',
    slug: 'frances',
    carpetaMedios: 'fr/',
    formas: 'fr/formas.json',
    ubicacion: 'fr/ubicacion.json',
    nivelesALaVenta: [],
    idioma: {
      codigo: 'fr',                // código ISO
      voz: 'fr-FR',                // voz del dispositivo (francés de Francia)
      transcripcion: 'fra',        // código de idioma para ElevenLabs (transcripción de clases)
      nombre: 'francés',           // «escribe en francés», «nivel A1 de francés»
      adjetivoF: 'francesa',       // «voz francesa»
      nombreSistema: 'Francés',    // nombre del idioma en los menús de Android, iPhone y Mac
      nombreNativo: 'Français',    // nombre del idioma en Windows
      letras: "a-zàâæçéèêëîïôœùûüÿ'",  // letras del idioma con acentos; el apóstrofo une l'ami, j'ai
      alfabetoPropio: false,       // mismo alfabeto que el español: sin lección de letras, sin teclado en pantalla
      alfabeto: [],
      teclado: null,
      cursiva: false,
      equivalencias: [],
      saludo: 'Salut',             // «Salut, Ana !» en el inicio
      bienvenidaNativa: 'Bienvenue',
      felicitacion: 'Félicitations !',
      vamos: 'Allons-y !',
      pruebaVoz: 'Bonjour !',      // frase para probar la voz del dispositivo
      sobreMi: 'Parle-moi de toi',
      escribeAqui: 'Écris ici…',
      examenOficial: 'DELF',       // examen oficial de referencia (el certificado de la plataforma no lo reemplaza)
      leccionesPrueba: ['E01'],
      leccionesInicio: ['E01'],
      heroe: 'Aprende francés desde cero, a tu ritmo',
      publico: 'Curso para hispanohablantes',
      pruebaIncluye: 'Primera lección completa',
      primerasLecciones: [],       // [título, qué aprende] de las primeras lecciones, para la página pública
      finPrueba: '¡Ya dices tus primeras frases en francés!',
      ejemploAcento: '',           // francés no marca el acento tónico
    },
  },
  ar: {
    activo: false,                 // en preparación: solo lo ve la docente (no aparece en la página pública ni en el menú del alumno)
    nombreCurso: 'Árabe desde cero',
    slug: 'arabe',
    carpetaMedios: 'ar/',
    formas: 'ar/formas.json',
    ubicacion: 'ar/ubicacion.json',
    nivelesALaVenta: [],
    idioma: {
      codigo: 'ar',                // código ISO
      voz: 'ar-SA',                // voz del dispositivo (árabe estándar moderno)
      transcripcion: 'ara',        // código de idioma para ElevenLabs (transcripción de clases)
      nombre: 'árabe',             // «escribe en árabe», «nivel A1 de árabe»
      adjetivoF: 'árabe',          // «voz árabe», «letras árabes»
      nombreSistema: 'Árabe',      // nombre del idioma en los menús de Android, iPhone y Mac
      nombreNativo: 'العربية',     // nombre del idioma en Windows
      direccion: 'rtl',            // se escribe de derecha a izquierda: cada línea en árabe se alinea a la derecha
      letras: 'ء-يً-ْٰٱ',          // letras árabes (ء…ي) y signos de vocal (harakat) para reconocer sus palabras
      alfabetoPropio: true,        // alfabeto distinto del español: lección de letras, teclado en pantalla y guía de teclado
      // grupos del alfabeto [primer ejercicio «Letra nueva» del grupo, letras], según las lecciones 2–7 del manual reescrito
      alfabeto: [['EJ0031', 'بتثدذرز'], ['EJ0074', 'سشنملك'], ['EJ0112', 'فقجخوي'], ['EJ0149', 'ءه'], ['EJ0189', 'حعغ'], ['EJ0231', 'طظصضة']],
      teclado: ['ضصثقفغعهخحجد', 'شسيبلاتنمكط', 'ذئءؤرىةوزظأإآ'],   // teclado árabe estándar (filas)
      cursiva: false,              // el árabe no tiene cursiva aparte: su letra ya es ligada
      // al corregir y buscar palabras: vocales cortas (harakat) opcionales y alif con hamza igual a alif
      equivalencias: [['\u064B', ''], ['\u064C', ''], ['\u064D', ''], ['\u064E', ''], ['\u064F', ''], ['\u0650', ''], ['\u0651', ''], ['\u0652', ''], ['\u0640', ''],
        ['أ', 'ا'], ['إ', 'ا'], ['آ', 'ا'], ['ٱ', 'ا']],
      saludo: 'مرحبا',             // «مرحبا, Ana!» en el inicio
      bienvenidaNativa: 'أهلاً وسهلاً',
      felicitacion: 'مبروك!',
      vamos: 'هيا بنا!',
      pruebaVoz: 'مرحبا!',         // frase para probar la voz del dispositivo
      sobreMi: 'حدّثني عن نفسك',   // título del texto de la prueba de ubicación
      escribeAqui: 'اكتب هنا…',
      examenOficial: '',           // examen oficial de referencia; vacío por ahora
      leccionesPrueba: ['E01'],    // se ajusta al crear las lecciones A1
      leccionesInicio: ['E01'],
      heroe: 'Aprende árabe desde cero, a tu ritmo',
      publico: 'Curso para hispanohablantes',
      pruebaIncluye: 'Primera lección completa',   // se precisa al crear las lecciones A1
      primerasLecciones: [],       // [título, qué aprende] de las primeras lecciones, para la página pública
      finPrueba: '¡Ya lees tus primeras palabras en árabe!',
      ejemploAcento: '',           // el árabe no marca el acento tónico
    },
  },
  tr: {
    activo: false,                 // en preparación: solo lo ve la docente (no aparece en la página pública ni en el menú del alumno)
    nombreCurso: 'Turco desde cero',
    slug: 'turco',
    carpetaMedios: 'tr/',
    formas: 'tr/formas.json',
    ubicacion: 'tr/ubicacion.json',
    nivelesALaVenta: [],
    idioma: {
      codigo: 'tr',                // código ISO
      voz: 'tr-TR',                // voz del dispositivo (turco de Turquía)
      transcripcion: 'tur',        // código de idioma para ElevenLabs (transcripción de clases)
      nombre: 'turco',             // «escribe en turco», «nivel A1 de turco»
      adjetivoF: 'turca',          // «voz turca», «letras turcas»
      nombreSistema: 'Turco',      // nombre del idioma en los menús de Android, iPhone y Mac
      nombreNativo: 'Türkçe',      // nombre del idioma en Windows
      letras: 'a-zçğıöşüâîû',      // alfabeto latino con letras turcas (ç ğ ı ö ş ü) y circunflejo de préstamos (â î û)
      alfabetoPropio: false,       // alfabeto latino: sin lección de letras
      alfabeto: [],
      teclado: ['çğıöşüâ'],        // fila de letras turcas en pantalla para quien no tiene teclado turco (I mayúscula = ı; İ se escribe I)
      cursiva: false,
      // al corregir y buscar palabras: el punto de İ (se pierde al pasar a minúscula) y ı = i; ç ğ ö ş ü ya se aceptan sin signo
      equivalencias: [['\u0307', ''], ['ı', 'i']],
      saludo: 'Merhaba',           // «Merhaba, Ana!» en el inicio
      bienvenidaNativa: 'Hoş geldin',
      felicitacion: 'Tebrikler!',
      vamos: 'Haydi!',
      pruebaVoz: 'Merhaba!',       // frase para probar la voz del dispositivo
      sobreMi: 'Bana kendinden bahset',   // título del texto de la prueba de ubicación
      escribeAqui: 'Buraya yaz…',
      examenOficial: '',           // examen oficial de referencia; vacío por ahora
      leccionesPrueba: ['E01'],    // se ajusta al crear las lecciones A1
      leccionesInicio: ['E01'],
      heroe: 'Aprende turco desde cero, a tu ritmo',
      publico: 'Curso para hispanohablantes',
      pruebaIncluye: 'Primera lección completa',   // se precisa al crear las lecciones A1
      primerasLecciones: [],       // [título, qué aprende] de las primeras lecciones, para la página pública
      finPrueba: '¡Ya dices tus primeras frases en turco!',
      ejemploAcento: '',           // el turco no marca el acento tónico
    },
  },
  he: {
    activo: false,                 // en preparación: solo lo ve la docente (no aparece en la página pública ni en el menú del alumno)
    nombreCurso: 'Hebreo desde cero',
    slug: 'hebreo',
    carpetaMedios: 'he/',
    formas: 'he/formas.json',
    ubicacion: 'he/ubicacion.json',
    nivelesALaVenta: [],
    idioma: {
      codigo: 'he',                // código ISO
      voz: 'he-IL',                // voz del dispositivo (hebreo de Israel)
      transcripcion: 'heb',        // código de idioma para ElevenLabs (transcripción de clases)
      nombre: 'hebreo',            // «escribe en hebreo», «nivel A1 de hebreo»
      adjetivoF: 'hebrea',         // «voz hebrea», «letras hebreas»
      nombreSistema: 'Hebreo',     // nombre del idioma en los menús de Android, iPhone y Mac
      nombreNativo: 'עברית',       // nombre del idioma en Windows
      direccion: 'rtl',            // se escribe de derecha a izquierda: cada línea en hebreo se alinea a la derecha
      letras: 'א-ת\u05B0-\u05C7\u05F3\u05F4',   // letras hebreas (א…ת, con finales), signos de vocal (niqud) y géresh / guershayim
      alfabetoPropio: true,        // alfabeto distinto del español: lección de letras, teclado en pantalla y guía de teclado
      alfabeto: [],                // grupos del alfabeto [ejercicio, letras]: se llenan al crear los ejercicios «Letra nueva»
      teclado: ['קראטוןםפ', 'שדגכעיחלךף', 'זסבהנמצתץ'],   // teclado hebreo estándar de Israel (filas)
      cursiva: false,              // la letra cursiva hebrea se enseña aparte, más adelante
      // al corregir y buscar palabras: niqud (puntos vocálicos, daguesh y puntos de ש) opcional; maqaf = guion; géresh y guershayim = apóstrofo y comillas
      equivalencias: [...'\u05B0\u05B1\u05B2\u05B3\u05B4\u05B5\u05B6\u05B7\u05B8\u05B9\u05BA\u05BB\u05BC\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7'].map(c => [c, ''])
        .concat([['\u05BE', '-'], ['\u05F3', "'"], ['\u05F4', '"']]),
      saludo: 'שלום',              // «שלום, Ana!» en el inicio
      bienvenidaNativa: 'ברוכים הבאים',
      felicitacion: 'כל הכבוד!',
      vamos: 'יאללה!',
      pruebaVoz: 'שלום!',          // frase para probar la voz del dispositivo
      sobreMi: 'ספר לי על עצמך',   // título del texto de la prueba de ubicación
      escribeAqui: 'כתוב כאן…',
      examenOficial: '',           // examen oficial de referencia; vacío por ahora
      leccionesPrueba: ['E01'],    // se ajusta al crear las lecciones A1
      leccionesInicio: ['E01'],
      heroe: 'Aprende hebreo desde cero, a tu ritmo',
      publico: 'Curso para hispanohablantes',
      pruebaIncluye: 'Primera lección completa',   // se precisa al crear las lecciones A1
      primerasLecciones: [],       // [título, qué aprende] de las primeras lecciones, para la página pública
      finPrueba: '¡Ya lees tus primeras palabras en hebreo!',
      ejemploAcento: '',           // el hebreo escrito no marca el acento tónico
    },
  },
  it: {
    activo: false,                 // en preparación: solo lo ve la docente (no aparece en la página pública ni en el menú del alumno)
    nombreCurso: 'Italiano desde cero',
    slug: 'italiano',
    carpetaMedios: 'it/',
    formas: 'it/formas.json',
    ubicacion: 'it/ubicacion.json',
    nivelesALaVenta: [],
    idioma: {
      codigo: 'it',                // código ISO
      voz: 'it-IT',                // voz del dispositivo (italiano de Italia)
      transcripcion: 'ita',        // código de idioma para ElevenLabs (transcripción de clases)
      nombre: 'italiano',          // «escribe en italiano», «nivel A1 de italiano»
      adjetivoF: 'italiana',       // «voz italiana»
      nombreSistema: 'Italiano',   // nombre del idioma en los menús de Android, iPhone y Mac
      nombreNativo: 'Italiano',    // nombre del idioma en Windows
      letras: "a-zàèéìíîòóùú'",    // alfabeto latino con vocales acentuadas; el apóstrofo une l'amico, c'è
      alfabetoPropio: false,       // mismo alfabeto que el español: sin lección de letras
      alfabeto: [],
      teclado: ['àèéìòù'],         // fila de vocales acentuadas en pantalla para quien no tiene teclado italiano
      cursiva: false,
      equivalencias: [],           // al corregir, las tildes ya son opcionales (perche = perché) y el apóstrofo se ignora
      saludo: 'Ciao',              // «Ciao, Ana!» en el inicio
      bienvenidaNativa: 'Benvenuto',
      felicitacion: 'Complimenti!',
      vamos: 'Andiamo!',
      pruebaVoz: 'Ciao!',          // frase para probar la voz del dispositivo
      sobreMi: 'Parlami di te',    // título del texto de la prueba de ubicación
      escribeAqui: 'Scrivi qui…',
      examenOficial: 'CILS',       // examen oficial de referencia (también CELI); el certificado de la plataforma no lo reemplaza
      leccionesPrueba: ['E01'],    // se ajusta al crear las lecciones A1
      leccionesInicio: ['E01'],
      heroe: 'Aprende italiano desde cero, a tu ritmo',
      publico: 'Curso para hispanohablantes',
      pruebaIncluye: 'Primera lección completa',   // se precisa al crear las lecciones A1
      primerasLecciones: [],       // [título, qué aprende] de las primeras lecciones, para la página pública
      finPrueba: '¡Ya dices tus primeras frases en italiano!',
      ejemploAcento: '',           // el italiano solo marca el acento en la vocal final (città, perché)
    },
  },
  de: {
    activo: false,                 // en preparación: solo lo ve la docente (no aparece en la página pública ni en el menú del alumno)
    nombreCurso: 'Alemán desde cero',
    slug: 'aleman',
    carpetaMedios: 'de/',
    formas: 'de/formas.json',
    ubicacion: 'de/ubicacion.json',
    nivelesALaVenta: [],
    idioma: {
      codigo: 'de',                // código ISO
      voz: 'de-DE',                // voz del dispositivo (alemán de Alemania)
      transcripcion: 'deu',        // código de idioma para ElevenLabs (transcripción de clases)
      nombre: 'alemán',            // «escribe en alemán», «nivel A1 de alemán»
      adjetivoF: 'alemana',        // «voz alemana», «letras alemanas»
      nombreSistema: 'Alemán',     // nombre del idioma en los menús de Android, iPhone y Mac
      nombreNativo: 'Deutsch',     // nombre del idioma en Windows
      letras: 'a-zäöüß',           // alfabeto latino con diéresis (ä ö ü) y ß
      alfabetoPropio: false,       // alfabeto latino: sin lección de letras
      alfabeto: [],
      teclado: ['äöüß'],           // fila de letras alemanas en pantalla para quien no tiene teclado alemán (con ⇧: Ä Ö Ü; ß en mayúscula da SS)
      cursiva: false,
      // al corregir y buscar palabras: ä = ae, ö = oe, ü = ue, ß = ss (así se escribe sin teclado alemán); también la diéresis suelta (a + ¨).
      // Las mayúsculas no cuentan al corregir: «haus» se acepta por «Haus».
      equivalencias: [['ä', 'ae'], ['ö', 'oe'], ['ü', 'ue'], ['ß', 'ss'], ['a\u0308', 'ae'], ['o\u0308', 'oe'], ['u\u0308', 'ue']],
      saludo: 'Hallo',             // «Hallo, Ana!» en el inicio
      bienvenidaNativa: 'Willkommen',
      felicitacion: 'Super gemacht!',
      vamos: 'Los geht\u2019s!',
      pruebaVoz: 'Hallo!',         // frase para probar la voz del dispositivo
      sobreMi: 'Erzähl mir von dir',   // título del texto de la prueba de ubicación
      escribeAqui: 'Hier schreiben…',
      examenOficial: 'Goethe-Zertifikat',   // examen oficial de referencia (también telc, ÖSD); el certificado de la plataforma no lo reemplaza
      leccionesPrueba: ['E01'],    // se ajusta al crear las lecciones A1
      leccionesInicio: ['E01'],
      heroe: 'Aprende alemán desde cero, a tu ritmo',
      publico: 'Curso para hispanohablantes',
      pruebaIncluye: 'Primera lección completa',   // se precisa al crear las lecciones A1
      primerasLecciones: [],       // [título, qué aprende] de las primeras lecciones, para la página pública
      finPrueba: '¡Ya dices tus primeras frases en alemán!',
      ejemploAcento: '',           // el alemán escrito no marca el acento tónico
    },
  },
};
