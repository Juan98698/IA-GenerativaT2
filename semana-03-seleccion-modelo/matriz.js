const { opciones } = require('./evidencia.json');

const criterios = ['calidad', 'costo', 'privacidad', 'latencia'];
const pesosBase = { calidad: 40, costo: 15, privacidad: 35, latencia: 10 };
const privacidadBase = 4;

function puntuarLatencia(milisegundos) {
  const limites = [3000, 5000, 8000, 12000];
  return 1 + limites.filter(limite => milisegundos <= limite).length;
}

function evaluarOpciones(candidatos, pesos = pesosBase, privacidadMinima = privacidadBase) {
  const valores = criterios.map(criterio => pesos[criterio]);
  if (valores.some(valor => !Number.isFinite(valor) || valor < 0)) {
    throw new RangeError('Cada peso debe ser un número mayor o igual a cero.');
  }

  const sumaPesos = valores.reduce((total, peso) => total + peso, 0);
  if (!Number.isFinite(sumaPesos) || sumaPesos === 0) {
    throw new RangeError('La suma de los pesos debe ser positiva y finita.');
  }
  if (!Number.isFinite(privacidadMinima) || privacidadMinima < 0 || privacidadMinima > 5) {
    throw new RangeError('El mínimo de privacidad debe estar entre 0 y 5.');
  }

  const ranking = candidatos.map(opcion => {
    const casos = Object.values(opcion.casos);
    const notas = {
      calidad: (casos.filter(Boolean).length / casos.length) * 5,
      costo: opcion.costoUsdPorPrueba === 0 ? 5 : 0,
      privacidad: opcion.privacidad,
      latencia: puntuarLatencia(opcion.latenciaMs)
    };
    const puntos = criterios.reduce((total, criterio) => total + notas[criterio] * pesos[criterio], 0);
    return {
      modelo: opcion.modelo,
      proveedor: opcion.proveedor,
      ...notas,
      latenciaMs: opcion.latenciaMs,
      total: puntos / sumaPesos,
      elegible: notas.privacidad >= privacidadMinima
    };
  });

  ranking.sort((a, b) => b.total - a.total || b.privacidad - a.privacidad || a.latenciaMs - b.latenciaMs);
  return { ranking, eleccion: ranking.find(opcion => opcion.elegible) ?? null };
}

if (require.main === module) {
  const argumentos = process.argv.slice(2);
  try {
    if (argumentos.length !== 0 && argumentos.length !== 5) {
      throw new Error('Uso: node matriz.js [calidad costo privacidad latencia privacidadMinima]');
    }
    const pesos = argumentos.length
      ? Object.fromEntries(criterios.map((criterio, indice) => [criterio, Number(argumentos[indice])]))
      : pesosBase;
    const privacidadMinima = argumentos.length ? Number(argumentos[4]) : privacidadBase;
    const { ranking, eleccion } = evaluarOpciones(opciones, pesos, privacidadMinima);
    console.table(ranking.map(opcion => ({ ...opcion, total: opcion.total.toFixed(2) })));
    console.log(eleccion ? `Elección: ${eleccion.modelo} mediante ${eleccion.proveedor}.` : 'Ninguna opción alcanza el mínimo de privacidad.');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { evaluarOpciones };
