# IA Generativa — Trayecto 2

Entregables del módulo de IA del Trayecto 2 en Riwi (Cohorte C8, Medellín).
Célula Odin, clan Tesla.

El macro reto del módulo es un **asistente de conocimiento** para los coders de Riwi: ayuda con dudas de JavaScript, HTML y CSS. Cada semana suma una pieza.

| Semana | Tema | Carpeta |
|--------|------|---------|
| 1 | Taller de experiencia de usuario para una aplicación con IA | [`semana-01-maqueta/`](semana-01-maqueta/) |
| 2 | IA responsable desde el inicio | [`semana-02-uso-responsable/`](semana-02-uso-responsable/) |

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
└── semana-02-uso-responsable/
    ├── decisiones-uso-responsable.md   # dato privado, sesgo y alto impacto
    ├── script.js                       # las reglas en código
    ├── pruebas.js                      # 12 pruebas
    └── bitacora-personal-S2.md         # bitácora personal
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
| Aplicada al asistente | la maqueta de la Semana 1 y la app de Lovable |
| Bitácora personal | `bitacora-personal-S2.md` |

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

El código de la app de Lovable no está en este repo. Las 12 pruebas comprueban estas funciones locales, no la app publicada. Las pruebas que se hicieron a mano en la app están contadas en la bitácora.

## Cómo ejecutar

```bash
cd semana-02-uso-responsable
node pruebas.js            # 12 pruebas: 7 checks del laboratorio de Moodle + 5 propios

xdg-open ../semana-01-maqueta/index.html   # maqueta del asistente
```

Requiere Node.js. No usa dependencias externas.

Los entregables del Trayecto 1 están en el repo [IA-Generativa](https://github.com/AlejandroVilla06/IA-Generativa).
