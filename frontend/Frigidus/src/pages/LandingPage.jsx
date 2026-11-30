import { Link } from "react-router-dom";

export default function LandingPage() {
    return (
        <div style={styles.page}>

            {/* HEADER */}
            <header style={styles.header}>

                <div style={styles.logo}>
                    <div style={styles.logoIcon}>
                        F
                    </div>

                    <strong>FRIGIDUS</strong>
                </div>


                <nav style={styles.nav}>

                    <a href="#inicio" style={styles.navLink}>
                        Início
                    </a>

                    <Link to="/Sobre" style={styles.navLink}>
                        Sobre
                    </Link>

                    <a href="#controle" style={styles.navLink}>
                        Controle
                    </a>

                    <a href="#contato" style={styles.navLink}>
                        Contato
                    </a>

                </nav>


                <div style={styles.headerButtons}>

                    <Link to="/login" style={styles.loginButton}>
                        Entrar
                    </Link>

                <Link
                    to="/cadastro"
                    style={styles.primaryButton}>
                    Começar
                </Link>

                </div>

            </header>


            {/* HERO */}
            <section id="inicio" style={styles.hero}>

                <div style={styles.heroText}>

                    <span style={styles.tag}>
                        TECNOLOGIA INTELIGENTE
                    </span>

                    <h1 style={styles.heroTitle}>
                        Controle inteligente
                        <br />
                        de temperatura
                        <br />
                        para indústrias
                    </h1>

                    <p style={styles.heroDescription}>
                        Monitore e controle a temperatura do seu ambiente
                        industrial de maneira simples, rápida e eficiente.
                    </p>


                    <div style={styles.heroButtons}>

                        <Link to="/Sobre" style={styles.primaryButton}>
                            Conheça o Frigidus →
                        </Link>

                        <Link to="/login" style={styles.secondaryButton}>
                            Acessar sistema
                        </Link>

                    </div>

                </div>


                <div style={styles.heroImageContainer}>

                    <img
                        src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80"
                        alt="Ambiente industrial"
                        style={styles.heroImage}
                    />

                </div>

            </section>


            {/* COMO FUNCIONA */}
            <section style={styles.howSection}>

                <div style={styles.howHeader}>

                    <span style={styles.tag}>
                        COMO FUNCIONA
                    </span>

                    <h2 style={styles.sectionTitleCenter}>
                        Tecnologia simples e inteligente
                    </h2>

                    <p style={styles.centerDescription}>
                        O Frigidus facilita o acompanhamento da temperatura
                        em apenas alguns passos.
                    </p>

                </div>


                <div style={styles.stepsContainer}>

                    <div style={styles.stepCard}>

                        <div style={styles.stepNumber}>
                            01
                        </div>

                        <div style={styles.stepIcon}>
                            📡
                        </div>

                        <h3>
                            Colete os dados
                        </h3>

                        <p style={styles.cardText}>
                            Os sensores coletam informações sobre a temperatura
                            do ambiente continuamente.
                        </p>

                    </div>


                    <div style={styles.stepCard}>

                        <div style={styles.stepNumber}>
                            02
                        </div>

                        <div style={styles.stepIcon}>
                            💻
                        </div>

                        <h3>
                            Acompanhe pelo sistema
                        </h3>

                        <p style={styles.cardText}>
                            Os dados são enviados para o sistema Frigidus,
                            onde você pode acompanhar tudo em tempo real.
                        </p>

                    </div>


                    <div style={styles.stepCard}>

                        <div style={styles.stepNumber}>
                            03
                        </div>

                        <div style={styles.stepIcon}>
                            ⚡
                        </div>

                        <h3>
                            Tome decisões
                        </h3>

                        <p style={styles.cardText}>
                            Identifique alterações e utilize as informações
                            para agir rapidamente.
                        </p>

                    </div>

                </div>

            </section>


            {/* SOBRE */}
            <section id="sobre" style={styles.about}>

                <div style={styles.aboutImageContainer}>

                    <img
                        src="https://images.unsplash.com/photo-1565514020179-026b92b2d5f3?auto=format&fit=crop&w=900&q=80"
                        alt="Ambiente industrial"
                        style={styles.aboutImage}
                    />

                </div>


                <div style={styles.aboutText}>

                    <span style={styles.tag}>
                        MONITORAMENTO INTELIGENTE
                    </span>

                    <h2 style={styles.sectionTitle}>
                        Controle a temperatura
                        <br />
                        e monitore seu
                        <br />
                        ambiente em tempo real
                    </h2>

                    <p style={styles.description}>
                        O Frigidus foi desenvolvido para facilitar o
                        monitoramento e controle da temperatura em ambientes
                        industriais.
                    </p>


                    <div style={styles.aboutItem}>

                        <span style={styles.aboutIcon}>
                            🌡️
                        </span>

                        <div>

                            <strong>
                                Temperatura em tempo real
                            </strong>

                            <p style={styles.smallText}>
                                Acompanhe os dados instantaneamente.
                            </p>

                        </div>

                    </div>


                    <div style={styles.aboutItem}>

                        <span style={styles.aboutIcon}>
                            📈
                        </span>

                        <div>

                            <strong>
                                Histórico de dados
                            </strong>

                            <p style={styles.smallText}>
                                Consulte informações anteriores.
                            </p>

                        </div>

                    </div>


                    <div style={styles.aboutItem}>

                        <span style={styles.aboutIcon}>
                            🔔
                        </span>

                        <div>

                            <strong>
                                Alertas inteligentes
                            </strong>

                            <p style={styles.smallText}>
                                Saiba quando algo estiver fora do padrão.
                            </p>

                        </div>

                    </div>


                    <Link
                        to="/Sobre"
                        style={{
                            ...styles.primaryButton,
                            marginTop: "25px"
                        }}
                    >
                        Saiba mais sobre o Frigidus →
                    </Link>

                </div>

            </section>


            {/* CONTROLE */}
            <section
                id="controle"
                style={styles.controlSection}
            >

                <span style={styles.tag}>
                    SISTEMA FRIGIDUS
                </span>

                <h2 style={styles.sectionTitleCenter}>
                    Tudo sob controle
                </h2>

                <p style={styles.centerDescription}>
                    Tenha acesso rápido às principais funções do sistema.
                </p>


                <div style={styles.controlCards}>

                    <Link
                        to="/Monitoramento"
                        style={styles.controlCard}
                    >

                        <div style={styles.controlIcon}>
                            🌡️
                        </div>

                        <h3>
                            Monitoramento
                        </h3>

                        <p style={styles.cardText}>
                            Acompanhe a temperatura em tempo real.
                        </p>

                    </Link>


                    <Link
                        to="/Controle"
                        style={styles.controlCard}
                    >

                        <div style={styles.controlIcon}>
                            ⚙️
                        </div>

                        <h3>
                            Controle
                        </h3>

                        <p style={styles.cardText}>
                            Controle seus equipamentos.
                        </p>

                    </Link>


                    <Link
                        to="/Historico"
                        style={styles.controlCard}
                    >

                        <div style={styles.controlIcon}>
                            📊
                        </div>

                        <h3>
                            Histórico
                        </h3>

                        <p style={styles.cardText}>
                            Visualize os registros do sistema.
                        </p>

                    </Link>

                </div>

            </section>


            {/* DEPOIMENTO */}
            <section style={styles.testimonials}>

                <span style={styles.tag}>
                    FRIGIDUS
                </span>

                <h2 style={styles.sectionTitleCenter}>
                    Tecnologia para facilitar seu trabalho
                </h2>


                <div style={styles.testimonialCard}>

                    <div style={styles.avatar}>
                        F
                    </div>

                    <div>

                        <p style={styles.testimonialText}>
                            "O Frigidus ajuda a acompanhar as condições
                            do ambiente de forma simples e organizada."
                        </p>

                        <strong>
                            Equipe Frigidus
                        </strong>

                        <p style={styles.smallText}>
                            Sistema de monitoramento inteligente
                        </p>

                    </div>

                </div>

            </section>


            {/* CTA */}
            <section
                id="contato"
                style={styles.cta}
            >

                <h2 style={styles.ctaTitle}>
                    Tenha mais controle
                    <br />
                    sobre seu ambiente
                </h2>

                <p style={styles.ctaText}>
                    Acesse o Frigidus e comece a monitorar seu ambiente.
                </p>

                <Link
                    to="/login"
                    style={styles.ctaButton}
                >
                    Acessar sistema →
                </Link>

            </section>


            {/* FOOTER */}
            <footer style={styles.footer}>

                <div style={styles.footerTop}>

                    <div>

                        <div style={styles.footerLogo}>

                            <div style={styles.logoIcon}>
                                F
                            </div>

                            <strong>
                                FRIGIDUS
                            </strong>

                        </div>

                        <p style={styles.footerDescription}>
                            Monitoramento e controle inteligente
                            de temperatura.
                        </p>

                    </div>


                    <div style={styles.footerColumn}>

                        <h4>
                            Empresa
                        </h4>

                        <Link
                            to="/Sobre"
                            style={styles.footerLink}
                        >
                            Sobre
                        </Link>

                        <a
                            href="#contato"
                            style={styles.footerLink}
                        >
                            Contato
                        </a>

                    </div>


                    <div style={styles.footerColumn}>

                        <h4>
                            Sistema
                        </h4>

                        <Link
                            to="/Monitoramento"
                            style={styles.footerLink}
                        >
                            Monitoramento
                        </Link>

                        <Link
                            to="/Historico"
                            style={styles.footerLink}
                        >
                            Histórico
                        </Link>

                    </div>


                    <div style={styles.footerColumn}>

                        <h4>
                            Acesso
                        </h4>

                        <Link
                            to="/login"
                            style={styles.footerLink}
                        >
                            Login
                        </Link>

                        <Link
                            to="/Principal"
                            style={styles.footerLink}
                        >
                            Sistema
                        </Link>

                    </div>

                </div>


                <div style={styles.footerBottom}>
                    © 2026 Frigidus. Todos os direitos reservados.
                </div>

            </footer>

        </div>
    );
}


const styles = {

    page: {
        minHeight: "100vh",
        fontFamily: "Arial, Helvetica, sans-serif",
        backgroundColor: "#07121f",
        color: "#eaf6ff"
    },


    header: {
        height: "80px",
        padding: "0 8%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#081522",
        borderBottom: "1px solid #173047",
        position: "sticky",
        top: 0,
        zIndex: 100
    },


    logo: {
        display: "flex",
        alignItems: "center",
        gap: "9px",
        fontSize: "18px",
        letterSpacing: "1px",
        color: "#eaf6ff",
        textDecoration: "none"
    },


    logoIcon: {
        width: "38px",
        height: "38px",
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
        color: "#03111d",
        fontWeight: "bold",
        fontSize: "22px",
        boxShadow: "0 0 20px rgba(56, 189, 248, 0.25)"
    },


    nav: {
        display: "flex",
        gap: "35px"
    },


    navLink: {
        color: "#a9c5d8",
        textDecoration: "none",
        fontSize: "14px"
    },


    headerButtons: {
        display: "flex",
        alignItems: "center",
        gap: "10px"
    },


    loginButton: {
        textDecoration: "none",
        color: "#b9d7e9",
        backgroundColor: "#102435",
        border: "1px solid #1d4058",
        padding: "12px 20px",
        borderRadius: "8px",
        fontSize: "14px"
    },


    primaryButton: {
        display: "inline-block",
        textDecoration: "none",
        background: "linear-gradient(135deg, #0ea5e9, #38bdf8)",
        color: "#03111d",
        padding: "14px 22px",
        borderRadius: "8px",
        fontWeight: "bold",
        fontSize: "14px",
        boxShadow: "0 8px 25px rgba(14, 165, 233, 0.2)"
    },


    secondaryButton: {
        display: "inline-block",
        textDecoration: "none",
        color: "#7dd3fc",
        backgroundColor: "#0b1d2d",
        border: "1px solid #24516d",
        padding: "13px 22px",
        borderRadius: "8px",
        fontWeight: "bold",
        fontSize: "14px"
    },


    hero: {
        minHeight: "620px",
        padding: "80px 8%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "60px",
        background:
            "radial-gradient(circle at 80% 30%, rgba(14, 165, 233, 0.16), transparent 35%), linear-gradient(135deg, #06111d 0%, #0b1d2d 55%, #071522 100%)"
    },


    heroText: {
        width: "50%"
    },


    tag: {
        color: "#38bdf8",
        fontSize: "12px",
        fontWeight: "bold",
        letterSpacing: "2px"
    },


    heroTitle: {
        fontSize: "52px",
        lineHeight: "1.06",
        margin: "20px 0",
        letterSpacing: "-2px",
        color: "#f0f9ff"
    },


    heroDescription: {
        color: "#9db8ca",
        lineHeight: "1.7",
        fontSize: "16px",
        maxWidth: "520px",
        marginBottom: "30px"
    },


    heroButtons: {
        display: "flex",
        gap: "12px",
        alignItems: "center"
    },


    heroImageContainer: {
        width: "45%"
    },


    heroImage: {
        width: "100%",
        height: "430px",
        objectFit: "cover",
        borderRadius: "80px 20px 80px 20px",
        border: "1px solid #21435a",
        boxShadow: "0 25px 60px rgba(0, 0, 0, 0.45)"
    },


    howSection: {
        padding: "90px 8%",
        backgroundColor: "#0a1825"
    },


    howHeader: {
        textAlign: "center",
        maxWidth: "700px",
        margin: "0 auto 50px"
    },


    stepsContainer: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "25px",
        maxWidth: "1100px",
        margin: "0 auto"
    },


    stepCard: {
        position: "relative",
        padding: "35px",
        backgroundColor: "#0d2131",
        borderRadius: "20px",
        border: "1px solid #183a50",
        minHeight: "280px",
        boxShadow: "0 15px 40px rgba(0, 0, 0, 0.2)"
    },


    stepNumber: {
        position: "absolute",
        top: "20px",
        right: "25px",
        color: "#19415a",
        fontSize: "35px",
        fontWeight: "bold"
    },


    stepIcon: {
        width: "60px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#102f44",
        border: "1px solid #1b4c67",
        borderRadius: "15px",
        fontSize: "28px",
        marginBottom: "25px"
    },


    cardText: {
        color: "#8faabd",
        fontSize: "13px",
        lineHeight: "1.6"
    },


    about: {
        padding: "100px 8%",
        display: "flex",
        alignItems: "center",
        gap: "80px",
        backgroundColor: "#071522"
    },


    aboutImageContainer: {
        width: "48%"
    },


    aboutImage: {
        width: "100%",
        height: "450px",
        objectFit: "cover",
        borderRadius: "100px 20px 100px 20px",
        border: "1px solid #21445c",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.4)"
    },


    aboutText: {
        width: "48%"
    },


    sectionTitle: {
        fontSize: "38px",
        lineHeight: "1.15",
        margin: "18px 0",
        color: "#eaf6ff"
    },


    description: {
        color: "#91adbf",
        lineHeight: "1.7"
    },


    aboutItem: {
        display: "flex",
        alignItems: "center",
        gap: "15px",
        marginTop: "25px"
    },


    aboutIcon: {
        width: "48px",
        height: "48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0d2a3d",
        border: "1px solid #1c4b66",
        borderRadius: "12px",
        fontSize: "22px"
    },


    smallText: {
        color: "#7f9caf",
        fontSize: "13px",
        margin: "5px 0"
    },


    controlSection: {
        padding: "90px 8%",
        textAlign: "center",
        background:
            "linear-gradient(135deg, #0b2233 0%, #0b1a29 100%)"
    },


    sectionTitleCenter: {
        fontSize: "38px",
        margin: "15px 0",
        color: "#eaf6ff"
    },


    centerDescription: {
        color: "#8faabd",
        marginBottom: "40px"
    },


    controlCards: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        maxWidth: "1100px",
        margin: "0 auto"
    },


    controlCard: {
        padding: "30px",
        backgroundColor: "#0d2233",
        border: "1px solid #1b4057",
        borderRadius: "16px",
        textDecoration: "none",
        color: "#eaf6ff",
        textAlign: "left",
        boxShadow: "0 15px 35px rgba(0, 0, 0, 0.25)"
    },


    controlIcon: {
        width: "55px",
        height: "55px",
        borderRadius: "14px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#10344a",
        border: "1px solid #1d526e",
        fontSize: "25px",
        marginBottom: "20px"
    },


    testimonials: {
        padding: "100px 8%",
        textAlign: "center",
        backgroundColor: "#081522"
    },


    testimonialCard: {
        maxWidth: "650px",
        margin: "40px auto 0",
        padding: "30px",
        display: "flex",
        alignItems: "center",
        gap: "20px",
        textAlign: "left",
        borderRadius: "16px",
        backgroundColor: "#0d2131",
        border: "1px solid #1b4057",
        boxShadow: "0 15px 40px rgba(0, 0, 0, 0.25)"
    },


    avatar: {
        width: "65px",
        height: "65px",
        flexShrink: 0,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0ea5e9, #38bdf8)",
        color: "#03111d",
        fontSize: "25px",
        fontWeight: "bold"
    },


    testimonialText: {
        color: "#9ab5c7",
        lineHeight: "1.6"
    },


    cta: {
        padding: "90px 20px",
        textAlign: "center",
        color: "#eaf6ff",
        background:
            "linear-gradient(135deg, #08283c 0%, #0b4561 50%, #08334a 100%)",
        borderTop: "1px solid #1b506c",
        borderBottom: "1px solid #1b506c"
    },


    ctaTitle: {
        fontSize: "40px",
        lineHeight: "1.2",
        marginBottom: "15px",
        color: "#f0faff"
    },


    ctaText: {
        color: "#b0cad9",
        marginBottom: "30px"
    },


    ctaButton: {
        display: "inline-block",
        padding: "15px 25px",
        borderRadius: "8px",
        backgroundColor: "#dff6ff",
        color: "#07314a",
        textDecoration: "none",
        fontWeight: "bold",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)"
    },


    footer: {
        padding: "60px 8% 25px",
        backgroundColor: "#040c14",
        color: "#ffffff"
    },


    footerTop: {
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr 1fr",
        gap: "50px"
    },


    footerLogo: {
        display: "flex",
        alignItems: "center",
        gap: "10px"
    },


    footerDescription: {
        color: "#718b9d",
        maxWidth: "300px",
        lineHeight: "1.6",
        fontSize: "13px"
    },


    footerColumn: {
        display: "flex",
        flexDirection: "column",
        gap: "12px"
    },


    footerLink: {
        color: "#7893a5",
        textDecoration: "none",
        fontSize: "13px"
    },


    footerBottom: {
        marginTop: "50px",
        paddingTop: "20px",
        borderTop: "1px solid #172b3a",
        color: "#607989",
        fontSize: "12px"
    }

};