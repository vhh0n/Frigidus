import { Link } from "react-router-dom";

export default function LandingPage2() {
    return (
        <div style={styles.page}>

            <div style={styles.container}>

                {/* LOGO */}
                <div style={styles.logoArea}>
                    <div style={styles.logoIcon}>F</div>

                    <div>
                        <strong>FRIGIDUS & GLACIES</strong>
                        <span>Monitoramento Inteligente</span>
                    </div>
                </div>


                {/* TÍTULO */}
                <h1 style={styles.title}>
                    FRIGIDUS & GLACIES - Documentação Institucional
                </h1>


                {/* DIREITOS AUTORAIS */}
                <section style={styles.section}>

                    <h2 style={styles.sectionTitle}>
                        Termos de Direitos Autorais
                    </h2>

                    <p style={styles.text}>
                        © 2026 SIMCA - Sistema Inteligente de Monitoramento
                        e Controle Ambiental. Todos os direitos reservados.
                    </p>

                    <p style={styles.text}>
                        Todo o conteúdo presente neste site, incluindo textos,
                        imagens, logotipos, códigos e elementos visuais, é de
                        propriedade do SIMCA ou utilizado sob licença, sendo
                        protegido pelas leis de direitos autorais.
                    </p>

                    <p style={styles.text}>
                        É proibida a reprodução, distribuição ou modificação
                        de qualquer conteúdo sem autorização prévia.
                    </p>

                </section>


                {/* POLÍTICA DE PRIVACIDADE */}
                <section style={styles.section}>

                    <h2 style={styles.sectionTitle}>
                        Política de Privacidade
                    </h2>

                    <p style={styles.text}>
                        A sua privacidade é importante para nós.
                    </p>

                    <p style={styles.text}>
                        O SIMCA coleta apenas as informações necessárias para
                        o funcionamento do sistema, como dados de acesso,
                        informações de uso e o monitoramento de temperatura
                        e status dos dispositivos.
                    </p>

                    <p style={styles.text}>
                        Esses dados são utilizados para:
                    </p>

                    <ul style={styles.list}>
                        <li>Melhorar a experiência do usuário;</li>
                        <li>Garantir o funcionamento correto do sistema;</li>
                        <li>Fornecer monitoramento em tempo real;</li>
                        <li>Não compartilhamos suas informações com terceiros,
                            exceto quando necessário para cumprimento de
                            obrigações legais.</li>
                    </ul>

                    <p style={styles.text}>
                        Adotamos medidas de segurança para proteger seus dados
                        contra acessos não autorizados.
                    </p>

                    <p style={styles.text}>
                        Ao utilizar nosso sistema, você concorda com esta
                        política.
                    </p>

                </section>


                {/* BIOGRAFIA */}
                <section style={styles.section}>

                    <h2 style={styles.sectionTitle}>
                        Biografia Institucional
                    </h2>

                    <p style={styles.text}>
                        O SIMCA (Sistema Inteligente de Monitoramento e
                        Controle Ambiental) é uma solução tecnológica
                        desenvolvida com o objetivo de automatizar o controle
                        térmico em pequenas e médias empresas.
                    </p>

                    <p style={styles.text}>
                        Nosso foco é oferecer uma alternativa acessível,
                        eficiente e fácil de implementar, utilizando sensores,
                        microcontroladores e uma plataforma digital integrada
                        para monitoramento em tempo real.
                    </p>

                    <p style={styles.text}>
                        Acreditamos que a automação é essencial para aumentar
                        a produtividade, garantir o conforto dos colaboradores
                        e reduzir riscos operacionais.
                    </p>

                    <p style={styles.text}>
                        O SIMCA foi projetado para ser escalável, permitindo
                        futuras integrações com tecnologias como Internet das
                        Coisas (IoT) e análise inteligente de dados.
                    </p>

                </section>


                {/* RESUMO */}
                <section style={styles.section}>

                    <h2 style={styles.sectionTitle}>
                        Política do Site - SIMCA (Resumo)
                    </h2>

                    <p style={styles.text}>
                        O SIMCA coleta apenas os dados necessários para o
                        funcionamento do sistema, como informações de cadastro
                        e dados de monitoramento (temperatura e status).
                    </p>

                    <p style={styles.text}>
                        Essas informações são utilizadas para garantir o
                        funcionamento da plataforma, melhorar a experiência
                        do usuário e fornecer dados em tempo real.
                    </p>

                    <p style={styles.text}>
                        O compartilhamento dos dados pessoais com terceiros
                        ocorre somente quando exigido por lei.
                    </p>

                    <p style={styles.text}>
                        Adotamos medidas de segurança para proteger as
                        informações dos usuários.
                    </p>

                    <p style={styles.text}>
                        O sistema pode utilizar cookies para melhorar a
                        navegação.
                    </p>

                    <p style={styles.text}>
                        Ao utilizar o SIMCA, você concorda com esta política.
                    </p>

                </section>


                {/* FRASE FINAL */}
                <div style={styles.finalMessage}>
                    Sua visão, Nosso futuro
                </div>


                {/* VOLTAR */}
                <Link to="/" style={styles.backButton}>
                    ← Voltar
                </Link>

            </div>

        </div>
    );
}


const styles = {

    page: {
        minHeight: "100vh",
        backgroundColor: "#171717",
        padding: "20px"
    },

    container: {
        maxWidth: "850px",
        margin: "0 auto",
        padding: "45px 55px",
        backgroundColor: "#ffffff",
        minHeight: "100vh",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#202020",
        boxSizing: "border-box",
        boxShadow: "0 0 40px rgba(0,0,0,0.2)"
    },

    logoArea: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginBottom: "45px"
    },

    logoIcon: {
        width: "48px",
        height: "48px",
        border: "2px solid #222",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "24px",
        fontWeight: "bold"
    },

    title: {
        fontSize: "27px",
        lineHeight: "1.3",
        marginBottom: "40px",
        color: "#111111"
    },

    section: {
        marginBottom: "35px"
    },

    sectionTitle: {
        fontSize: "18px",
        marginBottom: "15px",
        color: "#111111"
    },

    text: {
        fontSize: "13px",
        lineHeight: "1.65",
        color: "#444444",
        margin: "8px 0"
    },

    list: {
        fontSize: "13px",
        lineHeight: "1.8",
        color: "#444444",
        paddingLeft: "25px"
    },

    finalMessage: {
        marginTop: "100px",
        marginBottom: "45px",
        padding: "45px 20px",
        borderRadius: "50%",
        border: "1px solid #d9c9ff",
        textAlign: "center",
        fontSize: "30px",
        fontWeight: "bold",
        color: "#151515"
    },

    backButton: {
        display: "inline-block",
        color: "#333333",
        textDecoration: "none",
        fontSize: "13px",
        marginBottom: "20px"
    }

};