import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { enderecoServidor } from '../utils';

import { MdEmail, MdLock, MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { EstilosLogin } from '../styles/EstilosLogin';
import logo from '../assets/74558.png';

export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mensagem, setMensagem] = useState('');

    const [lembrar, setLembrar] = useState(false);
    const [mostrarSenha, setMostrarSenha] = useState(false);

    useEffect(() => {
        const usuarioLogado = localStorage.getItem('UsuarioLogado');

        if (usuarioLogado) {
            const usuario = JSON.parse(usuarioLogado);
            if (usuario.lembrar) {
                navigate('/Principal');
            }
        }
    }, [navigate]);

    async function botaoEntrar(event) {
        event.preventDefault();
        setMensagem('');

        if (email === '' || senha === '') {
            setMensagem('Preencha todos os campos');
            return;
        }

        try {
            const resposta = await fetch(`${enderecoServidor}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, senha })
            });

            const dados = await resposta.json();

            if (resposta.status === 401) {
                setMensagem('Email ou senha incorretos');
                return;
            }

            if (!resposta.ok) {
                setMensagem(dados.message || 'Erro ao fazer login');
                return;
            }

            localStorage.setItem(
                'UsuarioLogado',
                JSON.stringify({ ...dados, lembrar })
            );

            navigate('/Principal');

        } catch (erro) {
            setMensagem('Erro de conexão com o servidor');
        }
    }

    return (
        <div style={EstilosLogin.container}>
            <header style={EstilosLogin.cabecalho}>
                <img src={logo} style={EstilosLogin.iconeLogo} />
                <div>
                    <h1 style={EstilosLogin.nomeApp}>Frigidus</h1>
                    <p style={EstilosLogin.subtituloApp}>O seu controler de temperatura</p>
                </div>
            </header>

            <main style={EstilosLogin.conteudoPrincipal}>
                <form style={EstilosLogin.formularioLogin}>

                    <h2 style={EstilosLogin.titulo}>Acesse sua Conta</h2>

                    <div style={EstilosLogin.grupoInput}>
                        <MdEmail style={EstilosLogin.iconeInput} />
                        <input
                            type="email"
                            style={EstilosLogin.input}
                            placeholder="Digite seu Email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setMensagem('');
                            }}
                        />
                    </div>

                    <div style={EstilosLogin.grupoInput}>
                        <MdLock style={EstilosLogin.iconeInput} />
                        <input
                            type={mostrarSenha ? 'text' : 'password'}
                            style={EstilosLogin.input}
                            placeholder="Digite sua senha"
                            value={senha}
                            onChange={(e) => {
                                setSenha(e.target.value);
                                setMensagem('');
                            }}
                        />

                        <button
                            style={EstilosLogin.alternarVisibilidade}
                            type="button"
                            onClick={() => setMostrarSenha(!mostrarSenha)}
                        >
                            {mostrarSenha ? <MdVisibility /> : <MdVisibilityOff />}
                        </button>
                    </div>

                    <div style={EstilosLogin.entreOpcoes}>
                        <div style={EstilosLogin.containerCheckbox}>
                            <input
                                type="checkbox"
                                checked={lembrar}
                                onChange={(e) => setLembrar(e.target.checked)}
                            />
                            <label> Lembrar-me</label>
                        </div>

                        <a href="#" style={EstilosLogin.esqueceuSenha}>
                            Esqueci a senha
                        </a>
                    </div>

                    <button
                        type="submit"
                        onClick={botaoEntrar}
                        style={EstilosLogin.botaoEntrar}
                    >
                        Entrar
                    </button>

                    {mensagem && (
                        <p style={{ color: 'red', marginTop: 10, textAlign: 'center' }}>
                            {mensagem}
                        </p>
                    )}

                </form>
            </main>
        </div>
    );
}