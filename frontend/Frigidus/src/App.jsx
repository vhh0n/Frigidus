import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MdDarkMode, MdLightMode } from "react-icons/md";

import LandingPage from "./pages/LandingPage";
import LandingPage2 from "./pages/landingPage2";
import Login from "./pages/login";
import Monitoramento from "./pages/Monitoramento";
import Historico from "./pages/Historico";
import Controle from "./pages/Controle";
import Cadastro from "./pages/Cadastro";
import Principal from "./pages/Principal";
import Admin from "./pages/admin";

// Re-inverte imagens/vídeos/canvas quando o modo claro (invertido) está ativo,
// para que as mídias voltem às cores originais.
const estilosModoClaro = `
    .modo-claro img,
    .modo-claro video,
    .modo-claro canvas {
        filter: invert(1) hue-rotate(180deg);
    }
`;

export default function App() {

    const [modoClaro, setModoClaro] = useState(() => {
        const temaSalvo = localStorage.getItem("FrigidusTema");
        return temaSalvo
            ? temaSalvo === "claro"
            : localStorage.getItem("FrigidusModoPretoBranco") === "true";
    });

    useEffect(() => {
        localStorage.setItem("FrigidusTema", modoClaro ? "claro" : "escuro");
    }, [modoClaro]);

    function alternarModo() {
        setModoClaro(atual => !atual);
    }

    return (

        <BrowserRouter>

            <style>{estilosModoClaro}</style>

            <div
                className={modoClaro ? "modo-claro" : ""}
                style={{
                    minHeight: "100vh",
                    filter: modoClaro ? "invert(1) hue-rotate(180deg)" : "none"
                }}
            >
                <Routes>

                    <Route
                        path="/"
                        element={<LandingPage />}
                    />

                    <Route
                        path="/sobre"
                        element={<LandingPage2 />}
                    />

                    <Route
                        path="/Principal"
                        element={<Principal />}
                    />

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/cadastro"
                        element={<Cadastro />}
                    />

                    <Route
                        path="/Monitoramento"
                        element={<Monitoramento />}
                    />

                    <Route
                        path="/Historico"
                        element={<Historico />}
                    />

                    <Route
                        path="/Controle"
                        element={<Controle />}
                    />

                    <Route
                        path="/Admin"
                        element={<Admin />}
                    />

                </Routes>
            </div>

            <button
                type="button"
                onClick={alternarModo}
                title={modoClaro ? "Ativar tema escuro" : "Ativar tema claro"}
                aria-label={modoClaro ? "Ativar tema escuro" : "Ativar tema claro"}
                aria-pressed={modoClaro}
                style={{
                    position: "fixed",
                    right: "22px",
                    bottom: "22px",
                    zIndex: 99999,
                    width: "52px",
                    height: "52px",
                    borderRadius: "50%",
                    border: "1px solid #64748b",
                    background: "#111827",
                    color: "#ffffff",
                    fontSize: "23px",
                    cursor: "pointer",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "0.3s"
                }}
            >
                {modoClaro ? <MdDarkMode /> : <MdLightMode />}
            </button>

        </BrowserRouter>

    );
}
