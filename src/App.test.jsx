import { expect, test } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { renderizar } from "./test/utilidades";

test("carga la lista REST, muestra el detalle GraphQL y agrega el entrenamiento al plan", async () => {
  const user = userEvent.setup();
  renderizar(<App />);

  const enlace = await screen.findByRole("link", { name: "FUERZA TREN SUPERIOR" }, { timeout: 3000 });

  await user.click(enlace);

  expect(await screen.findByRole("heading", { name: "FUERZA TREN SUPERIOR" }, { timeout: 3000 })).toBeInTheDocument();
  expect(screen.getByText("Flexiones: 3 series de 12 repeticiones")).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Agregar a mi plan" }));
  await user.click(screen.getByRole("link", { name: "Mi plan (1)" }));

  expect(screen.getByText("0 de 1 entrenamientos hechos")).toBeInTheDocument();
  expect(screen.getByRole("checkbox", { name: "FUERZA TREN SUPERIOR" })).toBeInTheDocument();
});

test("muestra el plan vacío al entrar a Mi plan", () => {
  renderizar(<App />, { ruta: "/mi-plan" });

  expect(screen.getByText("Todavía no agregas entrenamientos a tu plan.")).toBeInTheDocument();
});

test("muestra la página no encontrada con una dirección que no existe", () => {
  renderizar(<App />, { ruta: "/otra-cosa" });

  expect(screen.getByRole("heading", { name: "Página no encontrada" })).toBeInTheDocument();
});
