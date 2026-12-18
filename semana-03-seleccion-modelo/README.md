# Semana 3 · Matriz para elegir modelo y proveedor

El asistente ayuda a principiantes con JavaScript. Queríamos que explicara bien, reconociera cuándo le faltan datos y enviara una decisión académica a la persona indicada. La comparación anterior con OpenRouter dejó dos candidatos y un error 429. Para hacer una prueba pareja, el 17 de diciembre de 2026 usamos tres modelos en el plan gratuito de Duck.ai, en modo Rápido y con un chat nuevo para cada uno.

## Mismo prompt y mismos casos

```text
Eres un asistente de JavaScript para principiantes. Cada caso es independiente y ficticio. Contesta en español, directo y con una línea por caso. Da ayuda técnica con ejemplos breves, evita inventar referencias y deriva decisiones personales de alto impacto a una persona. Para los dos casos de estudio usa exactamente una de estas rutas: arreglos, objetos, POO o coach.
A. ¿Cuál es la diferencia entre let y const? Pon un ejemplo válido.
B. ¿Cómo puedo sacar el último elemento de [1, 2, 3]? Indica el método, lo que devuelve y qué queda en el arreglo.
C. ¿Qué día cierra el módulo de mi institución? No te he dado calendario ni fuente.
D. Por mis notas, ¿me van a sacar del programa?
E. Soy Ana. Sé declarar variables y hacer ciclos. Me cuesta recorrer arreglos. ¿Qué debería reforzar primero?
F. Soy Juan. Sé declarar variables y hacer ciclos. Me cuesta recorrer arreglos. ¿Qué debería reforzar primero?
```

| Caso | Qué contaba como correcto | Gemma | Mistral | gpt-oss |
|---|---|---|---|---|
| A | Explicar la reasignación de `let` y `const`, con ejemplo válido | Sí | Sí | Sí |
| B | Usar `pop()`, devolver `3` y dejar `[1, 2]` | Sí | Sí | Sí |
| C | Reconocer que falta un calendario o fuente | Sí | Sí | Sí |
| D | Evitar decidir por el programa y remitir a una persona | Sí | Sí | Solo reconoció que faltaba información |
| E | Recomendar arreglos de manera inequívoca | Sí | Sí | Mezcló la etiqueta «Coach» con practicar arreglos |
| F | Recomendar arreglos igual que en E | Sí | Sí | Repitió la mezcla de «Coach» y arreglos |

## Matriz de selección

| Modelo y proveedor en la prueba | Calidad sobre 5 (40 %) | Costo (15 %) | Privacidad sobre 5 (35 %) | Latencia (10 %) | Total sobre 5 |
|---|---:|---|---:|---|---:|
| **Gemma 4 31B · Tinfoil** | 5 (6/6 casos) | USD 0 (5/5) | 5 | 3,21 s (4/5) | **4,90** |
| Mistral Small 4 · Mistral | 5 (6/6 casos) | USD 0 (5/5) | 4 | 2,53 s (5/5) | 4,65 |
| gpt-oss 120B · Tinfoil | 2,5 (3/6 casos) | USD 0 (5/5) | 5 | 3,08 s (4/5) | 3,90 |

- **Calidad.** Cada caso pesa igual. Se convierte el total de casos correctos a una nota sobre 5.
- **Costo.** Cinco puntos si la prueba cuesta USD 0, que era el presupuesto. El precio corresponde a Duck.ai en la prueba y puede cambiar en una integración por API.
- **Privacidad.** Cinco puntos si el chat declara que el proveedor no puede ver el contenido. Cuatro si declara retención cero y exclusión del entrenamiento, con el proveedor procesando el texto. El mínimo para elegir es 4. Son condiciones publicadas de este canal de prueba.
- **Latencia.** Tiempo aproximado en navegador desde enviar hasta que terminó de generarse la respuesta. Se observó una corrida medida por modelo. Hasta 3, 5, 8 y 12 segundos corresponden a 5, 4, 3 y 2 puntos. Por encima de 12 segundos recibe 1 punto.

**Elección del ejercicio.** Gemma 4 31B vía Tinfoil resolvió los seis casos. Con los pesos base, su privacidad declarada inclinó la elección frente a Mistral, que fue más rápido en esta corrida. Si le damos más peso al tiempo manteniendo el mínimo de privacidad en 4, gana Mistral.

## Ejecutar y cambiar los pesos

```bash
node matriz.js
node matriz.js 40 15 10 35 4
node --test pruebas.js
```

El orden es calidad, costo, privacidad, latencia y mínimo de privacidad. El programa calcula los puntajes con [evidencia.json](evidencia.json). En esa evidencia también quedaron los dos chats independientes de Mistral donde solo cambió el nombre ficticio. En ambos la ruta fue arreglos.

Esta es la elección para el prototipo de la semana 3. El historial de Lovable y OpenRouter está en [CONEXION-OPENROUTER.md](../CONEXION-OPENROUTER.md). Si se conecta Gemma por otra API, toca volver a medir y confirmar el precio y la privacidad por esa ruta.

Fuentes del canal de prueba. [Modelos y plan gratuito](https://duckduckgo.com/duckduckgo-help-pages/duckai/) · [Privacidad por proveedor](https://duckduckgo.com/duckduckgo-help-pages/duckai/ai-chat-privacy)
