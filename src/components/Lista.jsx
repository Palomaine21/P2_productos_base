import Tarjeta from "./Tarjeta";

export default function Lista({ productos, oferta, productoOferta }) {
  return (
    <div className="listaproductos">
      <div id="productoOferta">
        {oferta && productoOferta && (
          <div className="miproducto">
            <img src={productoOferta.image} alt={productoOferta.name} width="100" />
            <p><strong>{productoOferta.name}</strong></p>
            <p>{productoOferta.price} $</p>
          </div>
        )}
      </div>
      <div id="productosresultados">
        {productos.map((producto) => (
          <Tarjeta key={producto.id} producto={producto} />
        ))}
      </div>
    </div>
  );
}