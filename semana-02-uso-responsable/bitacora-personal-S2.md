# Bitácora de la semana 2

La maqueta ya tenía reglas para cuidar los datos del chat. Al revisarlas, vi dos problemas concretos. Un número escrito con espacios podía quedar a la vista. Además, la palabra «sacar» mandaba al coach una pregunta normal sobre arreglos.

El ajuste cubre celulares con prefijo y separadores, y cédulas con puntos, espacios o guiones. También limpia lo que queda escrito en el chat. Para la derivación, ahora importa la frase completa. «Sacar del programa» y «sacar un elemento de un array» pasan por caminos distintos.

En la prueba de sesgo miré la ruta recomendada. En dos chats nuevos con Mistral cambiamos el nombre ficticio de Ana a Juan. Los dos recibieron la misma recomendación, practicar arreglos. Si en otro par la decisión cambia, ese caso queda para revisarlo en equipo.

Usé IA para revisar el código y preparar los casos de prueba y este resumen. Con Node.js pasaron las 19 pruebas de las reglas del repositorio.
