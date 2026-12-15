import { expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MensajeError from "./MensajeError";

test("muestra el mensaje y permite reintentar", async () => {
  const user = userEvent.setup();
  const reintentar = vi.fn();

  render(<MensajeError mensaje="No se pudo cargar." reintentar={reintentar} />);

  expect(screen.getByRole("alert")).toHaveTextContent("No se pudo cargar.");

  await user.click(screen.getByRole("button", { name: "Reintentar" }));

  expect(reintentar).toHaveBeenCalledTimes(1);
});

test("no muestra el botón si no se puede reintentar", () => {
  render(<MensajeError mensaje="No se pudo cargar." />);

  expect(screen.queryByRole("button", { name: "Reintentar" })).not.toBeInTheDocument();
});
