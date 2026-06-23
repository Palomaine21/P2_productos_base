import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "./Header";
import Location from "./Location";



export default function ProductPage({ arrayproducts = [] }) {
    const { productId } = useParams();  // Obtiene el ID del producto de la URL
    const navigate = useNavigate();
    const [summary, setSummary] = useState(null);

    const producto = arrayproducts.find(({ id }) => id === Number(productId));  // Busca el producto en el array por su ID

    const reviews = producto?.reviews ?? [];    // Usa un array vacío si no hay reviews
    const ultimos3 = reviews.slice(-3);         // Obtiene los últimos 3 comentarios (si hay menos de 3, devuelve todos)

    const media = reviews.length > 0            // Calcula la calificación media si hay reviews
        ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(2)
        : 0;

    async function handleSummary() {
        const listaComentarios = ultimos3
            .map((r) => `- ${r.comment ?? r.body} (Rating: ${r.rating})`)
            .join("\n");

        const prompt = `Crea un resumen de los siguientes comentarios de un producto. El producto es ${producto?.title}.\n${listaComentarios}`;

        try {
            const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer`,
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    messages: [{ role: "user", content: prompt }],
                }),
            });
            const json = await response.json();
            console.log("Respuesta Groq:", JSON.stringify(json));
            if (json.choices?.[0]?.message?.content) {
                setSummary(json.choices[0].message.content);
            }
        } catch (e) {
            console.log("Error llamando a la IA:", e);
        }
    }

    return (
        <div>
            <Header />
            <Location />

            {producto ? (
                <>
                    <div className="producto-detalle">
                        <img src={producto.thumbnail} alt={producto.title} className="producto-img" />
                        <div className="producto-info">
                            <h3 id="titulo" className="producto-titulo">Nombre: {producto.title}</h3>
                            <p>Descripción: {producto.description}</p>
                            <p>Price: {producto.price} $</p>
                            <p>Rating: {producto.rating}</p>
                            <p>Stock: {producto.stock}</p>
                        </div>
                    </div>
                </>
            ) : (
                <p>Producto no encontrado</p>
            )}

            <div id="comments">
                <h4>Comentarios:</h4>
                <div>
                    <span>Calificación media</span>
                    <span id="mediaresult"><strong>{media}</strong></span>
                </div>

                <button id="summarybtn" className="btn-summarize" onClick={handleSummary}>
                    Generar resumen con IA
                </button>

                {summary && (
                    <div id="summaryresult" className="summary">
                        <h4>Resumen:</h4>
                        <p>{summary}</p>
                    </div>
                )}

                <h5>Últimos 3 comentarios:</h5>

                {ultimos3.map((review, index) => (
                    <div key={index} className="comment">
                        <p><strong>{review.reviewerName}</strong> ({review.date})</p>
                        <p>{review.comment ?? review.body}</p>
                        <p>Rating: {review.rating}</p>
                    </div>
                ))}
            </div>

            <button id="volver" className="btn-volver" onClick={() => navigate("/")}>
                Volver
            </button>
        </div>
    );
}