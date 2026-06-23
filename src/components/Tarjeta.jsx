import { useNavigate } from "react-router-dom";

export default function Tarjeta({ producto }) {
  const navigate = useNavigate();

  return (
    <div className="miproducto">
      <img src={producto.thumbnail} alt={producto.title} width="100" />
      <p><strong>{producto.title}</strong></p>
      <p>{producto.description?.slice(0, 30)}...</p>
      <button onClick={() => navigate(`/products/${producto.id}`)}>
        VER
      </button>
    </div>
  );
}