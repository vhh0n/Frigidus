import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../services/api';
import {
    onMessage,
    onStatus,
    TOPICO_FRIGIDUS_TEMPERATURA,
    TOPICO_FRIGIDUS_UMIDADE,
    TOPICO_ESTADO_LED
} from '../mqtt';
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
export default function Monitoramento() {
    const navigate = useNavigate();
    const [ambientes, setAmbientes] = useState([]);
    const [leituras, setLeituras] = useState([]);
    const [mensagem, setMensagem] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [fotoPerfil, setFotoPerfil] = useState(null);
    const [dadosAoVivo, setDadosAoVivo] = useState({ temperatura: null, umidade: null, estadoLED: null, data_hora: null });
    const [statusMQTT, setStatusMQTT] = useState('conectando');
    const fotoInputRef = useRef(null);
    useEffect(() => {
        const cancelarTemperatura = onMessage(TOPICO_FRIGIDUS_TEMPERATURA, (valor) => {
            setDadosAoVivo((atual) => ({ ...atual, temperatura: valor, data_hora: new Date().toISOString() }));
        });
        const cancelarUmidade = onMessage(TOPICO_FRIGIDUS_UMIDADE, (valor) => {
            setDadosAoVivo((atual) => ({ ...atual, umidade: valor, data_hora: new Date().toISOString() }));
        });
        const cancelarLED = onMessage(TOPICO_ESTADO_LED, (valor) => {
            setDadosAoVivo((atual) => ({ ...atual, estadoLED: valor }));
        });
        const cancelarStatus = onStatus(setStatusMQTT);
        return () => {
            cancelarTemperatura();
            cancelarUmidade();
            cancelarLED();
            cancelarStatus();
        };
    }, []);
    useEffect(() => {
        const usuarioSalvo = localStorage.getItem('UsuarioLogado');
        if (!usuarioSalvo) {
            navigate('/');
            return;
        }
        try {
            const usuario = JSON.parse(usuarioSalvo);
            // Busca a foto usando a mesma chave do Principal.
            const chaveFoto = obterChaveFoto(usuario);
            const fotoSalva = localStorage.getItem(chaveFoto);
            setFotoPerfil(fotoSalva);
            buscarDados();
        } catch (erro) {
            console.error(erro);
            localStorage.removeItem('UsuarioLogado');
            navigate('/');
        }
    }, [navigate]);
    async function buscarDados() {
        try {
            setCarregando(true);
            setMensagem('');
            const [dadosAmbientes, dadosLeituras] = await Promise.all([
                apiRequest('/ambientes'),
                apiRequest('/leituras')
            ]);
            setAmbientes(
                Array.isArray(dadosAmbientes)
                    ? dadosAmbientes
                    : dadosAmbientes?.ambientes || []
            );
            setLeituras(
                Array.isArray(dadosLeituras)
                    ? dadosLeituras
                    : dadosLeituras?.leituras || []
            );
        } catch (erro) {
            console.error(erro);
            setMensagem(
                erro.message || 'Erro ao conectar com a API.'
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
    function encontrarLeitura(ambiente) {
        const leiturasAmbiente = leituras.filter(
            (leitura) =>
                Number(leitura.id_ambiente) ===
                Number(ambiente.id_ambiente)
        );
        let leituraAtual = null;
        if (leiturasAmbiente.length > 0) {
            const leiturasOrdenadas = [...leiturasAmbiente];
            if (leiturasOrdenadas.some((leitura) => leitura.data_hora)) {
                leiturasOrdenadas.sort((a, b) => {
                    return new Date(b.data_hora || 0) -
                        new Date(a.data_hora || 0);
                });
            }
            leituraAtual = leiturasOrdenadas[0];
        }
        if (ambientes.length > 0 && Number(ambiente.id_ambiente) === Number(ambientes[0].id_ambiente)) {
            return {
                ...(leituraAtual || {}),
                temperatura: dadosAoVivo.temperatura ?? leituraAtual?.temperatura ?? null,
                umidade: dadosAoVivo.umidade ?? leituraAtual?.umidade ?? null,
                data_hora: dadosAoVivo.data_hora ?? leituraAtual?.data_hora ?? null
            };
        }
        return leituraAtual;
    }
    function obterStatus(ambiente, leitura) {
        if (leitura?.temperatura == null) {
            return {
                texto: 'Sem leitura',
                cor: '#94a3b8',
                fundo: '#1e293b'
            };
        }
        const temperatura = Number(leitura.temperatura);
        const minima = Number(ambiente.temperatura_min);
        const maxima = Number(ambiente.temperatura_max);
        if (
            ambiente.temperatura_min != null &&
            temperatura < minima
        ) {
            return {
                texto: 'Abaixo do limite',
                cor: '#7dd3fc',
                fundo: '#0c354a'
            };
        }
        if (
            ambiente.temperatura_max != null &&
            temperatura > maxima
        ) {
            return {
                texto: 'Acima do limite',
                cor: '#fca5a5',
                fundo: '#451f2a'
            };
        }
        return {
            texto: 'Dentro dos limites',
            cor: '#86efac',
            fundo: '#14372e'
        };
    }
    const estilos = {
        pagina: {
            minHeight: '100vh',
            background: '#07121f',
            color: '#f1f5f9',
            fontFamily: 'Arial, sans-serif'
        },
        cabecalho: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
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
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #0ea5e9, #38bdf8)',
            color: '#07121f',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '26px',
            fontWeight: 'bold'
        },
        tituloMarca: {
            margin: 0,
            fontSize: '21px',
            letterSpacing: '1px'
        },
        subtitulo: {
            margin: '5px 0 0',
            color: '#94a3b8',
            fontSize: '11px',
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
            fontWeight: 'bold'
        },
        imagemPerfil: {
            width: '100%',
            height: '100%',
            objectFit: 'cover'
        },
        botaoVoltar: {
            padding: '10px 18px',
            border: '1px solid #24516b',
            borderRadius: '9px',
            background: '#10283a',
            color: '#e0f2fe',
            cursor: 'pointer',
            fontSize: '14px'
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
            margin: '0 0 28px',
            color: '#94a3b8',
            lineHeight: 1.7
        },
        acoes: {
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '24px'
        },
        botaoAtualizar: {
            padding: '11px 17px',
            border: 'none',
            borderRadius: '9px',
            background: '#0ea5e9',
            color: '#07121f',
            fontWeight: 'bold',
            cursor: 'pointer'
        },
        contador: {
            color: '#94a3b8',
            fontSize: '13px'
        },
        cards: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))',
            gap: '18px'
        },
        card: {
            padding: '23px',
            borderRadius: '15px',
            border: '1px solid #1e3a50',
            background: '#0d2131',
            minWidth: 0
        },
        nomeAmbiente: {
            margin: '0 0 18px',
            fontSize: '19px',
            overflowWrap: 'anywhere'
        },
        rotulo: {
            color: '#94a3b8',
            fontSize: '13px',
            margin: '0 0 7px'
        },
        temperatura: {
            color: '#38bdf8',
            fontSize: '36px',
            fontWeight: 'bold',
            margin: '0 0 16px'
        },
        unidade: {
            fontSize: '19px',
            fontWeight: 'normal'
        },
        status: {
            display: 'inline-block',
            padding: '7px 10px',
            borderRadius: '7px',
            fontSize: '12px',
            fontWeight: 'bold',
            marginBottom: '20px'
        },
        divisoria: {
            border: 0,
            borderTop: '1px solid #1e3a50',
            margin: '0 0 16px'
        },
        detalhe: {
            display: 'flex',
            justifyContent: 'space-between',
            gap: '12px',
            margin: '12px 0',
            fontSize: '13px'
        },
        valorDetalhe: {
            color: '#e2e8f0',
            fontWeight: 'bold',
            textAlign: 'right'
        },
        aviso: {
            padding: '15px',
            borderRadius: '9px',
            border: '1px solid #7f3434',
            background: '#351c25',
            color: '#fecaca',
            marginBottom: '22px'
        },
        vazio: {
            padding: '28px',
            border: '1px solid #1e3a50',
            borderRadius: '12px',
            background: '#0d2131',
            color: '#94a3b8',
            textAlign: 'center'
        },
        rodape: {
            marginTop: '42px',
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
                        <h1 style={estilos.tituloMarca}>FRIGIDUS</h1>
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
                        style={estilos.botaoVoltar}
                        onClick={() => navigate('/Principal')}
                    >
                        ← Voltar ao painel
                    </button>
                </div>
            </header>
            <main style={estilos.conteudo}>
                <span style={estilos.etiqueta}>
                    Acompanhamento térmico
                </span>
                <h2 style={estilos.titulo}>
                    Monitoramento
                </h2>
                <p style={estilos.descricao}>
                    Consulte as temperaturas, a umidade e os limites
                    configurados para cada ambiente.
                </p>
                <div style={estilos.acoes}>
                    <button
                        style={{
                            ...estilos.botaoAtualizar,
                            opacity: carregando ? 0.7 : 1
                        }}
                        onClick={buscarDados}
                        disabled={carregando}
                    >
                        ↻ {carregando ? 'Atualizando...' : 'Atualizar dados'}
                    </button>
                    <span style={estilos.contador}>
                        {ambientes.length}{' '}
                        {ambientes.length === 1
                            ? 'ambiente'
                            : 'ambientes'} cadastrados
                    </span>
                    <span style={{ ...estilos.contador, color: statusMQTT === 'conectado' ? '#86efac' : '#fbbf24' }}>
                        MQTT: {statusMQTT}
                    </span>
                </div>
                {mensagem && (
                    <div style={estilos.aviso}>
                        {mensagem}
                    </div>
                )}
                {carregando ? (
                    <div style={estilos.vazio}>
                        Carregando informações dos ambientes...
                    </div>
                ) : ambientes.length === 0 ? (
                    <div style={estilos.vazio}>
                        <p style={{ fontSize: '18px', color: '#e2e8f0' }}>
                            Nenhum ambiente cadastrado
                        </p>
                        <p>
                            Quando houver ambientes cadastrados, eles
                            aparecerão nesta tela.
                        </p>
                    </div>
                ) : (
                    <div style={estilos.cards}>
                        {ambientes.map((ambiente) => {
                            const leitura = encontrarLeitura(ambiente);
                            const status = obterStatus(ambiente, leitura);
                            return (
                                <article
                                    key={ambiente.id_ambiente}
                                    style={estilos.card}
                                >
                                    <h3 style={estilos.nomeAmbiente}>
                                        {ambiente.sala || `Ambiente ${ambiente.id_ambiente}`}
                                    </h3>
                                    <p style={estilos.rotulo}>
                                        Temperatura atual
                                    </p>
                                    <p style={estilos.temperatura}>
                                        {leitura?.temperatura ?? '--'}
                                        <span style={estilos.unidade}> °C</span>
                                    </p>
                                    <span
                                        style={{
                                            ...estilos.status,
                                            color: status.cor,
                                            background: status.fundo
                                        }}
                                    >
                                        {status.texto}
                                    </span>
                                    <hr style={estilos.divisoria} />
                                    <div style={estilos.detalhe}>
                                        <span style={estilos.rotulo}>
                                            Umidade
                                        </span>
                                        <span style={estilos.valorDetalhe}>
                                            {leitura?.umidade ?? '--'}%
                                        </span>
                                    </div>
                                    <div style={estilos.detalhe}>
                                        <span style={estilos.rotulo}>
                                            Temperatura mínima
                                        </span>
                                        <span style={estilos.valorDetalhe}>
                                            {ambiente.temperatura_min ?? '--'} °C
                                        </span>
                                    </div>
                                    <div style={estilos.detalhe}>
                                        <span style={estilos.rotulo}>
                                            Temperatura máxima
                                        </span>
                                        <span style={estilos.valorDetalhe}>
                                            {ambiente.temperatura_max ?? '--'} °C
                                        </span>
                                    </div>
                                    {leitura?.data_hora && (
                                        <p
                                            style={{
                                                color: '#64748b',
                                                fontSize: '11px',
                                                marginTop: '18px',
                                                marginBottom: 0
                                            }}
                                        >
                                            Leitura: {new Date(
                                                leitura.data_hora
                                            ).toLocaleString('pt-BR')}
                                        </p>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                )}
                <footer style={estilos.rodape}>
                    © 2026 Frigidus — Monitoramento inteligente de temperatura
                </footer>
            </main>
        </div>
    );
}
