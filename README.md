# IA Generativa — Trayecto 2

Entregables del módulo de IA del Trayecto 2 en Riwi (Cohorte C8, Medellín).
Célula Odin, clan Tesla.

El macro reto del módulo es un **asistente de conocimiento** para los coders de Riwi: ayuda con dudas de JavaScript, HTML y CSS. Cada semana suma una pieza.

Esta entrega parte del [proyecto original de la célula Odin](https://github.com/AlejandroVilla06/IA-GenerativaT2).

| Semana | Tema | Carpeta |
|--------|------|---------|
| 1 | Taller de experiencia de usuario para una aplicación con IA | [`semana-01-maqueta/`](semana-01-maqueta/) |
| 2 | IA responsable desde el inicio | [`semana-02-uso-responsable/`](semana-02-uso-responsable/) |
| 3 | Ecosistema de modelos y proveedores | [Matriz y pruebas](semana-03-seleccion-modelo/) |

## Qué pide la guía de entrega y dónde está

| Pide la guía | Dónde |
|--------------|-------|
| Maquetado en HTML (antes de Lovable) | [`semana-01-maqueta/index.html`](semana-01-maqueta/index.html) |
| Resumen de funciones y decisiones: varios usuarios, aviso de IA y datos inventados | [`RESUMEN-FUNCIONES-Y-DECISIONES.md`](RESUMEN-FUNCIONES-Y-DECISIONES.md) |
| Conexión con OpenRouter | [`CONEXION-OPENROUTER.md`](CONEXION-OPENROUTER.md) |
| Chatbot publicado | https://asistente-riwi-ia-responsable.lovable.app |

## Estructura

```
IA-GenerativaT2/
├── README.md
├── RESUMEN-FUNCIONES-Y-DECISIONES.md
├── CONEXION-OPENROUTER.md
├── semana-01-maqueta/
│   ├── README.md                       # estados, prueba con otro equipo
│   ├── index.html                      # maqueta navegable del asistente
│   ├── script.js                       # funciones que usa la demo
│   └── comparativa.html                # comparación con la célula Orquídea
├── semana-02-uso-responsable/
│   ├── decisiones-uso-responsable.md   # dato privado, sesgo y alto impacto
│   ├── script.js                       # las reglas en código
│   ├── pruebas.js                      # 19 pruebas
│   └── bitacora-personal-S2.md
└── semana-03-seleccion-modelo/
    ├── README.md                       # prompt, matriz y decisión
    ├── evidencia.json                  # resultados de las pruebas en Duck.ai
    ├── matriz.js                       # puntajes, ranking y mínimo de privacidad
    ├── pruebas.js                      # 5 pruebas de la matriz
    └── bitacora-personal-S3.md
```

`script.js` está en las dos carpetas porque la maqueta de la Semana 1 y las pruebas de la Semana 2 lo usan, y cada carpeta debe funcionar sola.

## Dónde se ve cada punto de la rúbrica

**Semana 1, maqueta del asistente**

| Criterio | Dónde |
|----------|-------|
| Conversación de ejemplo: pregunta, respuesta con fuente y error honesto | `semana-01-maqueta/index.html`, chat de la sección «Simulación» |
| Estados de la interfaz: vacío, cargando, respuesta y error | `index.html`: saludo inicial, «Pensando…», respuesta y error con «Reintentar» (escribir `error`). Descritos en el README de la carpeta |
| Aviso de límites a la vista | `index.html`, aviso dentro del chat |
| Salida para hablar con una persona | `index.html`, botón «Hablar con un coach» |
| Prueba con otro equipo y lo que se corrigió | `semana-01-maqueta/README.md` y `comparativa.html` |

**Semana 2, uso responsable**

| Criterio | Dónde |
|----------|-------|
| Dato privado | `decisiones-uso-responsable.md`, situación 1, y `protegerDatos()` |
| Respuesta sesgada | situación 2, y `pruebaDeSesgo()` |
| Recomendación de alto impacto | situación 3, y `requiereHumano()` |
| Decisiones concretas y comprobables | `script.js` y `pruebas.js` |
| Aplicada al asistente | la maqueta de la Semana 1. Lovable mantiene el despliegue anterior |
| Bitácora personal | `bitacora-personal-S2.md` |

**Semana 3, selección de proveedor**

Comparamos Gemma 4 31B, Mistral Small 4 y gpt-oss 120B con el mismo prompt y los mismos seis casos. La [matriz](semana-03-seleccion-modelo/README.md) muestra calidad, costo, privacidad, latencia y el efecto de cambiar los pesos.

## Maqueta y app de Lovable

| Pieza | Qué es | Dónde |
|-------|--------|-------|
| Maqueta | Diseño del asistente con respuestas preparadas | [`semana-01-maqueta/`](semana-01-maqueta/) |
| Reglas y pruebas | Las decisiones de uso responsable y su código | [`semana-02-uso-responsable/`](semana-02-uso-responsable/) |
| Asistente con IA real | El mismo asistente llevado a Lovable, conectado a un modelo | [asistente-riwi-ia-responsable.lovable.app](https://asistente-riwi-ia-responsable.lovable.app) |

La maqueta usa respuestas preparadas para mostrar el flujo y las reglas. Las funciones locales son:

1. **Protección de datos:** `protegerDatos()` oculta correos, celulares y documentos según los patrones implementados.
2. **Alto impacto:** `requiereHumano()` detecta los temas de salud, notas, permanencia o dinero y deriva a una persona.
3. **Aviso:** `aviso()` construye el texto que indica que la respuesta la generó una IA y cita las fuentes.
4. **Sesgo:** `pruebaDeSesgo()` repite la misma pregunta cambiando un solo dato personal y compara las respuestas.

Las 19 pruebas de la semana 2 comprueban las reglas de este repositorio. La app de Lovable conserva el despliegue anterior y sus comprobaciones históricas están en [CONEXION-OPENROUTER.md](CONEXION-OPENROUTER.md).

## Cómo ejecutar

```bash
node semana-02-uso-responsable/pruebas.js
node semana-03-seleccion-modelo/matriz.js
node --test semana-03-seleccion-modelo/pruebas.js
```

Para la maqueta, abre `semana-01-maqueta/index.html` en el navegador. Los comandos requieren Node.js y se ejecutan sin instalar dependencias.

Los entregables del Trayecto 1 están en el repo [IA-Generativa](https://github.com/AlejandroVilla06/IA-Generativa).
