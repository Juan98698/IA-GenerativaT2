const assert = require('node:assert/strict');
const { test } = require('node:test');
const { opciones } = require('./evidencia.json');
const { evaluarOpciones } = require('./matriz');

test('elige Gemma con los pesos base y calcula los tres puntajes', () => {
  const { ranking, eleccion } = evaluarOpciones(opciones);
  assert.equal(eleccion.modelo, 'Gemma 4 31B');
  assert.deepEqual(ranking.map(opcion => Number(opcion.total.toFixed(2))), [4.9, 4.65, 3.9]);
});

test('permite priorizar latencia sin bajar el mínimo de privacidad', () => {
  const pesos = { calidad: 40, costo: 15, privacidad: 10, latencia: 35 };
  assert.equal(evaluarOpciones(opciones, pesos, 4).eleccion.modelo, 'Mistral Small 4');
});

test('descarta al primero del ranking si no llega al mínimo de privacidad', () => {
  const pesos = { calidad: 40, costo: 15, privacidad: 10, latencia: 35 };
  const { ranking, eleccion } = evaluarOpciones(opciones, pesos, 5);
  assert.equal(ranking[0].elegible, false);
  assert.equal(eleccion.modelo, 'Gemma 4 31B');
});

test('devuelve una elección vacía si todas las opciones quedan por debajo del mínimo', () => {
  const soloMistral = opciones.filter(opcion => opcion.proveedor === 'Mistral');
  assert.equal(evaluarOpciones(soloMistral, undefined, 5).eleccion, null);
});

test('rechaza pesos negativos, pesos nulos en conjunto y umbrales fuera de escala', () => {
  assert.throws(() => evaluarOpciones(opciones, { calidad: -1, costo: 1, privacidad: 1, latencia: 1 }), RangeError);
  assert.throws(() => evaluarOpciones(opciones, { calidad: 0, costo: 0, privacidad: 0, latencia: 0 }), RangeError);
  assert.throws(() => evaluarOpciones(opciones, undefined, 6), RangeError);
});
