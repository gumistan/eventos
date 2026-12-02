// ListaEventos.jsx
import { Link, useSearchParams } from "react-router";
import useFetch from "../hooks/useFetch";

const API = import.meta.env.VITE_API_URL;

export default function ListaEventos() {
  const [params, setParams] = useSearchParams();

  const search = params.get("search") ?? "";
  const page = Number(params.get("page") ?? 1);
  const lugar = params.get("lugar") ?? "";
  const ordering = params.get("ordering") ?? ""
  const desde = params.get("fecha__date__gte") ?? "";
  const hasta = params.get("fecha__date__lte") ?? "";

  function cambiar(clave, valor) {
    const nuevos = new URLSearchParams(params);
    if (valor) nuevos.set(clave, valor);
    else nuevos.delete(clave);

    if (clave !== "page") nuevos.delete("page");
    setParams(nuevos, { replace: true });
  }

  const { datos, cargando, error } = useFetch(
    `${API}/eventos/?${params.toString()}`
  );

  const totalPaginas = datos ? Math.max(1, Math.ceil(datos.count / 10)) : 1;


  return (
    <section>
      <h1>Próximos eventos</h1>
      <div className="filtros">
        <input
          type="search"
          placeholder="Buscar por nombre o descripción"
          value={search}
          onChange={(e) => cambiar("search", e.target.value)}
        />

        <input
         type="search"
         />


      </div>



    </section>
  );
}









