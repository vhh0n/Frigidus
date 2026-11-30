import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

import { apiRequest } from '../services/api';

import {
    MdEmail,
    MdLock,
    MdVisibility,
    MdVisibilityOff
} from 'react-icons/md';

import { EstilosLogin } from '../styles/EstilosLogin';
import logo from '../assets/74558.png';




export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [lembrar, setLembrar] = useState(false);
    const [mostrarSenha, setMostrarSenha] = useState(false);

    // qual campo está focado: 'email' | 'senha' | null
    const [campoFocado, setCampoFocado] = useState(null);

    // hover do botão Entrar
    const [hoverEntrar, setHoverEntrar] = useState(false);


    // ==========================================
    // VERIFICAR USUÁRIO SALVO
    // ==========================================

    useEffect(() => {

        const usuarioLogado =
            localStorage.getItem('UsuarioLogado');


        if (usuarioLogado) {

            try {

                const usuario =
                    JSON.parse(usuarioLogado);


                if (usuario.lembrar) {

                    // ADMIN E USUÁRIO NORMAL
                    // (admin ganha mais opções dentro do sistema)
                    navigate('/Principal');
                }


            } catch (erro) {

                console.error(
                    'Erro ao ler usuário:',
                    erro
                );

                localStorage.removeItem(
                    'UsuarioLogado'
                );
            }
        }

    }, [navigate]);


    // ==========================================
    // LOGIN
    // ==========================================

    async function botaoEntrar(event) {

        event.preventDefault();

        setMensagem('');


        if (email === '' || senha === '') {

            setMensagem(
                'Preencha todos os campos'
            );

            return;
        }


        try {

            const dados = await apiRequest(
                '/login',
                {
                    method: 'POST',

                    body: JSON.stringify({
                        email,
                        senha
                    })
                }
            );


            // ======================================
            // SALVAR USUÁRIO
            // ======================================

            const usuarioLogado = {
                ...dados,
                lembrar
            };


            localStorage.setItem(
                'UsuarioLogado',
                JSON.stringify(usuarioLogado)
            );


            // ======================================
            // VERIFICAR PERFIL
            // ======================================

            // Admin e usuário normal entram no sistema;
            // o admin vê as opções extras na tela principal
            navigate('/Principal');


        } catch (erro) {

            console.error(
                'Erro no login:',
                erro
            );


            if (
                erro.status === 401
            ) {

                setMensagem(
                    'Email ou senha incorretos'
                );

            } else {

                setMensagem(
                    erro.message ||
                    'Erro ao fazer login'
                );
            }
        }
    }


    // estilos que mudam conforme o foco do campo

    const estiloGrupo = (campo) => ({
        ...EstilosLogin.grupoInput,
        ...(campoFocado === campo
            ? EstilosLogin.grupoInputFocado
            : {})
    });

    const estiloIcone = (campo) => ({
        ...EstilosLogin.iconeInput,
        ...(campoFocado === campo
            ? EstilosLogin.iconeInputFocado
            : {})
    });


    return (

        <div style={EstilosLogin.container}>

            <header
                style={EstilosLogin.cabecalho}
            >

                <div style={EstilosLogin.selosLogo}>
                    <img
                        src={logo}
                        style={EstilosLogin.iconeLogo}
                        alt="Logo Frigidus"
                    />
                </div>

                <div>

                    <h1
                        style={EstilosLogin.nomeApp}
                    >
                        Frigidus
                    </h1>

                    <p
                        style={EstilosLogin.subtituloApp}
                    >
                        O seu controlador de temperatura
                    </p>

                </div>

            </header>


            <main
                style={EstilosLogin.conteudoPrincipal}
            >

                <form
                    style={EstilosLogin.formularioLogin}
                    onSubmit={botaoEntrar}
                >

                    <h2
                        style={EstilosLogin.titulo}
                    >
                        Acesse sua conta
                    </h2>


                    {/* EMAIL */}

                    <div
                        style={estiloGrupo('email')}
                    >

                        <MdEmail
                            style={estiloIcone('email')}
                        />

                        <input
                            type="email"
                            autoComplete="email"
                            style={EstilosLogin.input}
                            placeholder="Digite seu email"
                            value={email}
                            onFocus={() =>
                                setCampoFocado('email')
                            }
                            onBlur={() =>
                                setCampoFocado(null)
                            }
                            onChange={(e) => {

                                setEmail(
                                    e.target.value
                                );

                                setMensagem('');
                            }}
                        />

                    </div>


                    {/* SENHA */}

                    <div
                        style={estiloGrupo('senha')}
                    >

                        <MdLock
                            style={estiloIcone('senha')}
                        />

                        <input
                            type={
                                mostrarSenha
                                    ? 'text'
                                    : 'password'
                            }
                            autoComplete="current-password"
                            style={EstilosLogin.input}
                            placeholder="Digite sua senha"
                            value={senha}
                            onFocus={() =>
                                setCampoFocado('senha')
                            }
                            onBlur={() =>
                                setCampoFocado(null)
                            }
                            onChange={(e) => {

                                setSenha(
                                    e.target.value
                                );

                                setMensagem('');
                            }}
                        />


                        <button
                            type="button"
                            aria-label={
                                mostrarSenha
                                    ? 'Ocultar senha'
                                    : 'Mostrar senha'
                            }
                            style={
                                EstilosLogin.alternarVisibilidade
                            }
                            onClick={() =>
                                setMostrarSenha(
                                    !mostrarSenha
                                )
                            }
                        >

                            {mostrarSenha
                                ? <MdVisibility />
                                : <MdVisibilityOff />
                            }

                        </button>

                    </div>


                    {/* OPÇÕES */}

                    <div
                        style={EstilosLogin.entreOpcoes}
                    >

                        <label
                            style={
                                EstilosLogin.containerCheckbox
                            }
                        >

                            <input
                                type="checkbox"
                                style={EstilosLogin.checkbox}
                                checked={lembrar}
                                onChange={(e) =>
                                    setLembrar(
                                        e.target.checked
                                    )
                                }
                            />

                            <span
                                style={
                                    EstilosLogin.labelCheckbox
                                }
                            >
                                Lembrar-me
                            </span>

                        </label>


                        <a
                            href="#"
                            style={
                                EstilosLogin.esqueceuSenha
                            }
                            onClick={(e) =>
                                e.preventDefault()
                            }
                        >
                            Esqueci a senha
                        </a>

                    </div>


                    {/* BOTÃO */}

                    <button
                        type="submit"
                        style={{
                            ...EstilosLogin.botaoEntrar,
                            ...(hoverEntrar
                                ? EstilosLogin.botaoEntrarHover
                                : {})
                        }}
                        onMouseEnter={() =>
                            setHoverEntrar(true)
                        }
                        onMouseLeave={() =>
                            setHoverEntrar(false)
                        }
                    >
                        Entrar
                    </button>


                    {/* MENSAGEM */}

                    {mensagem && (

                        <p
                            role="alert"
                            style={EstilosLogin.mensagemErro}
                        >
                            {mensagem}
                        </p>

                    )}


                    <div style={EstilosLogin.cadastroContainer}>
                        <span>Não tem uma conta?</span>

                        <button
                            type="button"
                            onClick={() => navigate('/Cadastro')}
                            style={EstilosLogin.cadastroLink}
                        >
                            Cadastre-se
                        </button>
                    </div>

                </form>

            </main>

        </div>
    );
}
