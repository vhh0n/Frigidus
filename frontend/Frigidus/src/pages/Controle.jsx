
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { apiRequest } from '../services/api';

function obterChaveFoto(usuario) {
    const identificador = String(
        usuario?.usuario?.id ||
        usuario?.id ||
        usuario?.usuario?.email ||
        usuario?.email ||
        usuario?.usuario?.nome ||
        usuario?.nome ||
        'usuario'
    ).toLowerCase();

    return `FrigidusFotoPerfil_${identificador}`;
}

export default function Controle() {
    const navigate = useNavigate();

    const [ambientes, setAmbientes] = useState([]);
    const [mensagem, setMensagem] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [usuario, setUsuario] = useState(null);
    const [fotoPerfil, setFotoPerfil] = useState(null);

    const fotoInputRef = useRef(null);

    useEffect(() => {
        const usuarioSalvo = localStorage.getItem('UsuarioLogado');

        if (!usuarioSalvo) {
            navigate('/');
            return;
        }

        try {
            const dadosUsuario = JSON.parse(usuarioSalvo);

            setUsuario(dadosUsuario);

            const chaveFoto = obterChaveFoto(dadosUsuario);
            const fotoSalva = localStorage.getItem(chaveFoto);

            setFotoPerfil(fotoSalva);
        } catch (erro) {
            console.error('Erro ao ler usuário:', erro);

            localStorage.removeItem('UsuarioLogado');
            navigate('/');
            return;
        }

        buscarAmbientes();
    }, [navigate]);

    async function buscarAmbientes() {
        try {
            setCarregando(true);
            setMensagem('');

            const dados = await apiRequest('/ambientes');

            setAmbientes(
                Array.isArray(dados)
                    ? dados
                    : dados?.ambientes || []
            );
        } catch (erro) {
            console.error(erro);

            setMensagem(
                erro.message || 'Erro ao carregar os ambientes.'
            );
        } finally {
            setCarregando(false);
        }
    }

    function alterarFotoPerfil(event) {
        const arquivo = event.target.files?.[0];

        if (!arquivo) return;

        if (!arquivo.type.startsWith('image/')) {
            alert('Selecione um arquivo de imagem válido.');
            event.target.value = '';
            return;
        }

        const leitor = new FileReader();

        leitor.onload = (e) => {
            const imagem = new Image();

            imagem.onload = () => {
                const tamanho = Math.min(
                    imagem.width,
                    imagem.height
                );

                const inicioX = (imagem.width - tamanho) / 2;
                const inicioY = (imagem.height - tamanho) / 2;

                const canvas = document.createElement('canvas');

                canvas.width = 256;
                canvas.height = 256;

                const contexto = canvas.getContext('2d');

                contexto.drawImage(
                    imagem,
                    inicioX,
                    inicioY,
                    tamanho,
                    tamanho,
                    0,
                    0,
                    256,
                    256
                );

                const foto = canvas.toDataURL('image/jpeg', 0.80);

                try {
                    const chaveFoto = obterChaveFoto(usuario);

                    localStorage.setItem(chaveFoto, foto);
                    setFotoPerfil(foto);
                } catch (erro) {
                    console.error('Erro ao salvar foto:', erro);
                    alert('Não foi possível salvar a foto. Tente uma imagem menor.');
                }
            };

            imagem.onerror = () => {
                alert('Não foi possível carregar essa imagem.');
            };

            imagem.src = e.target.result;
        };

        leitor.onerror = () => {
            alert('Erro ao ler o arquivo selecionado.');
        };

        leitor.readAsDataURL(arquivo);

        event.target.value = '';
    }

    const nomeUsuario =
        usuario?.usuario?.nome ||
        usuario?.nome ||
        '-';

    const emailUsuario =
        usuario?.usuario?.email ||
        usuario?.email ||
        '-';

    const estilos = {
        pagina: {
            minHeight: '100vh',
            background: '#07121f',
            color: '#f1f5f9',
            fontFamily: 'Arial, Helvetica, sans-serif'
        },

        cabecalho: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
            padding: '22px 7%',
            background: '#091725',
            borderBottom: '1px solid #1e3a50'
        },

        marca: {
            display: 'flex',
            alignItems: 'center',
            gap: '13px'
        },

        logo: {
            width: '45px',
            height: '45px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #0ea5e9, #38bdf8)',
            color: '#07121f',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '27px',
            fontWeight: 'bold'
        },

        nomeApp: {
            margin: 0,
            fontSize: '22px',
            letterSpacing: '1px'
        },

        subtitulo: {
            margin: '5px 0 0',
            fontSize: '11px',
            color: '#94a3b8',
            letterSpacing: '1.5px'
        },

        botoesCabecalho: {
            display: 'flex',
            alignItems: 'center',
            gap: '14px'
        },

        fotoCabecalho: {
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid #38bdf8',
            cursor: 'pointer',
            flexShrink: 0
        },

        avatarCabecalho: {
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: '#123b52',
            color: '#38bdf8',
            border: '2px solid #24516b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '21px',
            fontWeight: 'bold',
            cursor: 'pointer',
            flexShrink: 0
        },

        botao: {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '11px 18px',
            border: '1px solid #24516b',
            borderRadius: '9px',
            background: '#10283a',
            color: '#e0f2fe',
            fontWeight: 'bold',
            fontSize: '14px',
            cursor: 'pointer'
        },

        conteudo: {
            width: 'min(1100px, 86%)',
            margin: '0 auto',
            padding: '40px 0'
        },

        etiqueta: {
            color: '#38bdf8',
            fontSize: '12px',
            fontWeight: 'bold',
            letterSpacing: '2px',
            textTransform: 'uppercase'
        },

        titulo: {
            margin: '12px 0',
            fontSize: 'clamp(27px, 4vw, 36px)'
        },

        descricao: {
            margin: '0 0 30px',
            color: '#94a3b8',
            lineHeight: 1.7
        },

        secaoTitulo: {
            margin: '0 0 18px',
            fontSize: '20px'
        },

        cardUsuario: {
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
            padding: '24px',
            marginBottom: '35px',
            border: '1px solid #1e3a50',
            borderRadius: '15px',
            background: '#0d2131'
        },

        dadosUsuario: {
            minWidth: 0
        },

        nome: {
            margin: '0 0 7px',
            fontSize: '19px',
            overflowWrap: 'anywhere'
        },

        email: {
            margin: 0,
            color: '#94a3b8',
            fontSize: '14px',
            overflowWrap: 'anywhere'
        },

        cabecalhoAmbientes: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '15px',
            marginBottom: '20px'
        },

        contador: {
            color: '#94a3b8',
            fontSize: '13px'
        },

        botaoAtualizar: {
            padding: '9px 14px',
            border: 'none',
            borderRadius: '8px',
            background: '#0ea5e9',
            color: '#07121f',
            fontWeight: 'bold',
            cursor: 'pointer'
        },

        cards: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '18px'
        },

        card: {
            padding: '23px',
            border: '1px solid #1e3a50',
            borderRadius: '15px',
            background: '#0d2131',
            minWidth: 0
        },

        iconeAmbiente: {
            width: '42px',
            height: '42px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '17px',
            borderRadius: '11px',
            background: '#123b52',
            color: '#38bdf8',
            fontSize: '22px'
        },

        nomeAmbiente: {
            margin: '0 0 18px',
            fontSize: '18px',
            overflowWrap: 'anywhere'
        },

        detalhe: {
            display: 'flex',
            justifyContent: 'space-between',
            gap: '12px',
            margin: '13px 0',
            fontSize: '13px'
        },

        rotulo: {
            color: '#94a3b8'
        },

        valor: {
            color: '#e2e8f0',
            fontWeight: 'bold',
            textAlign: 'right'
        },

        aviso: {
            padding: '14px 16px',
            marginBottom: '20px',
            borderRadius: '10px',
            background: '#351c25',
            color: '#fecaca',
            border: '1px solid #7f3434',
            lineHeight: 1.5
        },

        estado: {
            padding: '30px 20px',
            textAlign: 'center',
            border: '1px dashed #24516b',
            borderRadius: '13px',
            background: '#0d2131',
            color: '#94a3b8',
            lineHeight: 1.7
        },

        rodape: {
            marginTop: '40px',
            paddingTop: '20px',
            borderTop: '1px solid #1e3a50',
            color: '#64748b',
            fontSize: '12px',
            textAlign: 'center'
        }
    };

    return (
        <div style={estilos.pagina}>
            <header style={estilos.cabecalho}>
                <div style={estilos.marca}>
                    <div style={estilos.logo}>F</div>

                    <div>
                        <h1 style={estilos.nomeApp}>FRIGIDUS</h1>
                        <p style={estilos.subtitulo}>
                            TECNOLOGIA INTELIGENTE
                        </p>
                    </div>
                </div>

                <div style={estilos.botoesCabecalho}>
                    <input
                        type="file"
                        accept="image/*"
                        ref={fotoInputRef}
                        onChange={alterarFotoPerfil}
                        style={{ display: 'none' }}
                    />

                    {fotoPerfil ? (
                        <img
                            src={fotoPerfil}
                            alt="Foto de perfil"
                            title="Clique para alterar a foto"
                            onClick={() => fotoInputRef.current?.click()}
                            style={estilos.fotoCabecalho}
                        />
                    ) : (
                        <div
                            title="Clique para adicionar uma foto"
                            onClick={() => fotoInputRef.current?.click()}
                            style={estilos.avatarCabecalho}
                        >
                            {nomeUsuario !== '-'
                                ? nomeUsuario.charAt(0).toUpperCase()
                                : 'U'}
                        </div>
                    )}

                    <button
                        type="button"
                        style={estilos.botao}
                        onClick={() => navigate('/Principal')}
                    >
                        ← Voltar ao painel
                    </button>
                </div>
            </header>

            <main style={estilos.conteudo}>
                <span style={estilos.etiqueta}>
                    Gerenciamento do sistema
                </span>

                <h2 style={estilos.titulo}>
                    Controle
                </h2>

                <p style={estilos.descricao}>
                    Consulte seus dados e confira os limites de
                    temperatura dos ambientes cadastrados.
                </p>

                <section>
                    <h3 style={estilos.secaoTitulo}>
                        Dados do usuário
                    </h3>

                    <div style={estilos.cardUsuario}>
                        <div style={estilos.dadosUsuario}>
                            <h4 style={estilos.nome}>
                                {nomeUsuario}
                            </h4>

                            <p style={estilos.email}>
                                {emailUsuario}
                            </p>
                        </div>
                    </div>
                </section>

                <section>
                    <div style={estilos.cabecalhoAmbientes}>
                        <div>
                            <h3 style={estilos.secaoTitulo}>
                                Ambientes cadastrados
                            </h3>

                            <span style={estilos.contador}>
                                {ambientes.length}{' '}
                                {ambientes.length === 1
                                    ? 'ambiente cadastrado'
                                    : 'ambientes cadastrados'}
                            </span>
                        </div>

                        <button
                            type="button"
                            style={{
                                ...estilos.botaoAtualizar,
                                opacity: carregando ? 0.7 : 1
                            }}
                            onClick={buscarAmbientes}
                            disabled={carregando}
                        >
                            ↻ {carregando ? 'Carregando...' : 'Atualizar'}
                        </button>
                    </div>

                    {mensagem && (
                        <div style={estilos.aviso}>
                            {mensagem}
                        </div>
                    )}

                    {carregando ? (
                        <div style={estilos.estado}>
                            Carregando ambientes...
                        </div>
                    ) : ambientes.length === 0 ? (
                        <div style={estilos.estado}>
                            Nenhum ambiente cadastrado.
                        </div>
                    ) : (
                        <div style={estilos.cards}>
                            {ambientes.map((ambiente) => (
                                <article
                                    key={ambiente.id_ambiente}
                                    style={estilos.card}
                                >
                                    <div style={estilos.iconeAmbiente}>
                                        ❄
                                    </div>

                                    <h4 style={estilos.nomeAmbiente}>
                                        {ambiente.sala ||
                                            `Ambiente ${ambiente.id_ambiente}`}
                                    </h4>

                                    <div style={estilos.detalhe}>
                                        <span style={estilos.rotulo}>
                                            ID do ambiente
                                        </span>

                                        <span style={estilos.valor}>
                                            {ambiente.id_ambiente ?? '-'}
                                        </span>
                                    </div>

                                    <div style={estilos.detalhe}>
                                        <span style={estilos.rotulo}>
                                            Temperatura mínima
                                        </span>

                                        <span style={estilos.valor}>
                                            {ambiente.temperatura_min ?? '--'} °C
                                        </span>
                                    </div>

                                    <div style={estilos.detalhe}>
                                        <span style={estilos.rotulo}>
                                            Temperatura máxima
                                        </span>

                                        <span style={estilos.valor}>
                                            {ambiente.temperatura_max ?? '--'} °C
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                <footer style={estilos.rodape}>
                    © 2026 Frigidus — Monitoramento inteligente de temperatura
                </footer>
            </main>
        </div>
    );
}
