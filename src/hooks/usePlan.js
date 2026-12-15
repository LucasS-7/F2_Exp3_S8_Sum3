import { useContext } from "react";
import { PlanContext } from "../context/contexto";

export function usePlan() {
  const contexto = useContext(PlanContext);

  if (!contexto) {
    throw new Error("usePlan debe usarse dentro de un PlanProvider.");
  }

  return contexto;
}
