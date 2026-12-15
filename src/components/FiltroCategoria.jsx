function FiltroCategoria({ categorias, valor, alCambiar }) {
  return (
    <div className="filtro">
      <label htmlFor="filtro-categoria">Categoría</label>
      <select
        id="filtro-categoria"
        value={valor}
        onChange={(e) => alCambiar(e.target.value)}
        data-cy="filtro-categoria"
      >
        {categorias.map((categoria) => (
          <option key={categoria} value={categoria}>
            {categoria}
          </option>
        ))}
      </select>
    </div>
  );
}

export default FiltroCategoria;
