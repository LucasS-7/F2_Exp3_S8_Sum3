import { expect, test } from "vitest";
import { screen } from "@testing-library/react";
import Header from "./Header";
import { renderizar } from "../test/utilidades";

const plan = [
  { id: 1, titulo: "CARDIO MATINAL", duracion: 30, categoria: "Cardio", hecho: false },
  { id: 3, titulo: "FUERZA TREN SUPERIOR", duracion: 45, categoria: "Fuerza", hecho: false },
];

test("muestra los enlaces del menú", () => {
  renderizar(<Header />);

  expect(screen.getByRole("link", { name: "Entrenamientos" })).toHaveAttribute("href", "/");
  expect(screen.getByRole("link", { name: "Mi plan (0)" })).toHaveAttribute("href", "/mi-plan");
});

test("muestra cuántos entrenamientos hay en el plan", () => {
  renderizar(<Header />, { planInicial: plan });

  expect(screen.getByRole("link", { name: "Mi plan (2)" })).toBeInTheDocument();
});
