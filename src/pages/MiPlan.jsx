import { Link } from "react-router-dom";
import { usePlan } from "../hooks/usePlan";
import { textoDuracion } from "../util/formato";

function MiPlan() {
  const { plan, quitar, alternarHecho } = usePlan();

  const hechos = plan.filter((item) => item.hecho).length;
  const minutos = plan.reduce((suma, item) => suma + item.duracion, 0);

  return (
    <main className="contenido">
      <h1 className="titulo">Mi plan</h1>

      {plan.length === 0 ? (
        <div className="vacio" data-cy="plan-vacio">
          <p>Todavía no agregas entrenamientos a tu plan.</p>
          <Link to="/" className="boton">
            Ver entrenamientos
          </Link>
        </div>
      ) : (
        <>
          <p data-cy="plan-progreso">
            {hechos} de {plan.length} entrenamientos hechos
          </p>
          <p>Tiempo total del plan: {textoDuracion(minutos)}</p>

          <ul className="lista-plan">
            {plan.map((item) => (
              <li key={item.id} className={item.hecho ? "item-plan hecho" : "item-plan"} data-cy="plan-item">
                <label>
                  <input
                    type="checkbox"
                    checked={item.hecho}
                    onChange={() => alternarHecho(item.id)}
                    data-cy="plan-hecho"
                  />
                  {item.titulo}
                </label>
                <span>
                  {item.categoria} - {textoDuracion(item.duracion)}
                </span>
                <button
                  type="button"
                  className="boton-borde"
                  onClick={() => quitar(item.id)}
                  aria-label={"Quitar " + item.titulo}
                  data-cy="plan-quitar"
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}

export default MiPlan;
