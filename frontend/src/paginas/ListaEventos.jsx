// ListaEventos.jsx
import { Link, useSearchParams } from "react-router";
import useFetch from "../hooks/useFetch";

const API = import.meta.env.VITE_API_URL;

export default function ListaEventos() {
  const [params, setParams] = useSearchParams();

  const search = params.get("search") ?? "";
  const page = Number(params.get("page") ?? 1);
  const lugar = params.get("lugar__icontains") ?? "";
  const ordering = params.get("ordering") ?? "fecha"
  const desde = params.get("fecha__date__gte") ?? "";
  const hasta = params.get("fecha__date__lte") ?? "";
  const hayFiltros = search || lugar || desde || hasta;

  function cambiar(clave, valor) {
    const nuevos = new URLSearchParams(params);
    if (valor) nuevos.set(clave, valor);
    else nuevos.delete(clave);

    if (clave !== "page") nuevos.delete("page");
    setParams(nuevos, { replace: true });
  }

  const { datos, cargando, error, reintentar } = useFetch(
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
          placeholder="Filtrar por lugar"
          value={lugar}
          onChange={(e) => cambiar("lugar__icontains", e.target.value)}
        />

        <select value={ordering || "fecha"} onChange={(e) => cambiar("ordering", e.target.value)}>
          <option value="fecha">Más proximos</option>
          <option value="-fecha">Más lejanos</option>
          <option value="cupo">Menor cupo</option>
          <option value="-cupo">Mayor cupo</option>
        </select>

        <label>
          Desde
          <input type="date" value={desde}
            onChange={(e) => cambiar("fecha__date__gte", e.target.value)} />
        </label>

        <label>
          Hasta
          <input type="date" value={hasta}
            onChange={(e) => cambiar("fecha__date__lte", e.target.value)} />
        </label>
      </div>

      {cargando && <p>Cargando... el servidor puede estar despertando.</p>}
      {error && (
        <>
          <p>No se pudo cargar la lista.</p>
          <button onClick={reintentar}>Reintentar</button>
        </>
      )}
      {datos && datos.results.length === 0 && (
        <p>{hayFiltros ? "Nada coincide con tu búsqueda." : "Todavía no hay eventos."}</p>
      )}

      <div className="lista">
        {datos?.results.map((ev) => (
          <article key={ev.id}>
            <h2>{ev.nombre}</h2>
            <p>
              {ev.lugar} ·{" "}
              {new Date(ev.fecha).toLocaleString("es-CO", {
                day: "numeric",
                month: "short",
                hour: "numeric",
                minute: "2-digit",
              })}{" "}

              · {ev.cupos_disponibles}{" "}
              {ev.cupos_disponibles === 1 ? "cupo disponible" : "cupos disponibles"}
            </p>

            <Link to={`/eventos/${ev.id}`}>Ver</Link>
          </article>
        ))}
      </div>

      {datos && (
        <footer className="paginacion">
          <span>{datos.count} eventos</span>
          <button disabled={!datos.previous}
            onClick={() => cambiar("page", String(page - 1))}>Anterior</button>
          <span>Página {page} de {totalPaginas}</span>
          <button disabled={!datos.next}
            onClick={() => cambiar("page", String(page + 1))}>Siguiente</button>
        </footer>
      )}

    </section>
  );
}

