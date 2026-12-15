import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import PlanProvider from "../context/PlanProvider";

export function renderizar(ui, { ruta = "/", planInicial = [] } = {}) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <PlanProvider planInicial={planInicial}>{ui}</PlanProvider>
    </MemoryRouter>
  );
}
