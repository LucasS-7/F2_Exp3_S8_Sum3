import { expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FiltroCategoria from "./FiltroCategoria";

test("muestra las categorías y avisa cuando se elige una", async () => {
  const user = userEvent.setup();
  const alCambiar = vi.fn();

  render(<FiltroCategoria categorias={["Todas", "Cardio", "Fuerza"]} valor="Todas" alCambiar={alCambiar} />);

  expect(screen.getAllByRole("option")).toHaveLength(3);

  await user.selectOptions(screen.getByLabelText("Categoría"), "Fuerza");

  expect(alCambiar).toHaveBeenCalledWith("Fuerza");
});
