import { useEffect, useState } from "react";
import Cargando from "../components/Cargando";
import MensajeError from "../components/MensajeError";
import FiltroCategoria from "../components/FiltroCategoria";
import TarjetaEntrenamiento from "../components/TarjetaEntrenamiento";

function Entrenamientos() {
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [categoria, setCategoria] = useState("Todas");
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let activo = true;

    async function obtenerEntrenamientos() {
      setCargando(true);
      setError(null);

      try {
        const respuesta = await fetch("/api/entrenamientos");

        if (!respuesta.ok) {
          throw new Error("respuesta no válida");
        }

        const datos = await respuesta.json();

        if (activo) {
          setEntrenamientos(datos);
        }
      } catch {
        if (activo) {
          setError("No se pudo cargar la lista de entrenamientos.");
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    obtenerEntrenamientos();

    return () => {
      activo = false;
    };
  }, [intento]);

  const categorias = ["Todas", ...new Set(entrenamientos.map((e) => e.categoria))];

  const visibles =
    categoria === "Todas" ? entrenamientos : entrenamientos.filter((e) => e.categoria === categoria);

  let contenido;

  if (cargando) {
    contenido = <Cargando texto="Cargando entrenamientos..." />;
  } else if (error) {
    contenido = <MensajeError mensaje={error} reintentar={() => setIntento(intento + 1)} />;
  } else if (entrenamientos.length === 0) {
    contenido = <p className="vacio">No hay entrenamientos disponibles.</p>;
  } else {
    contenido = (
      <>
        <FiltroCategoria categorias={categorias} valor={categoria} alCambiar={setCategoria} />
        <div className="grilla">
          {visibles.map((entrenamiento) => (
            <TarjetaEntrenamiento key={entrenamiento.id} entrenamiento={entrenamiento} />
          ))}
        </div>
      </>
    );
  }

  return (
    <main className="contenido">
      <h1 className="titulo">Entrenamientos</h1>
      <p className="subtitulo">Elige un entrenamiento para ver sus ejercicios o agrégalo a tu plan.</p>
      {contenido}
    </main>
  );
}

export default Entrenamientos;
