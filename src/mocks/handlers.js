import { http, HttpResponse, delay } from "msw";
import { graphql } from "msw/graphql";
import { entrenamientos, detalles } from "./datos";

const apiGraphQL = graphql.link("/graphql");

export const handlers = [
  http.get("/api/entrenamientos", async () => {
    await delay(600);
    return HttpResponse.json(entrenamientos);
  }),

  apiGraphQL.query("ObtenerEntrenamiento", async ({ variables }) => {
    await delay(500);

    const entrenamiento = detalles.find((d) => d.id === variables.id);

    return HttpResponse.json({
      data: {
        entrenamiento: entrenamiento ? entrenamiento : null,
      },
    });
  }),
];
