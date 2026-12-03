import { useEffect, useState } from "react";

export default function useFetch(url) {
    const [datos, setDatos] = useState(null);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [intento, setIntento] = useState(0);


    useEffect(() => {
        if (!url) return;
        const control = new AbortController();

        async function cargar() {
            setCargando(true);
            setError(null);

            try {
                const r = await fetch(url, { signal: control.signal });
                if (!r.ok) throw new Error(`HTTP ${r.status}`);
                setDatos(await r.json());

            } catch (e) {
                if (e.name !== "AbortError") setError(e.message);

            } finally {
                if (!control.signal.aborted) setCargando(false);
            }
        }
        cargar();
        return () => control.abort();

    }, [url, intento]);


    return { 
        datos, 
        cargando, 
        error,
        reintentar: () => setIntento((n) => n + 1),
    };

}