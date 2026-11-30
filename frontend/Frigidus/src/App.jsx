
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import LandingPage2 from "./pages/landingPage2";
import Login from "./pages/login";
import Monitoramento from "./pages/Monitoramento";
import Historico from "./pages/Historico";
import Controle from "./pages/Controle";
import Cadastro from "./pages/Cadastro";
import Principal from "./pages/Principal";
import Admin from "./pages/admin";

export default function App() {

    const [modoPretoBranco, setModoPretoBranco] = useState(() => {
        return localStorage.getItem("FrigidusModoPretoBranco") === "true";
    });

    useEffect(() => {
        const raiz = document.getElementById("root");

        if (raiz) {
            raiz.style.filter = modoPretoBranco
                ? "grayscale(100%)"
                : "none";
        }

        localStorage.setItem(
            "FrigidusModoPretoBranco",
            modoPretoBranco
        );

    }, [modoPretoBranco]);

    function alternarModo() {
        setModoPretoBranco(atual => !atual);
    }

    return (

        <BrowserRouter>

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

            <button
                type="button"
                onClick={alternarModo}
                title="Alternar modo preto e branco"
                aria-label="Alternar modo preto e branco"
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
                {modoPretoBranco ? "◐" : "◑"}
            </button>

        </BrowserRouter>

    );
}
