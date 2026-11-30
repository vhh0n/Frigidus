
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    MdArrowBack,
    MdHistory,
    MdThermostat,
    MdWaterDrop,
    MdCalendarMonth,
    MdRefresh
} from 'react-icons/md';

import { apiRequest } from '../services/api';

// Utiliza exatamente a mesma identificação de usuário do Principal.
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

export default function Historico() {
    const navigate = useNavigate();

    const [leituras, setLeituras] = useState([]);
    const [mensagem, setMensagem] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [fotoPerfil, setFotoPerfil] = useState(null);

    const fotoInputRef = useRef(null);

    useEffect(() => {
        const usuarioSalvo = localStorage.getItem('UsuarioLogado');

        if (!usuarioSalvo) {
            navigate('/');
            return;
        }

        try {
            const usuario = JSON.parse(usuarioSalvo);

            // Busca a mesma foto utilizada no Principal.
            const chaveFoto = obterChaveFoto(usuario);
            const fotoSalva = localStorage.getItem(chaveFoto);

            setFotoPerfil(fotoSalva);

            buscarLeituras();
        } catch (erro) {
            console.error(erro);
            localStorage.removeItem('UsuarioLogado');
            navigate('/');
        }
    }, [navigate]);

    async function buscarLeituras() {
        try {
            setCarregando(true);
            setMensagem('');

            const dados = await apiRequest('/leituras');

            setLeituras(
                Array.isArray(dados)
                    ? dados
                    : dados?.leituras || []
            );
        } catch (erro) {
            console.error('Erro ao carregar histórico:', erro);

            setMensagem(
                erro.message || 'Erro ao carregar o histórico.'
            );
        } finally {
            setCarregando(false);
        }
    }

    // Permite escolher ou trocar a foto de perfil.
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
                const canvas = document.createElement('canvas');
                const tamanho = 256;

                canvas.width = tamanho;
                canvas.height = tamanho;

                const contexto = canvas.getContext('2d');

                const menorLado = Math.min(
                    imagem.width,
                    imagem.height
                );

                const inicioX = (imagem.width - menorLado) / 2;
                const inicioY = (imagem.height - menorLado) / 2;

                contexto.drawImage(
                    imagem,
                    inicioX,
                    inicioY,
                    menorLado,
                    menorLado,
                    0,
                    0,
                    tamanho,
                    tamanho
                );

                const fotoRedimensionada = canvas.toDataURL(
                    'image/jpeg',
                    0.80
                );

                const usuarioSalvo = localStorage.getItem('UsuarioLogado');

                try {
                    const usuario = JSON.parse(usuarioSalvo);
                    const chaveFoto = obterChaveFoto(usuario);

                    localStorage.setItem(
                        chaveFoto,
                        fotoRedimensionada
                    );

                    setFotoPerfil(fotoRedimensionada);
                } catch (erro) {
                    console.error(erro);
                    alert('Não foi possível salvar a foto. Tente uma imagem menor.');
                }
            };

            imagem.onerror = () => {
                alert('Não foi possível carregar essa imagem.');
            };

            imagem.src = e.target.result;
        };

        leitor.readAsDataURL(arquivo);
        event.target.value = '';
    }

    function formatarData(data) {
        if (!data) return '-';

        const dataFormatada = new Date(data);

        if (Number.isNaN(dataFormatada.getTime())) {
            return data;
        }

        return dataFormatada.toLocaleString('pt-BR');
    }

    const estilos = {
        pagina: {
            minHeight: '100vh',
            boxSizing: 'border-box',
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

        acoesCabecalho: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
        },

        botaoFoto: {
            width: '43px',
            height: '43px',
            borderRadius: '50%',
            border: '2px solid #38bdf8',
            background: '#123b52',
            color: '#e0f2fe',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            cursor: 'pointer',
            padding: 0,
            fontSize: '18px',
            fontWeight: 'bold',
            flexShrink: 0
        },

        imagemPerfil: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '50%'
        },

        botao: {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '11px 17px',
            border: '1px solid #24516b',
            borderRadius: '9px',
            background: '#10283a',
            color: '#e0f2fe',
            fontWeight: 'bold',
            fontSize: '14px',
            cursor: 'pointer'
        },

        botaoAtualizar: {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '11px 17px',
            border: 'none',
            borderRadius: '9px',
            background: '#0ea5e9',
            color: '#07121f',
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
            margin: '0',
            color: '#94a3b8',
            lineHeight: 1.7
        },

        topoPainel: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '18px',
            marginBottom: '28px'
        },

        resumo: {
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '22px',
            marginBottom: '32px',
            background: '#0d2131',
            border: '1px solid #1e3a50',
            borderRadius: '15px'
        },

        iconeResumo: {
            width: '52px',
            height: '52px',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '13px',
            background: '#123b52',
            color: '#38bdf8',
            fontSize: '29px'
        },

        numeroResumo: {
            margin: 0,
            fontSize: '27px',
            color: '#38bdf8'
        },

        textoResumo: {
            margin: '5px 0 0',
            color: '#94a3b8',
            fontSize: '14px'
        },

        secaoTitulo: {
            margin: 0,
            fontSize: '20px',
            color: '#f1f5f9'
        },

        tabelaContainer: {
            width: '100%',
            overflowX: 'auto',
            border: '1px solid #1e3a50',
            borderRadius: '13px',
            background: '#0d2131'
        },

        tabela: {
            width: '100%',
            minWidth: '650px',
            borderCollapse: 'collapse'
        },

        cabecalhoTabela: {
            background: '#10283a',
            color: '#bae6fd',
            textAlign: 'left'
        },

        celulaCabecalho: {
            padding: '16px',
            fontSize: '12px',
            fontWeight: 'bold',
            whiteSpace: 'nowrap',
            borderBottom: '1px solid #24516b'
        },

        celula: {
            padding: '15px 16px',
            fontSize: '13px',
            color: '#cbd5e1',
            borderBottom: '1px solid #1e3a50',
            whiteSpace: 'nowrap'
        },

        badgeTemperatura: {
            display: 'inline-block',
            padding: '6px 10px',
            borderRadius: '7px',
            background: '#123b52',
            color: '#7dd3fc',
            fontWeight: 'bold'
        },

        estado: {
            padding: '35px 20px',
            textAlign: 'center',
            border: '1px dashed #24516b',
            borderRadius: '14px',
            background: '#0d2131',
            color: '#94a3b8',
            lineHeight: 1.7
        },

        erro: {
            padding: '14px 16px',
            marginBottom: '20px',
            borderRadius: '10px',
            background: '#351c25',
            color: '#fecaca',
            border: '1px solid #7f3434',
            lineHeight: 1.5
        },

        rodape: {
            marginTop: '35px',
            paddingTop: '20px',
            borderTop: '1px solid #1e3a50',
            textAlign: 'center',
            fontSize: '12px',
            color: '#64748b'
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

                <div style={estilos.acoesCabecalho}>
                    <input
                        ref={fotoInputRef}
                        type="file"
                        accept="image/*"
                        onChange={alterarFotoPerfil}
                        style={{ display: 'none' }}
                    />

                    <button
                        type="button"
                        style={estilos.botaoFoto}
                        onClick={() => fotoInputRef.current?.click()}
                        title="Alterar foto de perfil"
                        aria-label="Alterar foto de perfil"
                    >
                        {fotoPerfil ? (
                            <img
                                src={fotoPerfil}
                                alt="Foto de perfil"
                                style={estilos.imagemPerfil}
                            />
                        ) : (
                            'U'
                        )}
                    </button>

                    <button
                        type="button"
                        style={estilos.botao}
                        onClick={() => navigate('/Principal')}
                    >
                        <MdArrowBack size={19} />
                        Voltar ao painel
                    </button>
                </div>
            </header>

            <main style={estilos.conteudo}>
                <div style={estilos.topoPainel}>
                    <div>
                        <span style={estilos.etiqueta}>
                            Registros do sistema
                        </span>

                        <h2 style={estilos.titulo}>
                            Histórico de leituras
                        </h2>

                        <p style={estilos.descricao}>
                            Consulte as temperaturas e a umidade
                            registradas pelo sistema.
                        </p>
                    </div>

                    <button
                        type="button"
                        style={{
                            ...estilos.botaoAtualizar,
                            opacity: carregando ? 0.7 : 1
                        }}
                        onClick={buscarLeituras}
                        disabled={carregando}
                    >
                        <MdRefresh size={19} />
                        {carregando ? 'Carregando...' : 'Atualizar'}
                    </button>
                </div>

                <div style={estilos.resumo}>
                    <div style={estilos.iconeResumo}>
                        <MdHistory />
                    </div>

                    <div>
                        <h3 style={estilos.numeroResumo}>
                            {carregando ? '...' : leituras.length}
                        </h3>

                        <p style={estilos.textoResumo}>
                            {leituras.length === 1
                                ? 'Leitura registrada'
                                : 'Leituras registradas'}
                        </p>
                    </div>
                </div>

                <section>
                    <h3
                        style={{
                            ...estilos.secaoTitulo,
                            marginBottom: '18px'
                        }}
                    >
                        Todos os registros
                    </h3>

                    {mensagem && (
                        <div style={estilos.erro}>
                            {mensagem}
                        </div>
                    )}

                    {carregando ? (
                        <div style={estilos.estado}>
                            Carregando histórico...
                        </div>
                    ) : leituras.length === 0 ? (
                        <div style={estilos.estado}>
                            <MdHistory
                                size={40}
                                style={{ marginBottom: '8px' }}
                            />

                            <p style={{ margin: 0 }}>
                                Nenhuma leitura encontrada.
                            </p>
                        </div>
                    ) : (
                        <div style={estilos.tabelaContainer}>
                            <table style={estilos.tabela}>
                                <thead style={estilos.cabecalhoTabela}>
                                    <tr>
                                        <th style={estilos.celulaCabecalho}>
                                            ID
                                        </th>

                                        <th style={estilos.celulaCabecalho}>
                                            Ambiente
                                        </th>

                                        <th style={estilos.celulaCabecalho}>
                                            Temperatura
                                        </th>

                                        <th style={estilos.celulaCabecalho}>
                                            Umidade
                                        </th>

                                        <th style={estilos.celulaCabecalho}>
                                            Data e hora
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {leituras.map((leitura, index) => (
                                        <tr
                                            key={
                                                leitura.id_leitura ?? index
                                            }
                                        >
                                            <td style={estilos.celula}>
                                                {leitura.id_leitura ?? '-'}
                                            </td>

                                            <td style={estilos.celula}>
                                                {leitura.id_ambiente ?? '-'}
                                            </td>

                                            <td style={estilos.celula}>
                                                <span
                                                    style={{
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '7px'
                                                    }}
                                                >
                                                    <MdThermostat
                                                        color="#38bdf8"
                                                        size={19}
                                                    />

                                                    <span
                                                        style={estilos.badgeTemperatura}
                                                    >
                                                        {leitura.temperatura ?? '--'} °C
                                                    </span>
                                                </span>
                                            </td>

                                            <td style={estilos.celula}>
                                                <span
                                                    style={{
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '7px'
                                                    }}
                                                >
                                                    <MdWaterDrop
                                                        color="#38bdf8"
                                                        size={18}
                                                    />

                                                    {leitura.umidade ?? '--'} %
                                                </span>
                                            </td>

                                            <td style={estilos.celula}>
                                                <span
                                                    style={{
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '7px'
                                                    }}
                                                >
                                                    <MdCalendarMonth
                                                        color="#94a3b8"
                                                        size={18}
                                                    />

                                                    {formatarData(leitura.data_hora)}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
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
