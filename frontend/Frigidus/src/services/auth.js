// Dados do usuário salvos no login (localStorage "UsuarioLogado")
// IMPORTANTE: isto serve só para mostrar/esconder telas.
// Quem barra de verdade as ações de admin é a API (erro 403).

export function obterUsuarioLogado() {
    try {
        return JSON.parse(localStorage.getItem('UsuarioLogado'));
    } catch {
        return null;
    }
}

export function ehAdmin() {
    const dados = obterUsuarioLogado();
    return (dados?.usuario?.role ?? dados?.role) === 'admin';
}
