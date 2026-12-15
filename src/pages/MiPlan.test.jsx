import { expect, test } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MiPlan from "./MiPlan";
import { renderizar } from "../test/utilidades";

const plan = [
  { id: 1, titulo: "CARDIO MATINAL", duracion: 30, categoria: "Cardio", hecho: false },
  { id: 3, titulo: "FUERZA TREN SUPERIOR", duracion: 45, categoria: "Fuerza", hecho: false },
];

test("muestra un mensaje cuando el plan está vacío", () => {
  renderizar(<MiPlan />);

  expect(screen.getByText("Todavía no agregas entrenamientos a tu plan.")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Ver entrenamientos" })).toHaveAttribute("href", "/");
});

test("muestra los entrenamientos del plan con el progreso y el tiempo total", () => {
  renderizar(<MiPlan />, { planInicial: plan });

  expect(screen.getByText("0 de 2 entrenamientos hechos")).toBeInTheDocument();
  expect(screen.getByText("Tiempo total del plan: 1 h 15 min")).toBeInTheDocument();
  expect(screen.getByRole("checkbox", { name: "CARDIO MATINAL" })).not.toBeChecked();
});

test("al marcar un entrenamiento como hecho, se actualiza el progreso", async () => {
  const user = userEvent.setup();
  renderizar(<MiPlan />, { planInicial: plan });

  await user.click(screen.getByRole("checkbox", { name: "CARDIO MATINAL" }));

  expect(screen.getByRole("checkbox", { name: "CARDIO MATINAL" })).toBeChecked();
  expect(screen.getByText("1 de 2 entrenamientos hechos")).toBeInTheDocument();
});

test("permite quitar un entrenamiento del plan", async () => {
  const user = userEvent.setup();
  renderizar(<MiPlan />, { planInicial: plan });

  await user.click(screen.getByRole("button", { name: "Quitar CARDIO MATINAL" }));

  expect(screen.queryByRole("checkbox", { name: "CARDIO MATINAL" })).not.toBeInTheDocument();
  expect(screen.getByText("0 de 1 entrenamientos hechos")).toBeInTheDocument();
});
