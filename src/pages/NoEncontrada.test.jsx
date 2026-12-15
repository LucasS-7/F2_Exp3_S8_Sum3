import { expect, test } from "vitest";
import { screen } from "@testing-library/react";
import NoEncontrada from "./NoEncontrada";
import { renderizar } from "../test/utilidades";

test("avisa que la página no existe y permite volver al inicio", () => {
  renderizar(<NoEncontrada />);

  expect(screen.getByRole("heading", { name: "Página no encontrada" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Volver al inicio" })).toHaveAttribute("href", "/");
});
