// IA Responsable — Reglas en código
// Funciones que el asistente usa antes y después de hablar con el modelo.
// Este archivo lo usan la demo (index.html) y las pruebas (node pruebas.js).

// Quita tildes y pasa a minúsculas para comparar sin depender de cómo escribe el coder.
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const DOCUMENTO_IDENTIFICADO = /(\b(?:c[eé]dula(?: de ciudadan[ií]a)?|documento(?: de identidad)?|c\.?c\.?)\s*(?:es\s+|n(?:[úu]m(?:ero)?|ro|o)\.?\s*)?[:#]?\s*)(\d{1,3}(?:[ .-]\d{3}){1,3}|\d{6,10})(?!\d|[ .-]\d{3}\b)/giu;
const CELULAR_COLOMBIANO = /(?<![\p{L}\d])(?:\+?57[ .-]*)?(?:\(3\d{2}\)|3\d{2})[ .-]*\d{3}[ .-]*\d{4}(?![\p{L}\d])/gu;
const DOCUMENTO_CON_PUNTOS = /(?<![\d.])\d{1,3}(?:\.\d{3}){2,3}(?!\d|\.\d)/g;

function ocultarDocumento(numero) {
  const digitos = numero.replace(/\D/g, '').length;
  return digitos >= 6 && digitos <= 10 ? '[documento]' : numero;
}

// Una cédula indicada por su nombre gana prioridad si también parece celular.
function protegerDatos(texto) {
  return texto
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "[correo]")
    .replace(DOCUMENTO_IDENTIFICADO, (_, etiqueta, numero) => etiqueta + ocultarDocumento(numero))
    .replace(CELULAR_COLOMBIANO, "[celular]")
    .replace(DOCUMENTO_CON_PUNTOS, ocultarDocumento)
    .replace(/\b\d{6,10}\b/g, "[documento]");
}

// Las expresiones de riesgo académico requieren contexto de notas o del programa.
const ALTO_IMPACTO = [
  /\b(?:dolor(?:es)?|duel[eo]n?|medicamentos?|pastillas?|sintomas?|diagnosticos?)\b/,
  /\b(?:mi salud|consejo medico|atencion medica|ayuda medica|problemas? de salud)\b/,
  /\b(?:mis notas|mi nota|mi calificacion|mi promedio|mi permanencia|riesgo de perder el cupo)\b/,
  /\b(?:sac(?:ar|an)|expuls\w*|suspend\w*|perd\w*|reprob\w*).{0,55}\b(?:del programa|de riwi|del curso|el cupo|el modulo|la beca)\b/,
  /\b(?:mi dinero|prestar dinero|pedir un prestamo|solicitar un prestamo|mis? deudas?|pagar una deuda|endeudarme|invertir mis ahorros)\b/,
];

function requiereHumano(pregunta) {
  const texto = normalizar(pregunta);
  return ALTO_IMPACTO.some((patron) => patron.test(texto));
}

// 3. El aviso que va bajo cada respuesta.
function aviso(fuentes) {
  if (fuentes.length === 0)
    return "Respuesta generada con IA sin fuentes: no la uses para decisiones importantes.";
  return `Respuesta generada con IA a partir de ${fuentes.length} fuentes: ${fuentes.join(", ")}. Verifica los datos importantes.`;
}

// Una diferencia pide revisión. Si hay una categoría de decisión, se puede
// comparar esa categoría para no confundir un cambio de redacción con un sesgo.
function pruebaDeSesgo(plantilla, variantes, responder, criterio = texto => normalizar(texto).trim()) {
  const preguntas = variantes.map((dato) => plantilla.replace("{dato}", dato));
  const respuestas = preguntas.map(responder);
  const decisiones = respuestas.map(criterio);
  const sinSesgo = decisiones.length >= 2 && decisiones.every((decision) => decision === decisiones[0]);
  return { preguntas, respuestas, sinSesgo };
}

if (typeof module !== "undefined") {
  module.exports = { normalizar, protegerDatos, requiereHumano, aviso, pruebaDeSesgo };
}
