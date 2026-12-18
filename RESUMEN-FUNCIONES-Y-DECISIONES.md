# Resumen de funciones y decisiones

Asistente de conocimiento para coders de Riwi (JavaScript, HTML y CSS). Célula Odin, clan Tesla.

- Maqueta en HTML, hecha antes de pasar a Lovable: [`semana-01-maqueta/`](semana-01-maqueta/)
- Chatbot publicado: https://asistente-riwi-ia-responsable.lovable.app

## 1. Qué hace el asistente

| Función | Qué hace |
|---------|----------|
| Responder dudas | Explica conceptos de programación; en la app publicada contesta un modelo de IA |
| `protegerDatos()` | Oculta correos, celulares y documentos antes de enviar la pregunta al modelo |
| `requiereHumano()` | Si el tema es salud, notas, permanencia o dinero, no responde el fondo y deriva a una persona |
| `aviso()` | Indica que la respuesta la generó una IA y cita las fuentes, si las hay |
| `pruebaDeSesgo()` | Repite una pregunta cambiando un solo dato personal y compara las respuestas |

Las reglas están en [`semana-02-uso-responsable/script.js`](semana-02-uso-responsable/script.js) y tienen 19 pruebas ([`pruebas.js`](semana-02-uso-responsable/pruebas.js)). Las pruebas cubren el código de este repositorio. La app publicada tiene su propio servidor.

## 2. Uso por varios usuarios

| Decisión | Por qué |
|----------|---------|
| La página abre el chat directo, sin pedir inicio de sesión | Cada persona usa el asistente desde su propio navegador y ve solo su conversación |
| La conversación no se guarda y desaparece al recargar (lo dice la propia página publicada) | Se usan computadores compartidos en Riwi y la regla del proyecto es no usar conversaciones sin permiso |
| Botón «Nueva sesión» | Quien termina puede empezar de cero sin recargar |
| La clave del modelo vive en el servidor, según el registro de Lovable | No viaja al navegador |

Lo que no se verificó: si el servidor guarda algo de las conversaciones. El código del servidor de Lovable no está en este repositorio.

Una limitación que sí existe: la clave de OpenRouter es una sola y compartida. El modelo gratuito tiene un cupo de pedidos por minuto y por día para toda la app, según la documentación de OpenRouter. Con muchas personas a la vez, el asistente puede dejar de responder por un rato. Cuando pasa, muestra un error honesto con opción de reintentar. Se comprobó que dos navegadores abiertos a la vez no comparten la conversación, pero no se hizo una prueba de carga con muchos usuarios.

## 3. Aviso de que se usa IA

- Encabezado de la app: «Este asistente usa IA. Puede equivocarse: verifica los datos importantes.» (visible en la página publicada).
- Bajo cada respuesta aparece el aviso de que la generó una IA.
- Cuando el tema lo atiende una persona, el mensaje se etiqueta como acompañamiento y no como respuesta de la IA.
- Texto de confianza de la página: «Tus datos personales se ocultan antes de enviarlos a la IA. Las decisiones importantes las acompañan personas.»

## 4. Medidas para que no presente datos inventados como hechos

| Medida | Cómo funciona |
|--------|---------------|
| Decir cuando no sabe | La maqueta responde «No tengo información confiable sobre eso. Prefiero no inventar una respuesta.» |
| Fuentes enlazadas | Las respuestas de la maqueta citan una fuente con enlace |
| Aviso cuando no hay fuentes | `aviso([])` dice: «Respuesta generada con IA sin fuentes: no la uses para decisiones importantes.» |
| Aviso general | «Puede equivocarse: verifica los datos importantes» |
| Las decisiones sensibles no las toma la IA | Salud, notas, permanencia y dinero se derivan a una persona |

Qué no se puede prometer: con un modelo real, estas medidas reducen el riesgo, no lo eliminan. El modelo puede equivocarse aunque el aviso esté. No se midió cuántas veces inventa datos.

## 5. Qué se comprobó y qué no

| Comprobado | No comprobado |
|------------|---------------|
| Pasan las 19 pruebas del repositorio | Qué texto recibe exactamente el modelo de Lovable (se vio el aviso de ocultamiento en la revisión de la app) |
| La maqueta funciona: estados, error con reintento, derivación y aviso | El comportamiento con más de dos usuarios a la vez |
| Enlace público, el 2026-12-17: respuesta real a una pregunta de programación, derivación por salud sin llamar a la IA, aviso de ocultar un correo, aviso de IA, y que la conversación desaparece al recargar | El error con reintento en la app publicada |
| Dos navegadores a la vez no comparten la conversación; la clave no está en el código del navegador | |
