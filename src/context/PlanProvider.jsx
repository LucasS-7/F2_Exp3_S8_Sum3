import { useState } from "react";
import { PlanContext } from "./contexto";

function PlanProvider({ children, planInicial = [] }) {
  const [plan, setPlan] = useState(planInicial);

  const estaEnPlan = (id) => plan.some((item) => item.id === id);

  const agregar = (entrenamiento) => {
    if (estaEnPlan(entrenamiento.id)) {
      return;
    }

    setPlan([
      ...plan,
      {
        id: entrenamiento.id,
        titulo: entrenamiento.titulo,
        duracion: entrenamiento.duracion,
        categoria: entrenamiento.categoria,
        hecho: false,
      },
    ]);
  };

  const quitar = (id) => {
    setPlan(plan.filter((item) => item.id !== id));
  };

  const alternarHecho = (id) => {
    setPlan(plan.map((item) => (item.id === id ? { ...item, hecho: !item.hecho } : item)));
  };

  const valor = { plan, estaEnPlan, agregar, quitar, alternarHecho };

  return <PlanContext.Provider value={valor}>{children}</PlanContext.Provider>;
}

export default PlanProvider;
