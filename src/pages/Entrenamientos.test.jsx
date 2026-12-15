import { expect, test } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import Entrenamientos from "./Entrenamientos";
import { renderizar } from "../test/utilidades";
import { server } from "../test/server";

test("muestra el indicador de carga y luego los entrenamientos de la API REST", async () => {
  renderizar(<Entrenamientos />);

  expect(screen.getByText("Cargando entrenamientos...")).toBeInTheDocument();

  expect(await screen.findByRole("link", { name: "CARDIO MATINAL" }, { timeout: 3000 })).toBeInTheDocument();

  expect(screen.getAllByRole("article")).toHaveLength(8);
  expect(screen.queryByText("Cargando entrenamientos...")).not.toBeInTheDocument();
});

test("filtra los entrenamientos por categoría", async () => {
  const user = userEvent.setup();
  renderizar(<Entrenamientos />);

  await screen.findByRole("link", { name: "CARDIO MATINAL" }, { timeout: 3000 });

  await user.selectOptions(screen.getByLabelText("Categoría"), "Fuerza");

  expect(screen.getAllByRole("article")).toHaveLength(3);
  expect(screen.getByRole("link", { name: "CORE EN CASA" })).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "CARDIO MATINAL" })).not.toBeInTheDocument();
});

test("muestra un mensaje de error cuando la API falla y permite reintentar", async () => {
  const user = userEvent.setup();

  server.use(http.get("/api/entrenamientos", () => new HttpResponse(null, { status: 500 }), { once: true }));

  renderizar(<Entrenamientos />);

  expect(await screen.findByRole("alert")).toHaveTextContent("No se pudo cargar la lista de entrenamientos.");

  await user.click(screen.getByRole("button", { name: "Reintentar" }));

  expect(await screen.findByRole("link", { name: "CARDIO MATINAL" }, { timeout: 3000 })).toBeInTheDocument();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});

test("avisa cuando no hay entrenamientos disponibles", async () => {
  server.use(http.get("/api/entrenamientos", () => HttpResponse.json([])));

  renderizar(<Entrenamientos />);

  expect(await screen.findByText("No hay entrenamientos disponibles.")).toBeInTheDocument();
});
