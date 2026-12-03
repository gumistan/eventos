// DetalleEvento.jsx
import { Link, useParams, useNavigate, useLocation } from "react-router";
import useFetch from "../hooks/useFetch";

const API = import.meta.env.VITE_API_URL;

export default function DetalleEvento() {
  const { id } = useParams();
  const ubicacion = useLocation();
  const hayAtras = ubicacion.key !== "default";
  const navegar = useNavigate();
  const { datos: evento, cargando, error, reintentar } = useFetch(`${API}/eventos/${id}/`);

  if (cargando) return <p>Cargando...el servidor puede estar despertado.</p>;

  if (error === "HTTP 404") {
    return (
      <>
        <h1>Evento no encontrado</h1>
        <Link to="/eventos">Volter a la lista</Link>
      </>
    );
  }

  if (error) return (
    <>
      <p>No se pudo cargar el evento.</p>
      <button onClick={reintentar}>Reintentar</button>
    </>
  );

  if (!evento) return null;

  return (
    <article>
      {hayAtras
        ? <button onClick={() => navegar(-1)}>← Volver a la lista</button>
        : <Link to="/eventos">← Volver a la lista</Link>}
      <h1>{evento.nombre}</h1>
      <p>{evento.descripcion || "Sin descripción"}</p>
      <ul>
        <li>Lugar: {evento.lugar}</li>
        <li>
          Fecha:{" "}
          {new Date(evento.fecha).toLocaleString("es-CO", {
            dateStyle: "long",
            timeStyle: "short",
          })}
        </li>
        <li>Cupo total: {evento.cupo}</li>
        <li>Cupos disponibles: {evento.cupos_disponibles}</li>
      </ul>

      <span>

      </span>
    </article>
  );
}