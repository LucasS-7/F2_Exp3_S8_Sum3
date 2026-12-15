import { Link } from "react-router-dom";

function NoEncontrada() {
  return (
    <main className="contenido">
      <h1 className="titulo">Página no encontrada</h1>
      <p>La dirección que buscas no existe.</p>
      <Link to="/" className="boton">
        Volver al inicio
      </Link>
    </main>
  );
}

export default NoEncontrada;
