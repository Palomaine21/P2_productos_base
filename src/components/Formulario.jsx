export default function Formulario({ categorias, textoBusqueda, setTextoBusqueda, categoria, onBuscar, onCategoriaChange, onOferta, outOferta }) {
  return (
    <div className="formulario">

      <div className="formulario-campos">
        <div>
          <label><strong>Buscar</strong></label>
          <input
            id="filtro"
            type="text"
            placeholder="Escriba lo que quiere buscar"
            value={textoBusqueda}
            onChange={(e) => setTextoBusqueda(e.target.value)}
          />
        </div>
        <div>
          <label><strong>Filtrar</strong></label>
          <select
            id="miselector"
            value={categoria}
            onChange={onCategoriaChange}
          >
            <option value="All">All</option>
            {categorias.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <button id="buscador" onClick={onBuscar}>Buscar</button>
      <button id="oferta" onClick={onOferta}>Ver oferta</button>
      <button id="quitaroferta" onClick={outOferta}>Quitar oferta</button>

    </div>
  );
}