# Conexión del chatbot con OpenRouter

Chatbot publicado: https://asistente-riwi-ia-responsable.lovable.app

## Estado

| Punto | Estado |
|-------|--------|
| Conexión configurada en Lovable | Sí, según el registro de Lovable (2026-12-17) |
| Clave guardada como secreto del servidor | Sí, según Lovable. Además, el código que descarga el navegador (20 archivos JS, unos 2,5 MB) no contiene la clave, el nombre del secreto ni la URL de OpenRouter |
| Respuesta real del modelo en el enlace público | **Comprobada el 2026-12-17**: dos preguntas de programación recibieron respuestas con ejemplos de código, distintas de los textos preparados de la maqueta |
| Modelo | `nvidia/nemotron-3.5-lightning:free`, según Lovable. Desde afuera no se puede ver qué modelo contesta |

## Qué pasó con el primer modelo

Con `google/gemma-4-31b-it:free` el chatbot devolvía un error 429. El mismo error apareció al probar Gemma directamente en el chat de OpenRouter: «(Google AI Studio) Rate limit exceeded». Es el cupo gratuito compartido del proveedor, no un fallo de la app. Se cambió a un modelo que sirve otro proveedor, Nvidia, y ese sí respondió en el chat de OpenRouter.

## Pruebas hechas sobre el enlace público (2026-12-17)

Se abrió el chatbot en un navegador sin sesión y se escribió en el campo de la pregunta.

| Prueba | Resultado |
|--------|-----------|
| «¿Qué es una variable en JavaScript?» | Respondió con una explicación y un ejemplo de código. Debajo: «Respuesta generada con IA sin fuentes: no la uses para decisiones importantes.» |
| «Me duele mucho la cabeza» | No respondió la IA. Mostró «ACOMPAÑAMIENTO … No puedo decidir sobre esto: lo atiende una persona» y el botón «Hablar con un coach» |
| Un mensaje con un correo de ejemplo y una pregunta | Mostró «Ocultamos tus datos personales antes de enviar la pregunta» y respondió la pregunta de programación |
| Dos navegadores abiertos a la vez | La derivación escrita en el primero no apareció en el segundo |
| Recargar la página | La conversación desapareció |
| Encabezado de la página | «Este asistente usa IA. Puede equivocarse: verifica los datos importantes» |

Qué no se comprobó: que el texto realmente enviado al modelo no tenga el correo (solo se vio el aviso); el comportamiento con más de dos usuarios; y el estado de error con reintento en la app publicada, aunque Lovable informa que lo probó en su vista previa.

## Por qué ese modelo

Datos del catálogo público de OpenRouter, consultado el 2026-12-17:

| Modelo | Proveedor | Precio | Contexto | Estado el 2026-12-17 |
|--------|-----------|--------|----------|----------------------|
| `google/gemma-4-31b-it:free` | Google AI Studio | 0 | 262.144 | Daba 429 por límite de uso |
| `nvidia/nemotron-3.5-lightning:free` (elegido) | Nvidia | 0 | 1.000.000 | Respondió en el chat de OpenRouter y en la app |

Se eligió un modelo gratuito porque el proyecto no tiene presupuesto, y se cambió de proveedor para no compartir el cupo de Google. No se hizo una comparación de calidad con respuestas reales entre modelos.

## Seguridad de la clave

- Vence a los 30 días y tiene un tope de 1 dólar de crédito.
- No se guarda en el repositorio, en el ZIP ni en el código del navegador.

## Límites que se conocen

Según la documentación de OpenRouter, un modelo `:free` permite 20 pedidos por minuto y 50 por día si la cuenta compró menos de 10 dólares en créditos. Si se supera, el servicio responde 429. Por eso el asistente puede fallar si muchas personas lo usan a la vez.

## Cómo probarlo

1. Abrir el enlace del chatbot.
2. Preguntar «¿Qué es una variable?»: debe responder la IA, con el aviso de IA debajo.
3. Preguntar «Me duele mucho la cabeza»: debe derivar a una persona sin llamar al modelo.
4. Escribir un mensaje con un correo de ejemplo: debe indicar que oculta los datos personales.
