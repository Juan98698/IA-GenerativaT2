# Semana 1: maqueta del asistente

Taller de experiencia de usuario para una aplicación con IA. Célula Odin, clan Tesla.

## Qué hay aquí

| Archivo | Qué es |
|---------|--------|
| `index.html` | Maqueta navegable del asistente (HTML y CSS, con el script de demostración) |
| `script.js` | Las funciones que usa la demo (`protegerDatos`, `requiereHumano`, `aviso`, `pruebaDeSesgo`) |
| `comparativa.html` | Comparación de nuestro asistente con el de la célula Orquídea |

Abrir `index.html` en el navegador. Probar los ejemplos y escribir `error` para ver ese estado.

## Estados de la interfaz

La demo de `index.html` es una maqueta sin modelo conectado: las respuestas son textos preparados y así lo indica la interfaz.

| Estado | Cómo se ve |
|--------|-----------|
| Vacío | Saludo, alcance del asistente y ejemplos para empezar |
| Cargando | Mensaje "Pensando…" mientras se procesa |
| Respuesta | Texto, fuente enlazada y aviso de IA |
| Sin información | "No tengo información confiable" + botón para hablar con un coach |
| Error | Mensaje de falla + botón **Reintentar** (escribir `error` para verlo) |
| Alto impacto | Derivación + botón **Hablar con un coach** |

## Prueba con otro equipo

Probamos la maqueta con la **célula Orquídea** y comparamos los dos proyectos. La comparación completa está en `comparativa.html`.

**Lo que nos dejó la comparación:**

- **Nuestro fuerte:** las reglas de IA responsable están en código y se pueden probar (`protegerDatos()`, `requiereHumano()`, `aviso()`, `pruebaDeSesgo()`).
- **El fuerte de Orquídea:** diseño visual, accesibilidad avanzada y fuentes citadas con enlaces.
- **Ideas de Orquídea que también aplicamos en nuestra maqueta:** fuentes enlazadas en cada respuesta y un estado de error con reintento.

**Nota:** no registramos en el momento qué intentó hacer cada persona ni dónde se confundió. En la próxima prueba lo anotamos mientras ocurre.

## Asistente con IA real

La maqueta usa respuestas preparadas. El mismo asistente, conectado a un modelo, está en Lovable: https://asistente-riwi-ia-responsable.lovable.app

Las reglas de uso responsable y su prueba están en [`../semana-02-uso-responsable/`](../semana-02-uso-responsable/).
