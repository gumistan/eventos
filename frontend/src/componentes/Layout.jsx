import { Link, Outlet } from 'react-router';

export default function Layout() {
    return (
        <>
            <header>
                <Link to="/">Eventos y talleres</Link>
            </header>
            <main>
                <Outlet />
            </main>
        </>
    );
}