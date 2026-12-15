import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import Cargando from "./Cargando";

test("muestra el texto por defecto", () => {
  render(<Cargando />);

  expect(screen.getByRole("status")).toHaveTextContent("Cargando...");
});

test("muestra el texto que se le entrega", () => {
  render(<Cargando texto="Cargando entrenamientos..." />);

  expect(screen.getByRole("status")).toHaveTextContent("Cargando entrenamientos...");
});
