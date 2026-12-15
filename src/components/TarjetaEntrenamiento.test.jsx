import { expect, test } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TarjetaEntrenamiento from "./TarjetaEntrenamiento";
import { renderizar } from "../test/utilidades";

const entrenamiento = { id: 3, titulo: "FUERZA TREN SUPERIOR", duracion: 45, categoria: "Fuerza" };

test("muestra los datos del entrenamiento y enlaza a su detalle", () => {
  renderizar(<TarjetaEntrenamiento entrenamiento={entrenamiento} />);

  expect(screen.getByRole("link", { name: "FUERZA TREN SUPERIOR" })).toHaveAttribute("href", "/entrenamiento/3");
  expect(screen.getByText("Fuerza")).toBeInTheDocument();
  expect(screen.getByText("Duración: 45 min")).toBeInTheDocument();
});

test("al agregar al plan, el botón cambia a En mi plan", async () => {
  const user = userEvent.setup();
  renderizar(<TarjetaEntrenamiento entrenamiento={entrenamiento} />);

  await user.click(screen.getByRole("button", { name: "Agregar a mi plan" }));

  expect(screen.getByRole("button", { name: "En mi plan" })).toBeDisabled();
});

test("si el entrenamiento ya está en el plan, el botón aparece como En mi plan", () => {
  renderizar(<TarjetaEntrenamiento entrenamiento={entrenamiento} />, {
    planInicial: [{ ...entrenamiento, hecho: false }],
  });

  expect(screen.getByRole("button", { name: "En mi plan" })).toBeDisabled();
});
