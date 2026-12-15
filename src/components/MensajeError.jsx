function MensajeError({ mensaje, reintentar }) {
  return (
    <div className="error" role="alert">
      <p>{mensaje}</p>
      {reintentar && (
        <button type="button" className="boton" onClick={reintentar}>
          Reintentar
        </button>
      )}
    </div>
  );
}

export default MensajeError;
