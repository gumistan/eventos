import { Link, useParams, useSearchParams } from "react-router";
import useFetch from "../hooks/useFetch";

const API = import.meta.env.VITE_API_URL;

export default function InscritosEvento() {
    const { id } = useParams();
    const { datos, cargando, error, reintentar } = useFetch(`${API}/eventos/${id}/inscritos/`);
    const { datos: evento } = useFetch(`${API}/eventos/${id}/`);
    const [params, setParams] = useSearchParams();
    const page = Number(params.get("page") ?? 1);

    function irAPagina(n) {
        setParams({ page: String(n) }, { replace: true });
    }


    if (cargando) return <p>Cargando... el servidor puede estar despertando.</p>;

    if (error === "HTTP 404") {
        return (
            <>
                <h1>Evento no encontrado</h1>
                <Link to="/eventos">Volver a la lista</Link>
            </>
        );
    }

    if (error) return (
        <>
            <p>No se pudo cargar la lista de inscritos.</p>
            <button onClick={reintentar}>Reintentar</button>
        </>
    );

    if (!datos) return null;

    const totalPaginas = Math.max(1, Math.ceil(datos.count / 10));

    return (
        <section>
            <Link to={`/eventos/${id}`}>← Volver al evento</Link>
            <h1>Inscritos en {evento?.nombre}</h1>

            {datos.results.length === 0 ? (
                <p>No hay inscritos todavía.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Correo</th>
                            <th>Programa</th>
                            <th>Asistió</th>
                        </tr>
                    </thead>
                    <tbody>
                        {datos?.results.map((i) => (
                            <tr key={i.id}>
                                <td>{i.asistente_nombre}</td>
                                <td>{i.asistente_correo}</td>
                                <td>{i.asistente_programa}</td>
                                <td>{i.asistio ? "Sí" : "No"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <footer>
                <span>{datos.count} inscritos</span>
                <button disabled={!datos.previous} onClick={() => irAPagina(page - 1)}>
                    Anterior
                </button>
                <span>Página {page} de {totalPaginas}</span>
                <button disabled={!datos.next} onClick={() => irAPagina(page + 1)}>
                    Siguiente
                </button>
            </footer>
        </section>
    );
}