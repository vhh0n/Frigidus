import { enderecoServidor } from "../utils";

export async function apiRequest(endpoint, options = {}) {
    const usuarioLogado = localStorage.getItem("UsuarioLogado");

    let token = null;

    if (usuarioLogado) {
        try {
            const usuario = JSON.parse(usuarioLogado);
            token = usuario?.token;
        } catch (erro) {
            console.error("Erro ao ler usuário do localStorage:", erro);
        }
    }

    const headers = {
        "Content-Type": "application/json",
        ...options.headers,
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${enderecoServidor}${endpoint}`, {
        ...options,
        headers,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        // 401 = token inválido/expirado: volta para o login
        // (exceto no próprio login, onde 401 significa senha errada)
        if (response.status === 401 && endpoint !== "/login") {
            localStorage.removeItem("UsuarioLogado");
            window.location.href = "/login";
        }

        const erro = new Error(
            data.message || "Erro na comunicação com a API"
        );

        // permite tratar 403 (sem permissão), 404, 409... nas telas
        erro.status = response.status;

        throw erro;
    }

    return data;
}
