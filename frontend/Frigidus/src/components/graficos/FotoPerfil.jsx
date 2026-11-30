
import { useEffect, useRef, useState } from 'react';

export default function FotoPerfil() {
    const [fotoPerfil, setFotoPerfil] = useState(null);
    const [nomeUsuario, setNomeUsuario] = useState('Usuário');
    const fotoInputRef = useRef(null);

    function identificadorUsuario(usuario) {
        return String(
            usuario?.usuario?.id ||
            usuario?.id ||
            usuario?.usuario?.email ||
            usuario?.email ||
            usuario?.usuario?.nome ||
            usuario?.nome ||
            'usuario'
        ).toLowerCase();
    }

    useEffect(() => {
        const usuarioSalvo = localStorage.getItem('UsuarioLogado');

        if (!usuarioSalvo) return;

        try {
            const usuario = JSON.parse(usuarioSalvo);

            const nome =
                usuario?.usuario?.nome ||
                usuario?.nome ||
                'Usuário';

            setNomeUsuario(nome);

            const chaveFoto = `FrigidusFotoPerfil_${identificadorUsuario(usuario)}`;
            const fotoSalva = localStorage.getItem(chaveFoto);

            if (fotoSalva) {
                setFotoPerfil(fotoSalva);
            }
        } catch (erro) {
            console.error('Erro ao carregar foto de perfil:', erro);
        }
    }, []);

    function alterarFotoPerfil(event) {
        const arquivo = event.target.files?.[0];

        if (!arquivo) return;

        if (!arquivo.type.startsWith('image/')) {
            alert('Selecione um arquivo de imagem válido.');
            return;
        }

        const usuarioSalvo = localStorage.getItem('UsuarioLogado');

        if (!usuarioSalvo) return;

        try {
            const usuario = JSON.parse(usuarioSalvo);
            const chaveFoto = `FrigidusFotoPerfil_${identificadorUsuario(usuario)}`;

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

                    const x = (imagem.width - menorLado) / 2;
                    const y = (imagem.height - menorLado) / 2;

                    contexto.drawImage(
                        imagem,
                        x,
                        y,
                        menorLado,
                        menorLado,
                        0,
                        0,
                        tamanho,
                        tamanho
                    );

                    const imagemFinal = canvas.toDataURL('image/jpeg', 0.80);

                    try {
                        localStorage.setItem(chaveFoto, imagemFinal);
                        setFotoPerfil(imagemFinal);
                    } catch (erro) {
                        alert('Não foi possível salvar a foto. Tente uma imagem menor.');
                        console.error(erro);
                    }
                };

                imagem.src = e.target.result;
            };

            leitor.readAsDataURL(arquivo);
        } catch (erro) {
            console.error('Erro ao alterar foto:', erro);
        }

        event.target.value = '';
    }

    return (
        <>
            <input
                ref={fotoInputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={alterarFotoPerfil}
            />

            <button
                type="button"
                title="Alterar foto de perfil"
                onClick={() => fotoInputRef.current?.click()}
                style={{
                    width: '43px',
                    height: '43px',
                    minWidth: '43px',
                    padding: 0,
                    borderRadius: '50%',
                    border: '2px solid #38bdf8',
                    background: '#123b52',
                    color: '#e0f2fe',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    fontWeight: 'bold'
                }}
            >
                {fotoPerfil ? (
                    <img
                        src={fotoPerfil}
                        alt="Foto de perfil"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                        }}
                    />
                ) : (
                    nomeUsuario.charAt(0).toUpperCase()
                )}
            </button>
        </>
    );
}
