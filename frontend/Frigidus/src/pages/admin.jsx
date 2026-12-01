import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { apiRequest } from '../services/api';
import { ehAdmin, obterUsuarioLogado } from '../services/auth';
import { Estilos as EstilosBase, corPrincipal } from '../styles/Estilos';

// Tema Frigidus: azul-marinho, painéis escuros e detalhes em ciano.
const corTextos = '#f1f5f9';
const Estilos = {
    ...EstilosBase,
    container: {
        ...EstilosBase.container,
        minHeight: '100vh',
        background: '#07121f',
        color: '#f1f5f9',
        padding: '24px',
        boxSizing: 'border-box'
    },
    cabecalho: {
        ...EstilosBase.cabecalho,
        background: '#091725',
        color: '#f1f5f9',
        borderBottom: '1px solid #1e3a50',
        padding: '20px 24px',
        borderRadius: '14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        flexWrap: 'wrap',
        marginBottom: '24px'
    },
    titulo: {
        ...EstilosBase.titulo,
        color: '#38bdf8',
        margin: 0,
        fontWeight: 800
    },
    botao: {
        ...EstilosBase.botao,
        background: 'linear-gradient(135deg, #0284c7, #0ea5e9)',
        color: '#ffffff',
        border: '1px solid #38bdf8',
        borderRadius: '9px',
        padding: '10px 16px',
        fontWeight: 700,
        cursor: 'pointer',
        transition: '0.2s'
    },
    conteudoPrincipal: {
        ...EstilosBase.conteudoPrincipal,
        width: '100%',
        maxWidth: '1400px',
        margin: '0 auto',
        color: '#f1f5f9'
    },
    navegacao: {
        ...EstilosBase.navegacao,
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        padding: '14px',
        marginBottom: '22px',
        background: '#0d2131',
        border: '1px solid #1e3a50',
        borderRadius: '12px'
    },
    secao: {
        ...EstilosBase.secao,
        background: '#0d2131',
        color: '#f1f5f9',
        border: '1px solid #1e3a50',
        borderRadius: '14px',
        padding: '22px',
        marginBottom: '22px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.18)'
    },
    cards: {
        ...EstilosBase.cards,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '16px',
        marginBottom: '22px'
    },
    card: {
        ...EstilosBase.card,
        background: '#0d2131',
        color: '#f1f5f9',
        border: '1px solid #1e3a50',
        borderRadius: '14px',
        padding: '22px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.18)'
    },
    cardTitulo: {
        ...EstilosBase.cardTitulo,
        color: '#94a3b8',
        marginTop: 0,
        fontSize: '14px',
        fontWeight: 600
    },
    cardValor: {
        ...EstilosBase.cardValor,
        color: '#38bdf8',
        fontSize: '32px',
        fontWeight: 800,
        marginBottom: 0
    },
    tabela: {
        ...EstilosBase.tabela,
        width: '100%',
        borderCollapse: 'collapse',
        color: '#f1f5f9',
        background: '#0d2131'
    },
    celula: {
        ...EstilosBase.celula,
        color: '#e2e8f0',
        padding: '13px 14px',
        borderBottom: '1px solid #1e3a50',
        textAlign: 'left',
        verticalAlign: 'middle'
    }
};


// Estilos específicos desta página
const estiloCampo = {
    padding: '10px',
    border: '1px solid #28506a',
    borderRadius: '8px',
    fontSize: '15px',
    minWidth: '160px',
    padding: '11px 12px',
    background: '#071725',
    color: '#f1f5f9',
    outline: 'none',
    boxSizing: 'border-box'
};

const estiloBotaoPerigo = {
    ...Estilos.botao,
    background: '#7f1d1d',
    color: '#fee2e2',
    border: '1px solid #ef4444',
    borderRadius: '8px',
    padding: '7px 12px',
    fontSize: '13px',
    fontWeight: 700,
};

const estiloBotaoPequeno = {
    ...Estilos.botao,
    padding: '7px 12px',
    fontSize: '13px',
    marginRight: '6px',
    background: '#075985',
    color: '#e0f2fe',
    border: '1px solid #0ea5e9',
    borderRadius: '8px'
};

const estiloFormulario = {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    marginTop: '15px'
};

const estiloRotulo = {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    fontSize: '14px',
    color: corTextos
};

// Etiqueta com o ID do ambiente (o mesmo número que o ESP32 envia)
const estiloIdAmbiente = {
    display: 'inline-block',
    minWidth: '34px',
    textAlign: 'center',
    padding: '4px 10px',
    borderRadius: '8px',
    background: '#071725',
    border: '1px solid #38bdf8',
    color: '#38bdf8',
    fontWeight: 800,
    fontFamily: 'monospace',
    fontSize: '14px'
};

const estiloDica = {
    margin: '14px 0 0',
    fontSize: '13px',
    color: '#94a3b8'
};


// GET /ambientes e /leituras devolvem 404 quando não há nada cadastrado
function listaOuVazia(erro) {
    if (erro.status === 404) return [];
    throw erro;
}


export default function Admin() {

    const navigate = useNavigate();

    const [aba, setAba] = useState('usuarios');
    const [mensagem, setMensagem] = useState(null); // { tipo, texto }

    const permitido = ehAdmin();

    useEffect(() => {

        // Usuário comum (ou sem login) não fica nesta tela.
        // A API também bloqueia (403), isto é só a parte visual.
        if (!obterUsuarioLogado()) {
            navigate('/login');
        } else if (!permitido) {
            navigate('/Principal');
        }

    }, [navigate, permitido]);


    if (!permitido) return null;


    // Executa uma chamada e mostra o resultado na tela
    async function executar(acao, textoSucesso) {

        try {

            await acao();

            setMensagem(
                textoSucesso
                    ? { tipo: 'ok', texto: textoSucesso }
                    : null
            );

            return true;

        } catch (erro) {

            console.error(erro);

            setMensagem({
                tipo: 'erro',
                texto:
                    erro.status === 403
                        ? 'Você não tem permissão para esta ação.'
                        : erro.message
            });

            return false;
        }
    }


    function trocarAba(nova) {
        setAba(nova);
        setMensagem(null);
    }


    const abas = [
        ['usuarios', 'Usuários'],
        ['ambientes', 'Ambientes'],
        ['leituras', 'Leituras']
    ];


    return (

        <div style={Estilos.container}>

            <header style={Estilos.cabecalho}>

                <h1 style={Estilos.titulo}>
                    Administração
                </h1>

                <button
                    style={Estilos.botao}
                    onClick={() => navigate('/Principal')}
                >
                    Voltar
                </button>

            </header>

            <main style={Estilos.conteudoPrincipal}>

                <div style={Estilos.navegacao}>

                    {abas.map(([id, nome]) => (

                        <button
                            key={id}
                            style={{
                                ...Estilos.botao,
                                opacity: aba === id ? 1 : 0.55
                            }}
                            onClick={() => trocarAba(id)}
                        >
                            {nome}
                        </button>

                    ))}

                </div>

                {mensagem && (

                    <div style={Estilos.secao}>
                        <p
                            role="status"
                            style={{
                                color:
                                    mensagem.tipo === 'ok'
                                        ? '#4ade80'
                                        : '#f87171'
                            }}
                        >
                            {mensagem.texto}
                        </p>
                    </div>

                )}

                {aba === 'usuarios' && <Usuarios executar={executar} />}
                {aba === 'ambientes' && <Ambientes executar={executar} />}
                {aba === 'leituras' && <Leituras executar={executar} />}

            </main>

        </div>
    );
}


// ==========================================
// USUÁRIOS
// ==========================================

function Usuarios({ executar }) {

    const formVazio = { nome: '', email: '', senha: '' };

    const [usuarios, setUsuarios] = useState([]);
    const [quantidade, setQuantidade] = useState(null);
    const [form, setForm] = useState(formVazio);

    const meuId = obterUsuarioLogado()?.usuario?.id_usuario;


    async function carregar() {

        await executar(async () => {

            setUsuarios(await apiRequest('/usuarios').catch(listaOuVazia));

            const total = await apiRequest('/usuarios/quantidade');

            setQuantidade(total.quantidade);
        });
    }

    useEffect(() => {
        carregar();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    async function cadastrar(event) {

        event.preventDefault();

        if (form.senha.length < 6) {
            await executar(async () => {
                throw new Error('A senha deve ter pelo menos 6 caracteres.');
            });
            return;
        }

        // Ajuste a rota/campos aqui se a sua API de cadastro for diferente
        const ok = await executar(
            () => apiRequest('/usuarios', {
                method: 'POST',
                body: JSON.stringify({
                    nome: form.nome.trim(),
                    email: form.email.trim(),
                    senha: form.senha
                })
            }),
            'Usuário cadastrado com sucesso.'
        );

        if (ok) {
            setForm(formVazio);
            carregar();
        }
    }


    async function promover(usuario) {

        if (!window.confirm(`Tornar ${usuario.nome} administrador?`)) return;

        const ok = await executar(
            () => apiRequest(
                `/usuarios/${usuario.id_usuario}/admin`,
                { method: 'PUT' }
            ),
            `${usuario.nome} agora é administrador (vale no próximo login dessa pessoa).`
        );

        if (ok) carregar();
    }


    async function excluir(usuario) {

        if (!window.confirm(
            `Excluir o usuário ${usuario.nome}? Isso não pode ser desfeito.`
        )) return;

        const ok = await executar(
            () => apiRequest(
                `/usuarios/${usuario.id_usuario}`,
                { method: 'DELETE' }
            ),
            'Usuário excluído.'
        );

        if (ok) carregar();
    }


    return (

        <>
            <div style={Estilos.cards}>

                <div style={Estilos.card}>
                    <h3 style={Estilos.cardTitulo}>Total de usuários</h3>
                    <p style={Estilos.cardValor}>{quantidade ?? '--'}</p>
                </div>

                <div style={Estilos.card}>
                    <h3 style={Estilos.cardTitulo}>Administradores</h3>
                    <p style={Estilos.cardValor}>
                        {usuarios.filter((u) => u.role === 'admin').length}
                    </p>
                </div>

            </div>

            <div style={Estilos.secao}>

                <h2>Cadastrar usuário</h2>

                <form style={estiloFormulario} onSubmit={cadastrar}>

                    <label style={estiloRotulo}>
                        Nome
                        <input
                            style={estiloCampo}
                            type="text"
                            required
                            value={form.nome}
                            onChange={(e) => setForm({ ...form, nome: e.target.value })}
                        />
                    </label>

                    <label style={estiloRotulo}>
                        E-mail
                        <input
                            style={estiloCampo}
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                    </label>

                    <label style={estiloRotulo}>
                        Senha
                        <input
                            style={estiloCampo}
                            type="password"
                            required
                            minLength={6}
                            autoComplete="new-password"
                            value={form.senha}
                            onChange={(e) => setForm({ ...form, senha: e.target.value })}
                        />
                    </label>

                    <button type="submit" style={Estilos.botao}>
                        Cadastrar
                    </button>

                </form>

                <p style={estiloDica}>
                    O usuário é criado como comum. Para torná-lo administrador,
                    use o botão &quot;Tornar admin&quot; na lista abaixo.
                </p>

            </div>

            <div style={{ ...Estilos.secao, overflowX: 'auto' }}>

                <h2>Lista de usuários</h2>

                <table style={Estilos.tabela}>

                    <thead>
                        <tr>
                            <th style={Estilos.celula}>Nome</th>
                            <th style={Estilos.celula}>E-mail</th>
                            <th style={Estilos.celula}>Perfil</th>
                            <th style={Estilos.celula}>Ações</th>
                        </tr>
                    </thead>

                    <tbody>

                        {usuarios.map((u) => (

                            <tr key={u.id_usuario}>

                                <td style={Estilos.celula}>{u.nome}</td>
                                <td style={Estilos.celula}>{u.email}</td>

                                <td style={Estilos.celula}>
                                    {u.role === 'admin' ? 'Administrador' : 'Usuário'}
                                </td>

                                <td style={Estilos.celula}>

                                    {u.role !== 'admin' && (
                                        <button
                                            style={estiloBotaoPequeno}
                                            onClick={() => promover(u)}
                                        >
                                            Tornar admin
                                        </button>
                                    )}

                                    {u.id_usuario !== meuId && (
                                        <button
                                            style={estiloBotaoPerigo}
                                            onClick={() => excluir(u)}
                                        >
                                            Excluir
                                        </button>
                                    )}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

                {usuarios.length === 0 && <p>Nenhum usuário encontrado.</p>}

            </div>
        </>
    );
}


// ==========================================
// AMBIENTES
// ==========================================

function Ambientes({ executar }) {

    const formVazio = { sala: '', temperatura_min: '', temperatura_max: '' };

    const [ambientes, setAmbientes] = useState([]);
    const [form, setForm] = useState(formVazio);

    // editando = ID original do ambiente em edição (null = nenhum)
    const [editando, setEditando] = useState(null);
    const [formEdicao, setFormEdicao] = useState(null);


    async function carregar() {

        await executar(async () => {
            setAmbientes(await apiRequest('/ambientes/admin').catch(listaOuVazia));
        });
    }

    useEffect(() => {
        carregar();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    async function cadastrar(event) {

        event.preventDefault();

        if (Number(form.temperatura_min) >= Number(form.temperatura_max)) {
            await executar(async () => {
                throw new Error('A temperatura mínima deve ser menor que a máxima.');
            });
            return;
        }

        const ok = await executar(
            () => apiRequest('/ambientes', {
                method: 'POST',
                body: JSON.stringify({
                    sala: form.sala.trim(),
                    temperatura_min: Number(form.temperatura_min),
                    temperatura_max: Number(form.temperatura_max)
                })
            }),
            'Ambiente cadastrado com sucesso.'
        );

        if (ok) {
            setForm(formVazio);
            carregar();
        }
    }


    function iniciarEdicao(ambiente) {
        setEditando(ambiente.id_ambiente);
        setFormEdicao({
            id_ambiente: String(ambiente.id_ambiente),
            sala: ambiente.sala,
            temperatura_min: String(ambiente.temperatura_min),
            temperatura_max: String(ambiente.temperatura_max)
        });
    }


    function cancelarEdicao() {
        setEditando(null);
        setFormEdicao(null);
    }


    async function salvarEdicao(idOriginal) {

        const novoId = Number(formEdicao.id_ambiente);

        if (!Number.isInteger(novoId) || novoId <= 0) {
            await executar(async () => {
                throw new Error('O ID deve ser um número inteiro maior que zero.');
            });
            return;
        }

        if (Number(formEdicao.temperatura_min) >= Number(formEdicao.temperatura_max)) {
            await executar(async () => {
                throw new Error('A temperatura mínima deve ser menor que a máxima.');
            });
            return;
        }

        if (
            novoId !== idOriginal &&
            !window.confirm(
                `Mudar o ID de ${idOriginal} para ${novoId}? ` +
                'O ESP32 deste ambiente precisa enviar o novo ID.'
            )
        ) return;

        // Ajuste a rota/campos aqui se a sua API de edição for diferente
        const ok = await executar(
            () => apiRequest(`/ambientes/${idOriginal}`, {
                method: 'PUT',
                body: JSON.stringify({
                    id_ambiente: novoId,
                    sala: formEdicao.sala.trim(),
                    temperatura_min: Number(formEdicao.temperatura_min),
                    temperatura_max: Number(formEdicao.temperatura_max)
                })
            }),
            'Ambiente atualizado com sucesso.'
        );

        if (ok) {
            cancelarEdicao();
            carregar();
        }
    }


    async function alterarStatus(ambiente) {
        const ativo = ambiente.ativo === false;
        const confirmacao = ativo
            ? `Ativar novamente o ambiente ${ambiente.sala}?`
            : `Desativar o ambiente ${ambiente.sala}?`;

        if (!window.confirm(confirmacao)) return;

        const ok = await executar(() => apiRequest(
            `/ambientes/${ambiente.id_ambiente}/status`,
            {
                method: 'PATCH',
                body: JSON.stringify({ ativo })
            }
        ), `Ambiente ${ativo ? 'ativado' : 'desativado'} com sucesso.`);

        if (ok) carregar();
    }


    return (

        <>
            <div style={Estilos.secao}>

                <h2>Cadastrar ambiente</h2>

                <form style={estiloFormulario} onSubmit={cadastrar}>

                    <label style={estiloRotulo}>
                        Sala
                        <input
                            style={estiloCampo}
                            type="text"
                            required
                            value={form.sala}
                            onChange={(e) => setForm({ ...form, sala: e.target.value })}
                        />
                    </label>

                    <label style={estiloRotulo}>
                        Temperatura mínima (°C)
                        <input
                            style={estiloCampo}
                            type="number"
                            step="0.1"
                            required
                            value={form.temperatura_min}
                            onChange={(e) => setForm({ ...form, temperatura_min: e.target.value })}
                        />
                    </label>

                    <label style={estiloRotulo}>
                        Temperatura máxima (°C)
                        <input
                            style={estiloCampo}
                            type="number"
                            step="0.1"
                            required
                            value={form.temperatura_max}
                            onChange={(e) => setForm({ ...form, temperatura_max: e.target.value })}
                        />
                    </label>

                    <button type="submit" style={Estilos.botao}>
                        Cadastrar
                    </button>

                </form>

            </div>

            <div style={{ ...Estilos.secao, overflowX: 'auto' }}>

                <h2>Ambientes cadastrados</h2>

                <table style={Estilos.tabela}>

                    <thead>
                        <tr>
                            <th style={Estilos.celula}>ID</th>
                            <th style={Estilos.celula}>Sala</th>
                            <th style={Estilos.celula}>Mínima</th>
                            <th style={Estilos.celula}>Máxima</th>
                            <th style={Estilos.celula}>Status</th>
                            <th style={Estilos.celula}>Ações</th>
                        </tr>
                    </thead>

                    <tbody>

                        {ambientes.map((a) => (

                            editando === a.id_ambiente ? (

                            <tr key={a.id_ambiente}>
                                <td style={Estilos.celula}>
                                    <input
                                        style={{ ...estiloCampo, minWidth: '70px', width: '80px' }}
                                        type="number"
                                        min="1"
                                        step="1"
                                        value={formEdicao.id_ambiente}
                                        onChange={(e) => setFormEdicao({ ...formEdicao, id_ambiente: e.target.value })}
                                    />
                                </td>
                                <td style={Estilos.celula}>
                                    <input
                                        style={{ ...estiloCampo, width: '100%' }}
                                        type="text"
                                        value={formEdicao.sala}
                                        onChange={(e) => setFormEdicao({ ...formEdicao, sala: e.target.value })}
                                    />
                                </td>
                                <td style={Estilos.celula}>
                                    <input
                                        style={{ ...estiloCampo, minWidth: '90px', width: '110px' }}
                                        type="number"
                                        step="0.1"
                                        value={formEdicao.temperatura_min}
                                        onChange={(e) => setFormEdicao({ ...formEdicao, temperatura_min: e.target.value })}
                                    />
                                </td>
                                <td style={Estilos.celula}>
                                    <input
                                        style={{ ...estiloCampo, minWidth: '90px', width: '110px' }}
                                        type="number"
                                        step="0.1"
                                        value={formEdicao.temperatura_max}
                                        onChange={(e) => setFormEdicao({ ...formEdicao, temperatura_max: e.target.value })}
                                    />
                                </td>
                                <td style={Estilos.celula}>
                                    <span style={{
                                        display: 'inline-block',
                                        padding: '4px 9px',
                                        borderRadius: '999px',
                                        color: a.ativo === false ? '#fca5a5' : '#86efac',
                                        background: a.ativo === false
                                            ? 'rgba(248, 113, 113, 0.12)'
                                            : 'rgba(74, 222, 128, 0.12)',
                                        fontSize: '12px',
                                        fontWeight: 700
                                    }}>
                                        {a.ativo === false ? 'Desativado' : 'Ativo'}
                                    </span>
                                </td>
                                <td style={Estilos.celula}>
                                    <button
                                        style={estiloBotaoPequeno}
                                        onClick={() => salvarEdicao(a.id_ambiente)}
                                    >
                                        Salvar
                                    </button>
                                    <button
                                        style={{ ...estiloBotaoPequeno, background: '#1e3a50' }}
                                        onClick={cancelarEdicao}
                                    >
                                        Cancelar
                                    </button>
                                </td>
                            </tr>

                            ) : (

                            <tr key={a.id_ambiente}>
                                <td style={Estilos.celula}>
                                    <span style={estiloIdAmbiente}>{a.id_ambiente}</span>
                                </td>
                                <td style={Estilos.celula}>{a.sala}</td>
                                <td style={Estilos.celula}>{a.temperatura_min} °C</td>
                                <td style={Estilos.celula}>{a.temperatura_max} °C</td>
                                <td style={Estilos.celula}>
                                    <span style={{
                                        display: 'inline-block',
                                        padding: '4px 9px',
                                        borderRadius: '999px',
                                        color: a.ativo === false ? '#fca5a5' : '#86efac',
                                        background: a.ativo === false
                                            ? 'rgba(248, 113, 113, 0.12)'
                                            : 'rgba(74, 222, 128, 0.12)',
                                        fontSize: '12px',
                                        fontWeight: 700
                                    }}>
                                        {a.ativo === false ? 'Desativado' : 'Ativo'}
                                    </span>
                                </td>
                                <td style={Estilos.celula}>
                                    <button
                                        style={estiloBotaoPequeno}
                                        onClick={() => iniciarEdicao(a)}
                                    >
                                        Editar
                                    </button>
                                    <button
                                        style={a.ativo === false
                                            ? estiloBotaoPequeno
                                            : estiloBotaoPerigo}
                                        onClick={() => alterarStatus(a)}
                                    >
                                        {a.ativo === false ? 'Ativar' : 'Desativar'}
                                    </button>
                                </td>
                            </tr>

                            )

                        ))}

                    </tbody>

                </table>

                {ambientes.length === 0 && <p>Nenhum ambiente cadastrado.</p>}

                <p style={estiloDica}>
                    Use o ID de cada ambiente no ESP32, no campo
                    {' '}<code>id_ambiente</code> enviado para <code>/leituras</code>.
                </p>

            </div>
        </>
    );
}


// ==========================================
// LEITURAS
// ==========================================

function Leituras({ executar }) {

    const formVazio = { id_ambiente: '', temperatura: '', umidade: '' };

    const [ambientes, setAmbientes] = useState([]);
    const [leituras, setLeituras] = useState([]);
    const [form, setForm] = useState(formVazio);


    async function carregar() {

        await executar(async () => {
            setAmbientes(await apiRequest('/ambientes').catch(listaOuVazia));
            setLeituras(await apiRequest('/leituras/recentes').catch(listaOuVazia));
        });
    }

    useEffect(() => {
        carregar();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    async function cadastrar(event) {

        event.preventDefault();

        const ok = await executar(
            () => apiRequest('/leituras', {
                method: 'POST',
                body: JSON.stringify({
                    id_ambiente: Number(form.id_ambiente),
                    temperatura: Number(form.temperatura),
                    umidade: Number(form.umidade)
                })
            }),
            'Leitura cadastrada com sucesso.'
        );

        if (ok) {
            setForm(formVazio);
            carregar();
        }
    }


    async function excluir(leitura) {

        if (!window.confirm('Excluir esta leitura?')) return;

        const ok = await executar(
            () => apiRequest(
                `/leituras/${leitura.id_leitura}`,
                { method: 'DELETE' }
            ),
            'Leitura excluída.'
        );

        if (ok) carregar();
    }


    function nomeDoAmbiente(id) {
        return ambientes.find((a) => a.id_ambiente === id)?.sala ?? `Ambiente ${id}`;
    }


    return (

        <>
            <div style={Estilos.secao}>

                <h2>Cadastrar leitura</h2>

                <form style={estiloFormulario} onSubmit={cadastrar}>

                    <label style={estiloRotulo}>
                        Ambiente
                        <select
                            style={estiloCampo}
                            required
                            value={form.id_ambiente}
                            onChange={(e) => setForm({ ...form, id_ambiente: e.target.value })}
                        >
                            <option value="">Selecione...</option>
                            {ambientes.map((a) => (
                                <option key={a.id_ambiente} value={a.id_ambiente}>
                                    {a.id_ambiente} - {a.sala}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label style={estiloRotulo}>
                        Temperatura (°C)
                        <input
                            style={estiloCampo}
                            type="number"
                            step="0.1"
                            required
                            value={form.temperatura}
                            onChange={(e) => setForm({ ...form, temperatura: e.target.value })}
                        />
                    </label>

                    <label style={estiloRotulo}>
                        Umidade (%)
                        <input
                            style={estiloCampo}
                            type="number"
                            step="0.1"
                            min="0"
                            max="100"
                            required
                            value={form.umidade}
                            onChange={(e) => setForm({ ...form, umidade: e.target.value })}
                        />
                    </label>

                    <button type="submit" style={Estilos.botao}>
                        Cadastrar
                    </button>

                </form>

            </div>

            <div style={{ ...Estilos.secao, overflowX: 'auto' }}>

                <h2>Últimas leituras</h2>

                <table style={Estilos.tabela}>

                    <thead>
                        <tr>
                            <th style={Estilos.celula}>Ambiente</th>
                            <th style={Estilos.celula}>Temperatura</th>
                            <th style={Estilos.celula}>Umidade</th>
                            <th style={Estilos.celula}>Data</th>
                            <th style={Estilos.celula}>Ações</th>
                        </tr>
                    </thead>

                    <tbody>

                        {leituras.map((l) => (

                            <tr key={l.id_leitura}>
                                <td style={Estilos.celula}>{nomeDoAmbiente(l.id_ambiente)}</td>
                                <td style={{ ...Estilos.celula, color: corPrincipal }}>{l.temperatura} °C</td>
                                <td style={Estilos.celula}>{l.umidade} %</td>
                                <td style={Estilos.celula}>
                                    {new Date(l.data_hora).toLocaleString('pt-BR')}
                                </td>
                                <td style={Estilos.celula}>
                                    <button
                                        style={estiloBotaoPerigo}
                                        onClick={() => excluir(l)}
                                    >
                                        Excluir
                                    </button>
                                </td>
                            </tr>

                        ))}

                    </tbody>

                </table>

                {leituras.length === 0 && <p>Nenhuma leitura cadastrada.</p>}

            </div>
        </>
    );
}
