// ==========================================
// ESTILOS DA TELA DE LOGIN - FRIGIDUS
// ==========================================

const AZUL_GELO = '#2fb4f5';
const AZUL_PROFUNDO = '#0c2237';
const AZUL_MEDIO = '#1b8fd0';
const TEXTO = '#16293a';
const TEXTO_SUAVE = '#64798a';
const BORDA = '#dde6ed';

const FONTE =
    "'Inter', 'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif";


export const EstilosLogin = {

    // ---------- PÁGINA ----------

    container: {
        minHeight: '100vh',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        padding: '32px 16px',
        fontFamily: FONTE,
        background: `
            radial-gradient(
                ellipse at 50% 0%,
                rgba(47, 180, 245, 0.28) 0%,
                transparent 60%
            ),
            linear-gradient(
                180deg,
                ${AZUL_PROFUNDO} 0%,
                #14507a 50%,
                #2a9fd6 100%
            )
        `
    },


    // ---------- CABEÇALHO ----------

    cabecalho: {
        display: 'flex',
        alignItems: 'center',
        gap: 16
    },

    // quadrado "vidro fosco" atrás do logo
    selosLogo: {
        width: 64,
        height: 64,
        borderRadius: 18,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(255, 255, 255, 0.12)',
        border: '1px solid rgba(255, 255, 255, 0.25)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.18)'
    },

    // o PNG original é preto: o filtro deixa ele branco
    iconeLogo: {
        width: 38,
        height: 38,
        objectFit: 'contain',
        filter: 'brightness(0) invert(1)'
    },

    nomeApp: {
        margin: 0,
        fontSize: 34,
        fontWeight: 800,
        letterSpacing: '-0.5px',
        lineHeight: 1.1,
        color: '#ffffff'
    },

    subtituloApp: {
        margin: '4px 0 0',
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.78)'
    },


    // ---------- CARTÃO ----------

    conteudoPrincipal: {
        width: '100%',
        maxWidth: 440,
        display: 'flex',
        justifyContent: 'center'
    },

    formularioLogin: {
        width: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        padding: '36px 32px 28px',
        background: '#ffffff',
        borderRadius: 24,
        boxShadow: `
            0 30px 60px -12px rgba(4, 18, 36, 0.45),
            0 0 0 1px rgba(255, 255, 255, 0.4)
        `
    },

    titulo: {
        margin: '0 0 6px',
        textAlign: 'center',
        fontSize: 26,
        fontWeight: 700,
        letterSpacing: '-0.3px',
        color: TEXTO
    },


    // ---------- CAMPOS ----------

    grupoInput: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        height: 54,
        padding: '0 14px',
        boxSizing: 'border-box',
        background: '#f3f7fa',
        border: `1.5px solid ${BORDA}`,
        borderRadius: 14,
        transition:
            'border-color .15s, box-shadow .15s, background .15s'
    },

    // aplicado por cima do grupoInput quando o campo está focado
    grupoInputFocado: {
        background: '#ffffff',
        borderColor: AZUL_MEDIO,
        boxShadow: '0 0 0 4px rgba(27, 143, 208, 0.18)'
    },

    iconeInput: {
        flexShrink: 0,
        fontSize: 22,
        color: '#8aa0b0',
        marginRight: 12
    },

    iconeInputFocado: {
        color: AZUL_MEDIO
    },

    input: {
        flex: 1,
        minWidth: 0,
        height: '100%',
        border: 'none',
        outline: 'none',
        background: 'transparent',
        fontSize: 16,
        fontFamily: FONTE,
        color: TEXTO
    },

    alternarVisibilidade: {
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 34,
        height: 34,
        marginRight: -6,
        padding: 0,
        border: 'none',
        borderRadius: 10,
        background: 'transparent',
        color: '#8aa0b0',
        fontSize: 22,
        cursor: 'pointer'
    },


    // ---------- OPÇÕES ----------

    entreOpcoes: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        fontSize: 14
    },

    containerCheckbox: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        color: TEXTO_SUAVE,
        cursor: 'pointer'
    },

    checkbox: {
        width: 17,
        height: 17,
        margin: 0,
        accentColor: AZUL_MEDIO,
        cursor: 'pointer'
    },

    labelCheckbox: {
        cursor: 'pointer',
        userSelect: 'none'
    },

    esqueceuSenha: {
        color: AZUL_MEDIO,
        fontWeight: 600,
        textDecoration: 'none'
    },


    // ---------- BOTÃO ENTRAR ----------

    botaoEntrar: {
        height: 54,
        marginTop: 4,
        border: 'none',
        borderRadius: 14,
        background: `linear-gradient(100deg, ${AZUL_GELO} 0%, ${AZUL_MEDIO} 45%, #0f3a5c 100%)`,
        color: '#ffffff',
        fontSize: 17,
        fontWeight: 700,
        fontFamily: FONTE,
        letterSpacing: '0.2px',
        cursor: 'pointer',
        boxShadow: '0 10px 22px -6px rgba(27, 143, 208, 0.55)',
        transition: 'transform .15s, box-shadow .15s'
    },

    botaoEntrarHover: {
        transform: 'translateY(-2px)',
        boxShadow: '0 14px 28px -6px rgba(27, 143, 208, 0.65)'
    },


    // ---------- CADASTRO ----------

    cadastroContainer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingTop: 6,
        fontSize: 15,
        color: TEXTO_SUAVE
    },

    cadastroLink: {
        padding: 0,
        border: 'none',
        background: 'none',
        color: AZUL_MEDIO,
        fontSize: 15,
        fontWeight: 700,
        fontFamily: FONTE,
        cursor: 'pointer'
    },


    // ---------- MENSAGEM DE ERRO ----------

    mensagemErro: {
        margin: 0,
        padding: '12px 14px',
        textAlign: 'center',
        fontSize: 14,
        fontWeight: 500,
        color: '#b42318',
        background: '#fef3f2',
        border: '1px solid #fecdca',
        borderRadius: 12
    }
};
