import jwt from 'jsonwebtoken';

// Em produção (Vercel) defina a variável de ambiente JWT_SECRET
export const SECRET_KEY = process.env.JWT_SECRET || 'sua_chave_secreta';


// ==========================================
// VERIFICAR TOKEN
// ==========================================

export function autenticarToken(req, res, next) {

    const cabecalho = req.headers['authorization'];

    if (!cabecalho) {
        return res.status(401).json({
            message: 'Token inválido ou não informado'
        });
    }

    // Authorization: Bearer TOKEN
    const partes = cabecalho.split(' ');

    if (partes.length !== 2 || partes[0] !== 'Bearer') {
        return res.status(401).json({
            message: 'Token inválido ou não informado'
        });
    }

    jwt.verify(partes[1], SECRET_KEY, (error, usuario) => {

        if (error) {
            return res.status(401).json({
                message: 'Token inválido ou não informado'
            });
        }

        req.usuario = usuario;
        next();
    });
}


// ==========================================
// SOMENTE ADMINISTRADOR
// ==========================================

export function apenasAdmin(req, res, next) {

    if (!req.usuario) {
        return res.status(401).json({
            message: 'Token inválido ou não informado'
        });
    }

    if (req.usuario.role !== 'admin') {
        return res.status(403).json({
            message: 'Acesso permitido somente para administradores'
        });
    }

    next();
}


// ==========================================
// ADMIN OU O PRÓPRIO USUÁRIO
// (usado em PUT /usuarios/:id_usuario)
// ==========================================

export function adminOuProprioUsuario(req, res, next) {

    const ehAdmin = req.usuario?.role === 'admin';
    const ehProprio = String(req.usuario?.id_usuario) === String(req.params.id_usuario);

    if (!ehAdmin && !ehProprio) {
        return res.status(403).json({
            message: 'Você só pode alterar o seu próprio perfil'
        });
    }

    next();
}
