import { Router } from "express";
import { BD } from "../../db.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import {
    autenticarToken,
    apenasAdmin,
    adminOuProprioUsuario,
    SECRET_KEY
} from "../middleware/autenticacao.js";

const router = Router();


// ==========================================
// LISTAR USUÁRIOS
// ==========================================

router.get('/usuarios', autenticarToken, apenasAdmin, async (req, res) => {

    try {

        const query = `
            SELECT 
                id_usuario,
                nome,
                email,
                role
            FROM usuarios
        `;

        const usuarios = await BD.query(query);

        return res.status(200).json(usuarios.rows);

    } catch (error) {

        console.error(
            'Erro ao listar usuários',
            error.message
        );

        return res.status(500).json({
            error: 'Erro ao listar usuários'
        });
    }
});


// ==========================================
// CADASTRAR USUÁRIO
// ==========================================

router.post('/usuarios', async (req, res) => {

    // role NÃO é lida do body: cadastro público sempre cria "usuario"
    const {
        nome,
        email,
        senha
    } = req.body;


    const camposFaltando = [];


    if (!nome) {
        camposFaltando.push("nome");
    }

    if (!email) {
        camposFaltando.push("email");
    }

    if (!senha) {
        camposFaltando.push("senha");
    }


    if (camposFaltando.length > 0) {

        return res.status(400).json({
            message: "Campos obrigatórios faltando",
            fields: camposFaltando
        });
    }


    try {

        const usuarioExistente = await BD.query(
            `
            SELECT id_usuario
            FROM usuarios
            WHERE email = $1
            `,
            [email]
        );


        if (usuarioExistente.rows.length > 0) {

            return res.status(409).json({
                message: 'E-mail já cadastrado'
            });
        }


        const senhaCriptografada =
            await bcrypt.hash(senha, 10);


        // Cadastro público é sempre usuário normal.
        // Para virar admin: PUT /usuarios/:id_usuario/admin (somente admin)
        const perfil = 'usuario';


        await BD.query(
            `
            INSERT INTO usuarios
            (
                nome,
                email,
                senha,
                role
            )
            VALUES
            (
                $1,
                $2,
                $3,
                $4
            )
            `,
            [
                nome,
                email,
                senhaCriptografada,
                perfil
            ]
        );


        return res.status(201).json({
            message: "Usuário cadastrado com sucesso",
            role: perfil
        });


    } catch (error) {

        console.error(
            'Erro ao cadastrar usuário',
            error.message
        );


        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


// ==========================================
// ATUALIZAR USUÁRIO
// ==========================================

router.put(
    '/usuarios/:id_usuario',
    autenticarToken,
    adminOuProprioUsuario,
    async (req, res) => {

        const { id_usuario } = req.params;

        // role não pode ser alterada por aqui
        const {
            nome,
            email,
            senha
        } = req.body;


        const camposFaltando = [];


        if (!nome) {
            camposFaltando.push("nome");
        }

        if (!email) {
            camposFaltando.push("email");
        }

        if (!senha) {
            camposFaltando.push("senha");
        }


        if (camposFaltando.length > 0) {

            return res.status(400).json({
                message: "Campos obrigatórios faltando",
                fields: camposFaltando
            });
        }


        try {

            const verificarUsuario =
                await BD.query(
                    `
                    SELECT *
                    FROM usuarios
                    WHERE id_usuario = $1
                    `,
                    [id_usuario]
                );


            if (verificarUsuario.rows.length === 0) {

                return res.status(404).json({
                    message: 'Usuário não encontrado'
                });
            }


            const senhaCriptografada =
                await bcrypt.hash(senha, 10);


            await BD.query(
                `
                UPDATE usuarios
                SET
                    nome = $1,
                    email = $2,
                    senha = $3
                WHERE id_usuario = $4
                `,
                [
                    nome,
                    email,
                    senhaCriptografada,
                    id_usuario
                ]
            );


            return res.status(200).json({
                message: 'Usuário atualizado com sucesso'
            });


        } catch (error) {

            console.error(
                'Erro ao atualizar usuário',
                error.message
            );


            return res.status(500).json({
                message: 'Erro interno do servidor'
            });
        }
    }
);


// ==========================================
// EXCLUIR USUÁRIO
// ==========================================

router.delete(
    '/usuarios/:id_usuario',
    autenticarToken,
    apenasAdmin,
    async (req, res) => {

        const { id_usuario } = req.params;


        try {

            const comando = `
                DELETE FROM usuarios
                WHERE id_usuario = $1
            `;


            const resultado =
                await BD.query(
                    comando,
                    [id_usuario]
                );


            if (resultado.rowCount === 0) {

                return res.status(404).json({
                    message: 'Usuário não encontrado'
                });
            }


            return res.status(200).json({
                message: 'Usuário removido com sucesso'
            });


        } catch (error) {

            console.error(
                'Erro ao remover usuário',
                error.message
            );


            return res.status(500).json({
                message: 'Erro interno do servidor'
            });
        }
    }
);


// ==========================================
// QUANTIDADE DE USUÁRIOS (ADMIN)
// ==========================================

router.get('/usuarios/quantidade', autenticarToken, apenasAdmin, async (req, res) => {

    try {

        const resultado = await BD.query(
            'SELECT COUNT(*)::int AS quantidade FROM usuarios'
        );

        return res.status(200).json({
            quantidade: resultado.rows[0].quantidade
        });

    } catch (error) {

        console.error('Erro ao contar usuários', error.message);

        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


// ==========================================
// PROMOVER USUÁRIO A ADMINISTRADOR (ADMIN)
// ==========================================

router.put('/usuarios/:id_usuario/admin', autenticarToken, apenasAdmin, async (req, res) => {

    const { id_usuario } = req.params;

    try {

        const resultado = await BD.query(
            `UPDATE usuarios SET role = 'admin' WHERE id_usuario = $1`,
            [id_usuario]
        );

        if (resultado.rowCount === 0) {
            return res.status(404).json({
                message: 'Usuário não encontrado'
            });
        }

        return res.status(200).json({
            message: 'Usuário promovido a administrador com sucesso'
        });

    } catch (error) {

        console.error('Erro ao promover usuário', error.message);

        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


// ==========================================
// LOGIN
// ==========================================

router.post('/login', async (req, res) => {

    const {
        email,
        senha
    } = req.body;


    if (!email || !senha) {

        return res.status(400).json({
            message: 'Email e senha são obrigatórios'
        });
    }


    try {

        const comando = `
            SELECT
                id_usuario,
                nome,
                email,
                senha,
                role
            FROM usuarios
            WHERE email = $1
        `;


        const resultado =
            await BD.query(
                comando,
                [email]
            );


        if (resultado.rows.length === 0) {

            return res.status(401).json({
                message: 'Email não encontrado'
            });
        }


        const usuario =
            resultado.rows[0];


        const senhaCorreta =
            await bcrypt.compare(
                senha,
                usuario.senha
            );


        if (!senhaCorreta) {

            return res.status(401).json({
                message: 'Senha inválida'
            });
        }


        // ======================================
        // CRIAR TOKEN
        // ======================================

        const token = jwt.sign(
            {
                id_usuario: usuario.id_usuario,
                nome: usuario.nome,
                email: usuario.email,
                role: usuario.role
            },
            SECRET_KEY,
            {
                expiresIn: '8h'
            }
        );


        // ======================================
        // RETORNO DO LOGIN
        // ======================================

        return res.status(200).json({

            message: 'Login realizado com sucesso',

            token,

            // Role também fica no nível principal
            // para facilitar o uso no React
            role: usuario.role,

            usuario: {
                id_usuario: usuario.id_usuario,
                nome: usuario.nome,
                email: usuario.email,
                role: usuario.role
            }
        });


    } catch (error) {

        console.error(
            'Erro no login',
            error.message
        );


        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


export default router;