import { Routes, Route, Navigate } from "react-router";
import Layout from "./componentes/Layout";
import ListaEventos from "./paginas/ListaEventos";
import DetalleEvento from "./paginas/DetalleEvento";
import InscritosEvento from "./paginas/InscritosEvento";
import NoEncontrada from "./paginas/NoEncontrada";

export default function App() {
 return (
 <Routes>
   <Route element={<Layout />}>
    <Route index element={<Navigate to="/eventos" replace />} />
    <Route path="eventos" element={<ListaEventos />} />
    <Route path="eventos/:id" element={<DetalleEvento />} />
    <Route path="eventos/:id/inscritos" element={<InscritosEvento />} />
    <Route path="*" element={<NoEncontrada />} />
   </Route>
 </Routes>

 );
}
