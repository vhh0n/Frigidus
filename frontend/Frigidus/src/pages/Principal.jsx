import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    MdThermostat,
    MdSensors,
    MdHistory,
    MdTune,
    MdAdminPanelSettings,
    MdLogout,
    MdRefresh,
    MdArrowForward,
    MdWaves,
    MdErrorOutline,
    MdCheckCircle,
    MdWifi,
    MdWifiOff,
    MdLightbulb
} from 'react-icons/md';

import { apiRequest } from '../services/api';
import { ehAdmin } from '../services/auth';

// MQTT (ajuste o caminho se o Principal não estiver em src/pages)
import {
    onMessage,
    onStatus,
    estaConectado,
    TOPICO_FRIGIDUS_TEMPERATURA,
    TOPICO_FRIGIDUS_UMIDADE,
    TOPICO_ESTADO_LED
} from '../mqtt';

import GraficoTemperatura from '../components/graficos/graficoTemperatura';
import GraficoUmidade from '../components/graficos/graficoUmidade';
import GraficoAmbientes from '../components/graficos/graficoAmbiente';
import MedidorTemperatura from '../components/graficos/medidorTemperatura';
import AlertasLimite from '../components/graficos/alertasLimite';
import SeletorAtualizacao, { useAtualizacaoAutomatica } from '../components/graficos/atualizacaoAutomatica';
import { prepararGraficos } from '../components/graficos/dadosgraficos';
import '../components/graficos/graficos.css';

export default function Principal() {
    const navigate = useNavigate();

    const [dadosLogin, setDadosLogin] = useState(null);
    const [ambientes, setAmbientes] = useState([]);
    const [leituras, setLeituras] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [mensagem, setMensagem] = useState('');
    const [ambienteFiltro, setAmbienteFiltro] = useState('todos');
    const [ultimaAtualizacao, setUltimaAtualizacao] = useState(null);
    const [fotoPerfil, setFotoPerfil] = useState(null);

    // Estados do MQTT
    const [mqttStatus, setMqttStatus] = useState(
        estaConectado() ? 'conectado' : 'desconectado'
    );
    const [tempAoVivo, setTempAoVivo] = useState(null);
    const [umidAoVivo, setUmidAoVivo] = useState(null);
    const [estadoLedAoVivo, setEstadoLedAoVivo] = useState(null);
    const [leiturasAoVivo, setLeiturasAoVivo] = useState([]);
    const valoresMqttRef = useRef({ temperatura: null, umidade: null });

    const fotoInputRef = useRef(null);

    const graficos = useMemo(
        () => prepararGraficos(ambientes, leituras, ambienteFiltro, leiturasAoVivo),
        [ambientes, leituras, ambienteFiltro, leiturasAoVivo]
    );

    // Assina os tópicos MQTT e cancela ao sair da tela
    useEffect(() => {
        const converter = (valor) => {
            if (String(valor).trim() === '') return null;
            const numero = Number(valor);
            return Number.isFinite(numero) ? numero : null;
        };
        const atualizarSensor = (campo, valor) => {
            const numero = converter(valor);
            valoresMqttRef.current = {
                ...valoresMqttRef.current,
                [campo]: numero
            };
            const data = new Date();

            if (campo === 'temperatura') setTempAoVivo(numero);
            if (campo === 'umidade') setUmidAoVivo(numero);
            setLeiturasAoVivo((atuais) => [
                ...atuais,
                { ...valoresMqttRef.current, data }
            ].slice(-20));
        };

        const cancelar = [
            onStatus(setMqttStatus),
            onMessage(TOPICO_FRIGIDUS_TEMPERATURA, (v) => atualizarSensor('temperatura', v)),
            onMessage(TOPICO_FRIGIDUS_UMIDADE, (v) => atualizarSensor('umidade', v)),
            onMessage(TOPICO_ESTADO_LED, setEstadoLedAoVivo)
        ];

        return () => cancelar.forEach((fn) => fn());
    }, []);

    const identificadorUsuario = (usuario) =>
        String(
            usuario?.usuario?.id ||
            usuario?.id ||
            usuario?.usuario?.email ||
            usuario?.email ||
            usuario?.usuario?.nome ||
            usuario?.nome ||
            'usuario'
        ).toLowerCase();

    useEffect(() => {
        const usuarioLogado = localStorage.getItem('UsuarioLogado');

        if (!usuarioLogado) {
            navigate('/');
            return;
        }

        try {
            const usuario = JSON.parse(usuarioLogado);

            setDadosLogin(usuario);

            const chaveFoto = `FrigidusFotoPerfil_${identificadorUsuario(usuario)}`;

            const fotoSalva = localStorage.getItem(chaveFoto);

            setFotoPerfil(fotoSalva);

            buscarDados();
        } catch (erro) {
            console.error(erro);
            localStorage.removeItem('UsuarioLogado');
            navigate('/');
        }
    }, [navigate]);

    async function buscarDados(silencioso = false) {
        try {
            if (!silencioso) setCarregando(true);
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

            setUltimaAtualizacao(new Date());
        } catch (erro) {
            console.error(erro);
            setMensagem(
                erro.message ||
                'Não foi possível carregar os dados da API.'
            );
        } finally {
            setCarregando(false);
        }
    }

    const [intervalo, setIntervalo] = useAtualizacaoAutomatica(buscarDados, 30);

    function botaoLogout() {
        localStorage.removeItem('UsuarioLogado');
        navigate('/');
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

        leitor.onload = () => {
            const imagem = new Image();

            imagem.onload = () => {
                const canvas = document.createElement('canvas');
                const tamanho = 256;

                canvas.width = tamanho;
                canvas.height = tamanho;

                const contexto = canvas.getContext('2d');

                const escala = Math.max(
                    tamanho / imagem.width,
                    tamanho / imagem.height
                );

                const largura = imagem.width * escala;
                const altura = imagem.height * escala;

                contexto.drawImage(
                    imagem,
                    (tamanho - largura) / 2,
                    (tamanho - altura) / 2,
                    largura,
                    altura
                );

                const foto = canvas.toDataURL('image/jpeg', 0.80);

                const chaveFoto =
                    `FrigidusFotoPerfil_${identificadorUsuario(dadosLogin)}`;

                try {
                    localStorage.setItem(chaveFoto, foto);
                    setFotoPerfil(foto);
                } catch (erro) {
                    console.error(erro);
                    alert('Não foi possível salvar a foto. Tente uma imagem menor.');
                }
            };

            imagem.onerror = () => {
                alert('Não foi possível carregar essa imagem.');
            };

            imagem.src = leitor.result;
        };

        leitor.readAsDataURL(arquivo);
        event.target.value = '';
    }

    const ultimaLeitura =
        leituras.length > 0
            ? leituras[leituras.length - 1]
            : null;

    // O sensor MQTT é global e não informa o id do ambiente.
    const temperaturaExibida =
        tempAoVivo ?? ultimaLeitura?.temperatura ?? null;

    const nomeUsuario =
        dadosLogin?.usuario?.nome ||
        dadosLogin?.nome ||
        'Usuário';

    const mqttConectado = mqttStatus === 'conectado';

    const navegacao = [
        {
            titulo: 'Monitoramento',
            descricao: 'Acompanhe as condições dos ambientes em tempo real.',
            icone: MdThermostat,
            destino: '/Monitoramento',
            cor: '#38bdf8'
        },
        {
            titulo: 'Histórico',
            descricao: 'Consulte as leituras registradas pelo sistema.',
            icone: MdHistory,
            destino: '/Historico',
            cor: '#818cf8'
        },
        {
            titulo: 'Controle',
            descricao: 'Consulte os limites de temperatura dos ambientes.',
            icone: MdTune,
            destino: '/Controle',
            cor: '#2dd4bf'
        }
    ];

    const estilos = {
        pagina: {
            minHeight: '100vh',
            boxSizing: 'border-box',
            background: 'radial-gradient(circle at 50% 0%, rgba(14,165,233,0.10), transparent 35%), #07121f',
            color: '#f1f5f9',
            fontFamily: 'Arial, Helvetica, sans-serif'
        },
        cabecalho: {
            padding: '20px 5%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            flexWrap: 'wrap',
            background: 'rgba(9,23,37,0.95)',
            borderBottom: '1px solid #1e3a50'
        },
        marca: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
        },
        logo: {
            width: '46px',
            height: '46px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
            color: '#03111d',
            fontSize: '27px',
            fontWeight: 'bold',
            boxShadow: '0 0 22px rgba(56,189,248,0.18)'
        },
        tituloMarca: {
            margin: 0,
            fontSize: '23px',
            letterSpacing: '1px'
        },
        subtituloMarca: {
            margin: '4px 0 0',
            fontSize: '10px',
            letterSpacing: '2px',
            color: '#8faabd'
        },
        acoesCabecalho: {
            display: 'flex',
            alignItems: 'center',
            gap: '14px'
        },
        botaoFoto: {
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            border: '2px solid #38bdf8',
            background: '#12344a',
            color: '#7dd3fc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            cursor: 'pointer',
            padding: 0,
            fontSize: '20px',
            fontWeight: 'bold',
            flexShrink: 0
        },
        imagemPerfil: {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '50%'
        },
        botaoSair: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '10px 16px',
            border: '1px solid #334b5e',
            borderRadius: '9px',
            background: '#102435',
            color: '#cbd5e1',
            fontSize: '13px',
            fontWeight: 'bold',
            cursor: 'pointer'
        },
        conteudo: {
            width: '90%',
            maxWidth: '1180px',
            margin: '0 auto',
            padding: '38px 0 28px'
        },
        saudacao: {
            marginBottom: '30px',
            padding: '30px',
            border: '1px solid #1e4056',
            borderRadius: '18px',
            background: 'linear-gradient(120deg, #0d2639, #0a1b2a)',
            position: 'relative',
            overflow: 'hidden'
        },
        etiqueta: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            marginBottom: '15px',
            color: '#38bdf8',
            fontSize: '11px',
            fontWeight: 'bold',
            letterSpacing: '1.5px',
            textTransform: 'uppercase'
        },
        tituloSaudacao: {
            margin: '0 0 10px',
            fontSize: 'clamp(25px, 4vw, 35px)',
            lineHeight: 1.2
        },
        textoSuave: {
            margin: 0,
            color: '#94a3b8',
            fontSize: '14px',
            lineHeight: 1.7
        },
        acoesSaudacao: {
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            marginTop: '20px'
        },
        botaoAtualizar: {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '10px 15px',
            border: '1px solid #28516b',
            borderRadius: '8px',
            background: '#102b3e',
            color: '#7dd3fc',
            fontWeight: 'bold',
            cursor: 'pointer'
        },
        statusMqtt: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '12px',
            fontWeight: 'bold',
            color: mqttConectado ? '#4ade80' : '#fda4af'
        },
        tituloSecao: {
            margin: '0 0 17px',
            fontSize: '18px',
            fontWeight: 'bold'
        },
        gradeResumo: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '17px',
            marginBottom: '35px'
        },
        cardResumo: {
            padding: '23px',
            border: '1px solid #1e3a50',
            borderRadius: '14px',
            background: 'linear-gradient(145deg, #0d2131, #091a28)',
            minWidth: 0
        },
        iconeResumo: {
            width: '43px',
            height: '43px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '17px',
            borderRadius: '11px',
            background: 'rgba(56,189,248,0.10)',
            color: '#38bdf8',
            fontSize: '23px'
        },
        rotuloResumo: {
            margin: '0 0 8px',
            color: '#94a3b8',
            fontSize: '13px'
        },
        aoVivo: {
            marginLeft: '8px',
            color: '#4ade80',
            fontSize: '11px',
            fontWeight: 'bold'
        },
        valorResumo: {
            margin: 0,
            color: '#f1f5f9',
            fontSize: '30px',
            fontWeight: 'bold',
            overflowWrap: 'anywhere'
        },
        unidade: {
            color: '#7dd3fc',
            fontSize: '15px',
            fontWeight: 'normal'
        },
        cabecalhoGraficos: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '17px'
        },
        seletorAmbiente: {
            padding: '9px 12px',
            borderRadius: '8px',
            fontSize: '13px',
            border: '1px solid #28516b',
            background: '#102b3e',
            color: '#7dd3fc',
            cursor: 'pointer'
        },
        gradeNavegacao: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '17px'
        },
        cardNavegacao: {
            padding: '23px',
            border: '1px solid #1e3a50',
            borderRadius: '14px',
            background: '#0b1d2b',
            transition: 'border-color 0.2s'
        },
        iconeNavegacao: {
            width: '46px',
            height: '46px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '18px',
            borderRadius: '12px',
            background: 'rgba(56,189,248,0.10)',
            fontSize: '25px'
        },
        tituloCard: {
            margin: '0 0 9px',
            fontSize: '17px'
        },
        descricaoCard: {
            minHeight: '43px',
            margin: '0 0 20px',
            color: '#94a3b8',
            fontSize: '13px',
            lineHeight: 1.65
        },
        botaoAcessar: {
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            padding: '11px 13px',
            border: '1px solid #24516b',
            borderRadius: '8px',
            background: '#102b3e',
            color: '#7dd3fc',
            fontWeight: 'bold',
            fontSize: '13px',
            cursor: 'pointer'
        },
        aviso: {
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            marginBottom: '24px',
            padding: '14px 16px',
            border: '1px solid #7f1d35',
            borderRadius: '10px',
            background: 'rgba(127,29,53,0.14)',
            color: '#fda4af',
            fontSize: '13px',
            lineHeight: 1.6
        },
        rodape: {
            padding: '20px',
            borderTop: '1px solid #1e3a50',
            color: '#647f92',
            textAlign: 'center',
            fontSize: '12px'
        }
    };

    return (
        <div style={estilos.pagina}>
            <header style={estilos.cabecalho}>
                <div style={estilos.marca}>
                    <div style={estilos.logo}>F</div>
                    <div>
                        <h1 style={estilos.tituloMarca}>FRIGIDUS</h1>
                        <p style={estilos.subtituloMarca}>
                            TECNOLOGIA INTELIGENTE
                        </p>
                    </div>
                </div>

                <div style={estilos.acoesCabecalho}>
                    <input
                        type="file"
                        accept="image/*"
                        ref={fotoInputRef}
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
                            nomeUsuario.charAt(0).toUpperCase()
                        )}
                    </button>

                    <button
                        type="button"
                        style={estilos.botaoSair}
                        onClick={botaoLogout}
                    >
                        <MdLogout size={18} />
                        Sair
                    </button>
                </div>
            </header>

            <main style={estilos.conteudo}>
                <section style={estilos.saudacao}>
                    <div style={estilos.etiqueta}>
                        <MdWaves size={17} />
                        Painel de controle
                    </div>

                    <h2 style={estilos.tituloSaudacao}>
                        Olá, {nomeUsuario}!
                    </h2>

                    <p style={estilos.textoSuave}>
                        Acompanhe as informações do sistema e acesse
                        as ferramentas de monitoramento e controle de temperatura dos seus ambientes.
                    </p>

                    <div style={estilos.acoesSaudacao}>
                        <button
                            type="button"
                            style={estilos.botaoAtualizar}
                            onClick={() => buscarDados()}
                            disabled={carregando}
                        >
                            <MdRefresh size={19} />
                            {carregando ? 'Atualizando...' : 'Atualizar dados'}
                        </button>

                        <SeletorAtualizacao
                            intervalo={intervalo}
                            onChange={setIntervalo}
                            ultimaAtualizacao={ultimaAtualizacao}
                        />

                        <span style={estilos.statusMqtt}>
                            {mqttConectado ? (
                                <MdWifi size={16} />
                            ) : (
                                <MdWifiOff size={16} />
                            )}
                            MQTT: {mqttStatus}
                        </span>
                    </div>
                </section>

                {mensagem && (
                    <div role="alert" style={estilos.aviso}>
                        <MdErrorOutline size={21} />
                        <span>{mensagem}</span>
                    </div>
                )}

                <AlertasLimite
                    alertas={graficos.alertas}
                    temLeituras={graficos.temLeituras}
                />

                <section>
                    <h2 style={estilos.tituloSecao}>
                        Resumo do sistema
                    </h2>

                    <div style={estilos.gradeResumo}>
                        <div style={estilos.cardResumo}>
                            <div style={estilos.iconeResumo}>
                                <MdSensors />
                            </div>
                            <p style={estilos.rotuloResumo}>
                                Ambientes cadastrados
                            </p>
                            <p style={estilos.valorResumo}>
                                {carregando ? '—' : ambientes.length}
                            </p>
                        </div>

                        <div style={estilos.cardResumo}>
                            <div style={estilos.iconeResumo}>
                                <MdHistory />
                            </div>
                            <p style={estilos.rotuloResumo}>
                                Leituras registradas
                            </p>
                            <p style={estilos.valorResumo}>
                                {carregando ? '—' : leituras.length}
                            </p>
                        </div>

                        <div style={estilos.cardResumo}>
                            <div style={estilos.iconeResumo}>
                                <MdThermostat />
                            </div>
                            <p style={estilos.rotuloResumo}>
                                Última temperatura registrada
                                {tempAoVivo != null && (
                                    <span style={estilos.aoVivo}>● ao vivo</span>
                                )}
                            </p>
                            <p style={estilos.valorResumo}>
                                {temperaturaExibida ?? '—'}
                                {temperaturaExibida != null && (
                                    <span style={estilos.unidade}> °C</span>
                                )}
                            </p>
                        </div>

                        {umidAoVivo != null && (
                            <div style={estilos.cardResumo}>
                                <div style={estilos.iconeResumo}>
                                    <MdWaves />
                                </div>
                                <p style={estilos.rotuloResumo}>
                                    Umidade
                                    <span style={estilos.aoVivo}>● ao vivo</span>
                                </p>
                                <p style={estilos.valorResumo}>
                                    {umidAoVivo}
                                    <span style={estilos.unidade}> %</span>
                                </p>
                            </div>
                        )}

                        {estadoLedAoVivo != null && (
                            <div style={estilos.cardResumo}>
                                <div style={estilos.iconeResumo}>
                                    <MdLightbulb />
                                </div>
                                <p style={estilos.rotuloResumo}>
                                    LED do Arduino
                                    <span style={estilos.aoVivo}>● ao vivo</span>
                                </p>
                                <p style={estilos.valorResumo}>
                                    {estadoLedAoVivo}
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                <section style={{ marginBottom: '35px' }}>
                    <div style={estilos.cabecalhoGraficos}>
                        <h2 style={{ ...estilos.tituloSecao, margin: 0 }}>
                            Visão geral
                        </h2>

                        <select
                            value={ambienteFiltro}
                            onChange={(e) => setAmbienteFiltro(e.target.value)}
                            style={estilos.seletorAmbiente}
                            aria-label="Filtrar gráficos por ambiente"
                        >
                            <option value="todos">Todos os ambientes</option>
                            {graficos.ambientes.map((a) => (
                                <option key={a.id} value={a.id}>
                                    {a.nome}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="graficos-grid">
                        <GraficoTemperatura
                            dados={graficos.serie}
                            limiteMin={graficos.limitesSerie.min}
                            limiteMax={graficos.limitesSerie.max}
                        />

                        <MedidorTemperatura
                            valor={tempAoVivo ?? graficos.medidor.valor}
                            limiteMin={tempAoVivo == null ? graficos.medidor.min : null}
                            limiteMax={tempAoVivo == null ? graficos.medidor.max : null}
                            escalaMin={tempAoVivo == null
                                ? graficos.medidor.escala.min
                                : Math.min(graficos.medidor.escala.min, Math.floor(tempAoVivo - 10))}
                            escalaMax={tempAoVivo == null
                                ? graficos.medidor.escala.max
                                : Math.max(graficos.medidor.escala.max, Math.ceil(tempAoVivo + 10))}
                        />

                        <GraficoUmidade dados={graficos.serie} />

                        <GraficoAmbientes dados={graficos.porAmbiente} />
                    </div>
                </section>

                <section>
                    <h2 style={estilos.tituloSecao}>
                        Acesso rápido
                    </h2>

                    <div style={estilos.gradeNavegacao}>
                        {navegacao.map((item) => {
                            const Icone = item.icone;

                            return (
                                <article
                                    key={item.destino}
                                    style={estilos.cardNavegacao}
                                >
                                    <div
                                        style={{
                                            ...estilos.iconeNavegacao,
                                            color: item.cor,
                                            background: `${item.cor}18`
                                        }}
                                    >
                                        <Icone />
                                    </div>

                                    <h3 style={estilos.tituloCard}>
                                        {item.titulo}
                                    </h3>

                                    <p style={estilos.descricaoCard}>
                                        {item.descricao}
                                    </p>

                                    <button
                                        type="button"
                                        style={estilos.botaoAcessar}
                                        onClick={() => navigate(item.destino)}
                                    >
                                        Acessar seção
                                        <MdArrowForward size={19} />
                                    </button>
                                </article>
                            );
                        })}

                        {ehAdmin() && (
                            <article style={estilos.cardNavegacao}>
                                <div
                                    style={{
                                        ...estilos.iconeNavegacao,
                                        color: '#fbbf24',
                                        background: 'rgba(251,191,36,0.10)'
                                    }}
                                >
                                    <MdAdminPanelSettings />
                                </div>

                                <h3 style={estilos.tituloCard}>
                                    Administração
                                </h3>

                                <p style={estilos.descricaoCard}>
                                    Acesse as ferramentas administrativas
                                    do sistema.
                                </p>

                                <button
                                    type="button"
                                    style={estilos.botaoAcessar}
                                    onClick={() => navigate('/Admin')}
                                >
                                    Acessar seção
                                    <MdArrowForward size={19} />
                                </button>
                            </article>
                        )}
                    </div>
                </section>
            </main>

            <footer style={estilos.rodape}>
                <MdCheckCircle
                    size={14}
                    style={{ verticalAlign: 'middle', marginRight: '5px' }}
                />
                FRIGIDUS · Tecnologia inteligente · © 2026
            </footer>
        </div>
    );
}
