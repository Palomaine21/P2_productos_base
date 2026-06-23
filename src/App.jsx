import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import SearchPage from "./SearchPage";
import ProductPage from "./ProductPage";
import NoMatch from "./components/NoMatch";
import CONFIG from "./config/config";   // ← sin llaves, porque es default
import { mockdata } from "./constants/products"; // ajusta el nombre del export
import "./App.css";

// App.jsx — las Routes envuelven TODO, incluido el spinner
export default function App() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Definimos la función async dentro del useEffect primero.
    async function fetchProductos() {
      if (!CONFIG.use_server) {
        setProductos(mockdata.products.slice(0, CONFIG.num_items));
        // delay mínimo para que el test vea el spinner
        await new Promise(resolve => setTimeout(resolve, CONFIG.loading_timeout_ms));
        setLoading(false);
        return;
      }
      try {
        const response = await fetch(`${CONFIG.server_url}?limit=${CONFIG.num_items}`);
        const json = await response.json();
        setProductos(json.products);
      } catch (e) {
        console.log("Error:", e);
      } finally {
        await new Promise(resolve => setTimeout(resolve, CONFIG.loading_timeout_ms));
        setLoading(false);
      }
    }
    // Llamamos a la funcion async que acabamos de definir.
    fetchProductos();
  }, []); // El array vacío [] asegura que esto se ejecute solo una vez al montar el componente.

  // El spinner va FUERA de las rutas, pero DENTRO del BrowserRouter (que está en main.jsx)
  if (loading) {
    return (
      <img id="myspinner" className="loading"
        src="https://i.gifer.com/ZKZg.gif" alt="Cargando..." />
    );
  }

  return (
    <Routes>
      <Route path="/" element={<SearchPage theproducts={productos} />} />
      <Route path="/products/:productId" element={<ProductPage arrayproducts={productos} />} />
      <Route path="*" element={<NoMatch />} />
    </Routes>
  );
}