// NoEncontrada.jsx
import { Link } from "react-router";

export default function NoEncontrada() {
  return (
    <>
      <h1>Página no encontrada</h1>
      <Link to="/">Volver a la lista</Link>
    </>
  );
}