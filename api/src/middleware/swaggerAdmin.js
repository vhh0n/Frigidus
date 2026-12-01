import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { BD } from '../../db.js';
import { SECRET_KEY } from './autenticacao.js';

export async function swaggerSomenteAdmin(req, res, next) {
    const pedirLogin = () => {
        res.set(
            'WWW-Authenticate',
            'Basic realm="Swagger - Frigidus (admin)", charset="UTF-8"'
        );

        return res
            .status(401)
            .send('Informe e-mail e senha de um administrador');
    };

    const authorization = req.headers.authorization || '';
    const separadorTipo = authorization.indexOf(' ');

    if (separadorTipo < 0) {
        return pedirLogin();
    }

    const tipo = authorization.slice(0, separadorTipo);
    const credenciais = authorization.slice(separadorTipo + 1).trim();

    if (tipo !== 'Basic' || !credenciais) {
        return pedirLogin();
    }

    let decodificado;

    try {
        decodificado = Buffer.from(credenciais, 'base64').toString('utf8');
    } catch {
        return pedirLogin();
    }

    const separador = decodificado.indexOf(':');

    if (separador < 0) {
        return pedirLogin();
    }

    const email = decodificado.slice(0, separador).trim();
    const senha = decodificado.slice(separador + 1);

    if (!email || !senha) {
        return pedirLogin();
    }

    try {
        const resultado = await BD.query(
            `SELECT id_usuario, nome, email, senha, role
             FROM usuarios
             WHERE email = $1
             LIMIT 1`,
            [email]
        );

        const usuario = resultado.rows[0];

        if (!usuario) {
            return pedirLogin();
        }

        const senhaValida = await bcrypt.compare(senha, usuario.senha);

        if (!senhaValida) {
            return pedirLogin();
        }

        if (usuario.role !== 'admin') {
            return res
                .status(403)
                .send('Acesso permitido somente para administradores');
        }

        req.tokenSwagger = jwt.sign(
            {
                id_usuario: usuario.id_usuario,
                nome: usuario.nome,
                email: usuario.email,
                role: usuario.role
            },
            SECRET_KEY,
            { expiresIn: '1h' }
        );

        return next();

    } catch (error) {
        console.error(
            'Erro ao validar acesso ao Swagger:',
            error.code || '',
            error.message
        );

        if (res.headersSent) {
            return next(error);
        }

        return res.status(500).send(
            'Não foi possível validar o acesso ao Swagger. Verifique a conexão com o banco de dados.'
        );
    }
}
