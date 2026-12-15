import { expect, test } from "vitest";
import { textoDuracion } from "./formato";

test("muestra solo minutos cuando dura menos de una hora", () => {
  expect(textoDuracion(45)).toBe("45 min");
});

test("muestra horas exactas cuando no sobran minutos", () => {
  expect(textoDuracion(120)).toBe("2 h");
});

test("muestra horas y minutos cuando dura más de una hora", () => {
  expect(textoDuracion(75)).toBe("1 h 15 min");
});
