import { expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PlanProvider from "./PlanProvider";
import { usePlan } from "../hooks/usePlan";

const entrenamiento = { id: 1, titulo: "CARDIO MATINAL", duracion: 30, categoria: "Cardio" };

function Prueba() {
  const { plan, estaEnPlan, agregar, quitar, alternarHecho } = usePlan();

  return (
    <div>
      <p>Total: {plan.length}</p>
      <p>En plan: {estaEnPlan(1) ? "si" : "no"}</p>
      <p>Hecho: {plan.length > 0 && plan[0].hecho ? "si" : "no"}</p>
      <button onClick={() => agregar(entrenamiento)}>Agregar</button>
      <button onClick={() => alternarHecho(1)}>Alternar</button>
      <button onClick={() => quitar(1)}>Quitar</button>
    </div>
  );
}

function renderizarPrueba() {
  return render(
    <PlanProvider>
      <Prueba />
    </PlanProvider>
  );
}

test("agrega un entrenamiento al plan", async () => {
  const user = userEvent.setup();
  renderizarPrueba();

  expect(screen.getByText("Total: 0")).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Agregar" }));

  expect(screen.getByText("Total: 1")).toBeInTheDocument();
  expect(screen.getByText("En plan: si")).toBeInTheDocument();
});

test("no repite un entrenamiento que ya está en el plan", async () => {
  const user = userEvent.setup();
  renderizarPrueba();

  await user.click(screen.getByRole("button", { name: "Agregar" }));
  await user.click(screen.getByRole("button", { name: "Agregar" }));

  expect(screen.getByText("Total: 1")).toBeInTheDocument();
});

test("marca y desmarca un entrenamiento como hecho", async () => {
  const user = userEvent.setup();
  renderizarPrueba();

  await user.click(screen.getByRole("button", { name: "Agregar" }));
  expect(screen.getByText("Hecho: no")).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Alternar" }));
  expect(screen.getByText("Hecho: si")).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Alternar" }));
  expect(screen.getByText("Hecho: no")).toBeInTheDocument();
});

test("quita un entrenamiento del plan", async () => {
  const user = userEvent.setup();
  renderizarPrueba();

  await user.click(screen.getByRole("button", { name: "Agregar" }));
  await user.click(screen.getByRole("button", { name: "Quitar" }));

  expect(screen.getByText("Total: 0")).toBeInTheDocument();
});

test("usePlan falla si se usa fuera de un PlanProvider", () => {
  const espia = vi.spyOn(console, "error").mockImplementation(() => {});

  expect(() => render(<Prueba />)).toThrow("usePlan debe usarse dentro de un PlanProvider.");

  espia.mockRestore();
});
