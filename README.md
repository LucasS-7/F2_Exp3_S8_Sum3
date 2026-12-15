Fitness Douc - Seguimiento de entrenamientos

Actividad sumativa de la semana 8 de Desarrollo Frontend II (PFY2202). Es una aplicación hecha con React para ver entrenamientos y armar un plan de ejercicio. La lista de entrenamientos viene de una API REST de mentira y el detalle de cada uno viene de una API GraphQL de mentira. Las dos están hechas con MSW.

Qué se puede hacer

Ver la lista de entrenamientos con su título, su duración y su categoría.

Filtrar la lista por categoría (Cardio, Fuerza o Flexibilidad).

Entrar a un entrenamiento para ver sus ejercicios, las series, las repeticiones y las calorías que quema.

Agregar entrenamientos a Mi plan, marcarlos como hechos y quitarlos. En el menú se ve cuántos entrenamientos hay en el plan. El plan se guarda mientras la página está abierta.

De dónde salen los datos

La lista usa GET /api/entrenamientos (REST) y devuelve el id, el título, la duración y la categoría.

El detalle usa POST /graphql con la consulta ObtenerEntrenamiento y devuelve los ejercicios, las series, las repeticiones y las calorías.

Los datos y las respuestas están en la carpeta src/mocks. Los mocks solo funcionan con npm run dev.

Cómo ejecutar el proyecto

Necesito tener Node.js instalado. En la terminal, dentro de la carpeta del proyecto (la que tiene el package.json):

npm install

npm run dev

Después abro en el navegador la dirección que sale en la terminal, normalmente http://localhost:5173

Pruebas unitarias

Para las pruebas unitarias usé Vitest, que se usa igual que Jest (test, expect, describe), junto con React Testing Library. Para simular la API REST y la API GraphQL en las pruebas usé MSW con los mismos mocks de la aplicación. Cada archivo de prueba está al lado del archivo que prueba y termina en .test.jsx o .test.js.

Para correr las pruebas:

npm test

Para ver la cobertura:

npm run test:coverage

Esto muestra una tabla en la terminal y crea el informe en la carpeta coverage (se abre coverage/index.html). La configuración pide como mínimo 70% en sentencias, funciones y líneas.

Resultado de la cobertura (completar con la fila All files de mi ejecución):

Sentencias (Stmts): COMPLETAR %

Funciones (Funcs): COMPLETAR %

Líneas (Lines): COMPLETAR %

Pruebas End-to-End con Cypress

Hay 5 pruebas en cypress/e2e/entrenamientos.cy.js: ver la lista, filtrar por categoría, abrir el detalle de un entrenamiento, agregar un entrenamiento al plan y marcarlo como hecho, y quitar un entrenamiento del plan.

Para correrlas primero dejo la aplicación andando en una terminal con npm run dev. Después, en otra terminal, dentro de la misma carpeta:

npm run test:e2e

Si quiero verlas en el navegador de Cypress uso npm run test:e2e:open.

