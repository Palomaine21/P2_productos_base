import { useNavigate } from "react-router-dom";

export default function NoMatch() {
  const navigate = useNavigate();

  return (
    <div>
      <p id="info">Ruta no encontrada</p>
      <button id="volver" onClick={() => navigate("/")}>
        Volver
      </button>
    </div>
  );
}