export const corPrincipal = '#38bdf8';

export const corSecundaria = '#091725';

export const corTextos = '#f1f5f9';

export const corFundo = '#07121f';

export const corFundo2 = '#07121f';

export const Estilos = {
    conteudo: {
        flex: 1,
        width: '100%',
        backgroundColor: corFundo
    },

    container: {
        width: '100%',
        minHeight: '100vh',
        backgroundColor: corFundo2,
        color: corTextos
    },

    cabecalho: {
        backgroundColor: corSecundaria,
        color: corTextos,
        padding: '15px 25px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #1e3a50'
    },

    titulo: {
        color: corTextos,
        margin: 0
    },

    conteudoPrincipal: {
        padding: '25px',
        color: corTextos
    },

    cards: {
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        marginBottom: '25px'
    },

    card: {
        backgroundColor: '#0d2131',
        padding: '20px',
        borderRadius: '10px',
        border: '1px solid #1e3a50',
        flex: 1,
        minWidth: '200px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
    },

    cardTitulo: {
        color: '#94a3b8',
        margin: '0 0 10px 0'
    },

    cardValor: {
        color: corPrincipal,
        fontSize: '28px',
        fontWeight: 'bold',
        margin: 0
    },

    secao: {
        backgroundColor: '#0d2131',
        padding: '20px',
        borderRadius: '10px',
        border: '1px solid #1e3a50',
        marginBottom: '20px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
        color: corTextos
    },

    botao: {
        backgroundColor: corPrincipal,
        color: '#07121f',
        border: 'none',
        padding: '10px 18px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '15px',
        fontWeight: 'bold'
    },

    botaoSair: {
        backgroundColor: '#ef4444',
        color: '#ffffff',
        border: 'none',
        padding: '8px 15px',
        borderRadius: '6px',
        cursor: 'pointer'
    },

    navegacao: {
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap',
        marginBottom: '25px'
    },

    lista: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
    },

    itemLista: {
        backgroundColor: '#10283b',
        padding: '15px',
        borderRadius: '8px',
        border: '1px solid #1e3a50',
        color: corTextos
    },

    tabela: {
        width: '100%',
        borderCollapse: 'collapse',
        backgroundColor: '#0d2131',
        color: corTextos
    },

    celula: {
        padding: '12px',
        borderBottom: '1px solid #1e3a50',
        textAlign: 'left',
        color: corTextos
    }
};