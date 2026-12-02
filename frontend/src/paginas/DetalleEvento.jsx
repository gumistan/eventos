// DetalleEvento.jsx
import { useParams } from "react-router";

export default function DetalleEvento() {
  const { id } = useParams();
  return <h1>Detalle del evento {id}</h1>;
}