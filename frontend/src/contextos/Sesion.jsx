import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, proveedorGoogle } from "../firebase";

const SesionContext = createContext(null);

export function SesionProvider({ children }) {
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {

        return onAuthStateChanged(auth, (u) => {
            setUsuario(u);
            setCargando(false);
        })
    }, []);

    async function entrar() {
        try {
            await signInWithPopup(auth, proveedorGoogle);
        } catch (e) {

            if (e.code !== "auth/popup-closed-by-user") console.error(e);
        }
    }

    const salir = () => signOut(auth);

    return (
        <SesionContext.Provider value={{ usuario, cargando, entrar, salir }}>
            {children}
        </SesionContext.Provider>
    );
}

export function useSesion() {
    const valor = useContext(SesionContext);
    if (!valor) throw new Error("Falta <SesionProvider>")
    return valor;
}