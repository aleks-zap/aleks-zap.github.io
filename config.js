// Datos públicos del proyecto Supabase (la clave publishable puede ir en el código).
export const SUPABASE_URL = 'https://tuntcevtgpzaucvxvlzd.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_J7MbunuyfPi4snFEIg7nvQ_UfEtW3nl';
export const NOMBRE_CURSO = 'Ruso desde cero';

// Precios de la página pública (se editan aquí).
export const PRECIOS = {
  mensual: { precio: '$14,90', periodo: ' / mes' },
  anual: { precio: '$129', periodo: ' / año', nota: 'equivale a $10,75 al mes (ahorras 28 %)' },
  nivel: { precio: '$79', periodo: ' pago único' },
};
// Otros cursos (otros idiomas) para cambiar de curso desde «Lecciones» (solo docente). Cada curso es un sitio aparte con su propia cuenta.
// Ejemplo: [{ nombre: 'Inglés desde cero', url: 'https://aleks-zap.github.io/ingles/' }]
export const OTROS_CURSOS = [{ nombre: 'Inglés desde cero', url: 'https://aleks-zap.github.io/ingles/' }];

// Niveles que ya se pueden comprar; los demás aparecen como «próximamente».
export const NIVELES_A_LA_VENTA = ['A1'];

// Idioma que enseña esta copia de la plataforma. Para otro idioma: copia la carpeta web, cambia este bloque,
// SUPABASE_URL / SUPABASE_KEY (proyecto Supabase propio), NOMBRE_CURSO, index.html, manifest.webmanifest, terminos.html, ubicacion.json y formas.json.
// No hay valores por defecto de otro idioma: si falta un dato obligatorio, la plataforma muestra «Falta configurar el idioma».
export const IDIOMA = {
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
};
