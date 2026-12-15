import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Cargando from "../components/Cargando";
import MensajeError from "../components/MensajeError";
import { usePlan } from "../hooks/usePlan";
import { textoDuracion } from "../util/formato";

const OBTENER_ENTRENAMIENTO = `
  query ObtenerEntrenamiento($id: Int!) {
    entrenamiento(id: $id) {
      id
      titulo
      duracion
      categoria
      calorias
      ejercicios {
        nombre
        series
        repeticiones
      }
    }
  }
`;

function DetalleEntrenamiento() {
  const { id } = useParams();
  return <Detalle key={id} id={Number(id)} />;
}

function Detalle({ id }) {
  const { estaEnPlan, agregar } = usePlan();
  const [entrenamiento, setEntrenamiento] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let activo = true;

    async function obtenerEntrenamiento() {
      setCargando(true);
      setError(null);

      try {
        const respuesta = await fetch("/graphql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: OBTENER_ENTRENAMIENTO,
            variables: { id },
          }),
        });

        if (!respuesta.ok) {
          throw new Error("No se pudo cargar el entrenamiento.");
        }

        const resultado = await respuesta.json();

        if (resultado.errors && resultado.errors.length > 0) {
          throw new Error(resultado.errors[0].message);
        }

        if (activo) {
          setEntrenamiento(resultado.data.entrenamiento);
        }
      } catch (e) {
        if (activo) {
          setError(e.message);
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    obtenerEntrenamiento();

    return () => {
      activo = false;
    };
  }, [id, intento]);

  let contenido;

  if (cargando) {
    contenido = <Cargando texto="Cargando entrenamiento..." />;
  } else if (error) {
    contenido = <MensajeError mensaje={error} reintentar={() => setIntento(intento + 1)} />;
  } else if (!entrenamiento) {
    contenido = <p className="vacio">Entrenamiento no encontrado.</p>;
  } else {
    const enPlan = estaEnPlan(entrenamiento.id);

    contenido = (
      <article className="detalle">
        <span className="categoria">{entrenamiento.categoria}</span>
        <h1 className="titulo" data-cy="detalle-titulo">
          {entrenamiento.titulo}
        </h1>
        <p>Duración: {textoDuracion(entrenamiento.duracion)}</p>
        <p>Calorías quemadas: {entrenamiento.calorias} kcal</p>

        <h2>Ejercicios</h2>
        <ul className="ejercicios">
          {entrenamiento.ejercicios.map((ejercicio) => (
            <li key={ejercicio.nombre} data-cy="ejercicio">
              {ejercicio.nombre}: {ejercicio.series} {ejercicio.series === 1 ? "serie" : "series"} de{" "}
              {ejercicio.repeticiones}
            </li>
          ))}
        </ul>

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

  return (
    <main className="contenido">
      <Link to="/" className="volver">
        Volver a los entrenamientos
      </Link>
      {contenido}
    </main>
  );
}

export default DetalleEntrenamiento;
