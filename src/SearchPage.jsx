import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "./Header";
import Formulario from "./components/Formulario";
import Lista from "./components/Lista";
import Location from "./Location"; // componente dado por el repo

export default function SearchPage({ theproducts }) {
  const [searchParams, setSearchParams] = useSearchParams();

  // Lee la categoría de la URL al arrancar
  const categoriaInicial = searchParams.get("category") || "All";

  const [textoBusqueda, setTextoBusqueda] = useState("");
  const [categoria, setCategoria] = useState(categoriaInicial);
  const [productosFiltrados, setProductosFiltrados] = useState(theproducts);
  const [oferta, setOferta] = useState(false);
  const [productoOferta, setProductoOferta] = useState(null);

  // Si cambia theproducts (cuando llegan del servidor), actualiza los filtrados
  useEffect(() => {
    aplicarFiltros(textoBusqueda, categoria, theproducts);
  }, [theproducts]);

  // Extrae categorías únicas dinámicamente con reduce
  const categorias = theproducts.reduce((acc, producto) => {
    if (!acc.includes(producto.category)) {
      acc.push(producto.category);
    }
    return acc;
  }, []);

  function aplicarFiltros(texto, cat, productos) {
    let resultado = productos;

    if (cat !== "All") {
      resultado = resultado.filter((p) => p.category === cat);
    }
    if (texto.trim() !== "") {
      resultado = resultado.filter((p) =>
        p.title.toLowerCase().includes(texto.toLowerCase())
      );
    }
    setProductosFiltrados(resultado);
  }

  function handleBuscar() {
    aplicarFiltros(textoBusqueda, categoria, theproducts);
  }

  function handleCategoriaChange(e) {
    const valor = e.target.value;
    setCategoria(valor);

    // Coordina el selector con la URL (searchParams)
    if (valor === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: valor });
    }

    aplicarFiltros(textoBusqueda, valor, theproducts);
  }

  async function handleOferta() {
    try {
      const response = await fetch("https://aat.dit.upm.es/datos.json");
      const json = await response.json();

      const indiceAleatorio = Math.floor(Math.random() * json.products.length);
      setProductoOferta(json.products[indiceAleatorio]);
      setOferta(true);

      // 👇 Para verificar, loguea la variable local, no el estado
      console.log("Producto de oferta:", json.products[indiceAleatorio]);
    } catch (e) {
      console.log("Error:", e);
    }
  }


  function quitarOferta() {
    setOferta(false);
  }

  return (
    <div>
      <Header />
      <Location />
      <h2 id="catálogo">Catálogo</h2>

      <Formulario
        categorias={categorias}
        textoBusqueda={textoBusqueda}
        setTextoBusqueda={setTextoBusqueda}
        categoria={categoria}
        onBuscar={handleBuscar}
        onCategoriaChange={handleCategoriaChange}
        onOferta={handleOferta}
        outOferta={quitarOferta}
      />

      <Lista
        productos={productosFiltrados}
        oferta={oferta}
        productoOferta={productoOferta}
      />
    </div>
  );
}