import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

import { apiRequest } from '../services/api';

import {
    MdPerson,
    MdEmail,
    MdLock,
    MdVisibility,
    MdVisibilityOff
} from 'react-icons/md';

import { EstilosLogin } from '../styles/EstilosLogin';
import logo from '../assets/74558.png';


export default function Cadastro() {

    const navigate = useNavigate();

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] =
        useState('');

    const [mensagem, setMensagem] = useState('');

    const [mostrarSenha, setMostrarSenha] =
        useState(false);

    const [mostrarConfirmarSenha,
        setMostrarConfirmarSenha] =
        useState(false);


    async function botaoCadastrar(event) {

        event.preventDefault();

        setMensagem('');


        /*
         * VERIFICAÇÃO DOS CAMPOS
         */

        if (
            nome.trim() === '' ||
            email.trim() === '' ||
            senha === '' ||
            confirmarSenha === ''
        ) {

            setMensagem(
                'Preencha todos os campos'
            );

            return;
        }


        /*
         * VERIFICAÇÃO DA SENHA
         */

        if (senha !== confirmarSenha) {

            setMensagem(
                'As senhas não coincidem'
            );

            return;
        }


        /*
         * TAMANHO MÍNIMO DA SENHA
         */

        if (senha.length < 6) {

            setMensagem(
                'A senha deve possuir pelo menos 6 caracteres'
            );

            return;
        }


        try {

            /*
             * CADASTRO NA API
             */

            await apiRequest('/usuarios', {

                method: 'POST',

                body: JSON.stringify({
                    nome: nome.trim(),
                    email: email.trim(),
                    senha
                })

            });

            alert(
                'Cadastro realizado com sucesso!'
            );

            navigate('/login');


        } catch (erro) {

            console.error(
                'Erro no cadastro:',
                erro
            );


            /*
             * EMAIL JÁ CADASTRADO
             */

            if (
                erro.status === 409
            ) {

                setMensagem(
                    'Este email já está cadastrado'
                );

                return;
            }


            /*
             * OUTROS ERROS
             */

            setMensagem(
                erro.message ||
                'Erro ao realizar cadastro'
            );

        }

    }


    return (

        <div style={EstilosLogin.container}>


            {/* CABEÇALHO */}

            <header style={EstilosLogin.cabecalho}>

                <img
                    src={logo}
                    style={EstilosLogin.iconeLogo}
                    alt="Logo Frigidus"
                />

                <div>

                    <h1
                        style={
                            EstilosLogin.nomeApp
                        }
                    >
                        Frigidus
                    </h1>

                    <p
                        style={
                            EstilosLogin.subtituloApp
                        }
                    >
                        O seu controle de temperatura
                    </p>

                </div>

            </header>


            {/* CONTEÚDO */}

            <main
                style={
                    EstilosLogin.conteudoPrincipal
                }
            >


                <form
                    style={
                        EstilosLogin.formularioLogin
                    }
                    onSubmit={botaoCadastrar}
                >


                    <h2
                        style={
                            EstilosLogin.titulo
                        }
                    >
                        Criar Conta
                    </h2>


                    {/* NOME */}

                    <div
                        style={
                            EstilosLogin.grupoInput
                        }
                    >

                        <MdPerson
                            style={
                                EstilosLogin.iconeInput
                            }
                        />

                        <input
                            type="text"
                            style={
                                EstilosLogin.input
                            }
                            placeholder="Digite seu nome"
                            value={nome}
                            onChange={(e) => {

                                setNome(
                                    e.target.value
                                );

                                setMensagem('');

                            }}
                        />

                    </div>


                    {/* EMAIL */}

                    <div
                        style={
                            EstilosLogin.grupoInput
                        }
                    >

                        <MdEmail
                            style={
                                EstilosLogin.iconeInput
                            }
                        />

                        <input
                            type="email"
                            style={
                                EstilosLogin.input
                            }
                            placeholder="Digite seu Email"
                            value={email}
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
                        style={
                            EstilosLogin.grupoInput
                        }
                    >

                        <MdLock
                            style={
                                EstilosLogin.iconeInput
                            }
                        />

                        <input
                            type={
                                mostrarSenha
                                    ? 'text'
                                    : 'password'
                            }
                            style={
                                EstilosLogin.input
                            }
                            placeholder="Digite sua senha"
                            value={senha}
                            onChange={(e) => {

                                setSenha(
                                    e.target.value
                                );

                                setMensagem('');

                            }}
                        />


                        <button
                            type="button"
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


                    {/* CONFIRMAR SENHA */}

                    <div
                        style={
                            EstilosLogin.grupoInput
                        }
                    >

                        <MdLock
                            style={
                                EstilosLogin.iconeInput
                            }
                        />

                        <input
                            type={
                                mostrarConfirmarSenha
                                    ? 'text'
                                    : 'password'
                            }
                            style={
                                EstilosLogin.input
                            }
                            placeholder="Confirme sua senha"
                            value={
                                confirmarSenha
                            }
                            onChange={(e) => {

                                setConfirmarSenha(
                                    e.target.value
                                );

                                setMensagem('');

                            }}
                        />


                        <button
                            type="button"
                            style={
                                EstilosLogin.alternarVisibilidade
                            }
                            onClick={() =>
                                setMostrarConfirmarSenha(
                                    !mostrarConfirmarSenha
                                )
                            }
                        >

                            {mostrarConfirmarSenha
                                ? <MdVisibility />
                                : <MdVisibilityOff />
                            }

                        </button>

                    </div>


                    {/* BOTÃO CADASTRAR */}

                    <button
                        type="submit"
                        style={
                            EstilosLogin.botaoEntrar
                        }
                    >
                        Cadastrar
                    </button>


                    {/* MENSAGEM */}

                    {mensagem && (

                        <p
                            style={{
                                color: 'red',
                                marginTop: 10,
                                textAlign: 'center'
                            }}
                        >
                            {mensagem}
                        </p>

                    )}


                    {/* VOLTAR PARA LOGIN */}

                    <button
                        type="button"
                        style={{
                            ...EstilosLogin.botaoEntrar,
                            marginTop: 10
                        }}
                        onClick={() =>
                            navigate('/login')
                        }
                    >
                        Já tenho uma conta
                    </button>


                </form>


            </main>


        </div>

    );

}