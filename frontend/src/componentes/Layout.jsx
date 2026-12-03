import { Link, Outlet } from 'react-router';
import { useSesion } from "../contextos/Sesion";

export default function Layout() {
    const { usuario, cargando, entrar, salir } = useSesion();
    return (
        <>
            <header>
                <Link to="/eventos">Eventos y talleres</Link>
                {cargando ? null : usuario ? (
                    <span>
                        {usuario.photoURL && (
                            <img src={usuario.photoURL} alt="" width="30" height="30"
                                referrerPolicity="no-referrer" />
                        )}
                        {usuario.displayName}
                        <button onClick={salir}>Salir</button>
                    </span>
                ) : (
                    <button onClick={entrar}>Entrar con Google</button>
                )}
            </header>
            <main>
                <Outlet />
            </main>
        </>
    );
}