import { Link } from "react-router-dom";
import { usePlan } from "../hooks/usePlan";
import { textoDuracion } from "../util/formato";

function TarjetaEntrenamiento({ entrenamiento }) {
  const { estaEnPlan, agregar } = usePlan();
  const enPlan = estaEnPlan(entrenamiento.id);

  return (
    <article className="tarjeta" data-cy="entrenamiento-card">
      <span className="categoria">{entrenamiento.categoria}</span>

      <h2>
        <Link to={"/entrenamiento/" + entrenamiento.id} data-cy="ver-detalle">
          {entrenamiento.titulo}
        </Link>
      </h2>

      <p>Duración: {textoDuracion(entrenamiento.duracion)}</p>

      <button
        type="button"
        className="boton"
        disabled={enPlan}
        onClick={() => agregar(entrenamiento)}
        data-cy="estado-plan"
      >
        {enPlan ? "En mi plan" : "Agregar a mi plan"}
      </button>
    </article>
  );
}

export default TarjetaEntrenamiento;
