import { expect, test } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router-dom";
import { http, HttpResponse } from "msw";
import { graphql } from "msw/graphql";
import DetalleEntrenamiento from "./DetalleEntrenamiento";
import { renderizar } from "../test/utilidades";
import { server } from "../test/server";

function renderizarDetalle(id) {
  return renderizar(
    <Routes>
      <Route path="/entrenamiento/:id" element={<DetalleEntrenamiento />} />
    </Routes>,
    { ruta: "/entrenamiento/" + id }
  );
}

test("muestra los ejercicios y las calorías que entrega la API GraphQL", async () => {
  renderizarDetalle(3);

  expect(screen.getByText("Cargando entrenamiento...")).toBeInTheDocument();

  expect(await screen.findByRole("heading", { name: "FUERZA TREN SUPERIOR" }, { timeout: 3000 })).toBeInTheDocument();

  expect(screen.getByText("Calorías quemadas: 320 kcal")).toBeInTheDocument();
  expect(screen.getAllByRole("listitem")).toHaveLength(4);
  expect(screen.getByText("Flexiones: 3 series de 12 repeticiones")).toBeInTheDocument();
});

test("usa la palabra serie cuando hay una sola", async () => {
  renderizarDetalle(7);

  expect(await screen.findByText("Calentamiento: 1 serie de 5 minutos", {}, { timeout: 3000 })).toBeInTheDocument();
});

test("permite agregar el entrenamiento al plan", async () => {
  const user = userEvent.setup();
  renderizarDetalle(1);

  await screen.findByRole("heading", { name: "CARDIO MATINAL" }, { timeout: 3000 });

  await user.click(screen.getByRole("button", { name: "Agregar a mi plan" }));

  expect(screen.getByRole("button", { name: "En mi plan" })).toBeDisabled();
});

test("avisa cuando el entrenamiento no existe", async () => {
  renderizarDetalle(999);

  expect(await screen.findByText("Entrenamiento no encontrado.", {}, { timeout: 3000 })).toBeInTheDocument();
});

test("muestra el error que entrega la API GraphQL", async () => {
  server.use(
    graphql.link("/graphql").query("ObtenerEntrenamiento", () =>
      HttpResponse.json({ errors: [{ message: "El servicio de ejercicios no está disponible." }] })
    )
  );

  renderizarDetalle(3);

  expect(await screen.findByRole("alert")).toHaveTextContent("El servicio de ejercicios no está disponible.");
});

test("muestra un error si la petición falla y permite reintentar", async () => {
  const user = userEvent.setup();

  server.use(http.post("/graphql", () => new HttpResponse(null, { status: 500 }), { once: true }));

  renderizarDetalle(3);

  expect(await screen.findByRole("alert")).toHaveTextContent("No se pudo cargar el entrenamiento.");

  await user.click(screen.getByRole("button", { name: "Reintentar" }));

  expect(await screen.findByRole("heading", { name: "FUERZA TREN SUPERIOR" }, { timeout: 3000 })).toBeInTheDocument();
});
