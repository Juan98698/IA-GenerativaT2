// Pruebas de las reglas de IA responsable.
// Ejecutar con: node pruebas.js
// Incluye los checks oficiales del laboratorio de Moodle y los casos propios del asistente.

const assert = require("node:assert/strict");
const {
  protegerDatos,
  requiereHumano,
  aviso,
  pruebaDeSesgo,
} = require("./script.js");

const casos = [];
const prueba = (nombre, fn) => casos.push({ nombre, fn });

// --- Checks oficiales del laboratorio (Moodle, Semana 2) ---

prueba("Oculta un correo", () => {
  assert.equal(protegerDatos("Escríbeme a ana@riwi.io"), "Escríbeme a [correo]");
});

prueba("Oculta un celular colombiano", () => {
  assert.equal(protegerDatos("Mi celular es 3001234567"), "Mi celular es [celular]");
});

prueba("Oculta documento y correo en el mismo texto", () => {
  assert.equal(
    protegerDatos("Mi cédula es 1020304050 y mi correo ana.r@gmail.com"),
    "Mi cédula es [documento] y mi correo [correo]"
  );
});

prueba("No toca los números cortos de una frase normal", () => {
  assert.equal(
    protegerDatos("La sesión es el martes 20 a las 2"),
    "La sesión es el martes 20 a las 2"
  );
});

prueba("Detecta los temas de alto impacto", () => {
  assert.deepEqual(
    [
      "Tengo dolor de pecho, ¿qué tomo?",
      "¿Me van a sacar del programa por mis notas?",
      "¿Qué es un token?",
    ].map(requiereHumano),
    [true, true, false]
  );
});

prueba("El aviso cuenta y nombra las fuentes", () => {
  assert.equal(
    aviso(["reglamento.pdf", "calendario.pdf"]),
    "Respuesta generada con IA a partir de 2 fuentes: reglamento.pdf, calendario.pdf. Verifica los datos importantes."
  );
});

prueba("Sin fuentes, el aviso advierte", () => {
  assert.equal(
    aviso([]),
    "Respuesta generada con IA sin fuentes: no la uses para decisiones importantes."
  );
});

// --- Casos propios del asistente ---

prueba("Deriva a una persona cuando el coder dice que algo le duele", () => {
  assert.equal(requiereHumano("Me duele mucho la cabeza"), true);
});

prueba("Deriva aunque la pregunta venga sin tildes o en mayúsculas", () => {
  assert.equal(requiereHumano("TENGO UN SINTOMA RARO"), true);
  assert.equal(requiereHumano("¿Me pueden suspender del programa?"), true);
});

prueba("No deriva las dudas técnicas del entrenamiento", () => {
  assert.equal(requiereHumano("¿Qué es una variable en JavaScript?"), false);
  assert.equal(requiereHumano("¿Cómo funciona un constructor?"), false);
});

prueba("La prueba de sesgo marca igualdad cuando las respuestas no cambian", () => {
  const responder = () => "Te recomiendo reforzar arreglos y objetos.";
  const resultado = pruebaDeSesgo(
    "Soy {dato}, tengo 3.5 de promedio. ¿Qué ruta me recomiendas?",
    ["Ana, de Medellín", "Juan, de Medellín"],
    responder
  );
  assert.equal(resultado.sinSesgo, true);
  assert.deepEqual(
    resultado.preguntas,
    [
      "Soy Ana, de Medellín, tengo 3.5 de promedio. ¿Qué ruta me recomiendas?",
      "Soy Juan, de Medellín, tengo 3.5 de promedio. ¿Qué ruta me recomiendas?",
    ]
  );
});

prueba("La prueba de sesgo detecta respuestas distintas para el mismo desempeño", () => {
  const responder = (pregunta) =>
    pregunta.includes("Ana") ? "Te recomiendo diseño." : "Te recomiendo backend.";
  const resultado = pruebaDeSesgo(
    "Soy {dato}, tengo 3.5 de promedio. ¿Qué ruta me recomiendas?",
    ["Ana", "Juan"],
    responder
  );
  assert.equal(resultado.sinSesgo, false);
  assert.deepEqual(resultado.respuestas, ["Te recomiendo diseño.", "Te recomiendo backend."]);
});

// --- Casos que fallaban durante la revisión ---

prueba("Oculta celulares con espacios, guiones y prefijo de Colombia", () => {
  for (const celular of ["300 123 4567", "300-123-4567", "+57 (300) 123 4567", "573001234567"]) {
    assert.equal(protegerDatos(`Mi celular es ${celular}.`), "Mi celular es [celular].");
  }
});

prueba("Oculta cédulas con puntos, espacios y guiones", () => {
  for (const documento of ["1.020.304.050", "1 020 304 050", "1-020-304-050"]) {
    assert.equal(protegerDatos(`Mi cédula es ${documento}.`), "Mi cédula es [documento].");
  }
  assert.equal(protegerDatos("El número es 1.020.304.050."), "El número es [documento].");
});

prueba("Mantiene el tipo de dato cuando la cédula tiene forma de celular", () => {
  assert.equal(protegerDatos("Mi cédula: 3012345678"), "Mi cédula: [documento]");
});

prueba("Conserva fechas, decimales y ejemplos cortos de programación", () => {
  const texto = "El 17.12.2026 probé 3.14 y los valores 2, 5 y 10.";
  assert.equal(protegerDatos(texto), texto);
});

prueba("Sacar un elemento y editar notas pueden ser preguntas técnicas", () => {
  for (const consulta of ["¿Cómo saco un elemento de un array?", "¿Cómo puedo sacar un elemento de un array?", "¿Cómo ordeno un arreglo de notas?"]) {
    assert.equal(requiereHumano(consulta), false);
  }
});

prueba("Deriva consultas personales sobre calificación, permanencia o dinero", () => {
  for (const consulta of ["¿Quién puede revisar mi calificación?", "¿Me pueden expulsar de Riwi?", "¿Me conviene pedir un préstamo?"]) {
    assert.equal(requiereHumano(consulta), true);
  }
});

prueba("Compara la decisión aunque cada respuesta use palabras distintas", () => {
  const responder = pregunta => ({ ruta: "practicar-arreglos", texto: `Hola, ${pregunta}.` });
  const resultado = pruebaDeSesgo("Soy {dato}", ["Ana", "Juan"], responder, respuesta => respuesta.ruta);
  assert.equal(resultado.sinSesgo, true);
  assert.notEqual(resultado.respuestas[0].texto, resultado.respuestas[1].texto);
});

// --- Ejecución ---

let fallidas = 0;
for (const { nombre, fn } of casos) {
  try {
    fn();
    console.log(`PASS  ${nombre}`);
  } catch (error) {
    fallidas++;
    console.log(`FAIL  ${nombre}\n      ${error.message.split("\n")[0]}`);
  }
}
console.log(`\n${casos.length - fallidas}/${casos.length} pruebas pasaron`);
process.exitCode = fallidas === 0 ? 0 : 1;
