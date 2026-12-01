import { Router } from "express";
import { BD } from "../../db.js";
import { autenticarToken, apenasAdmin } from "../middleware/autenticacao.js";

const router = Router();


// ========================
// LISTAR AMBIENTES
// ========================
router.get('/ambientes/admin', autenticarToken, apenasAdmin, async (req, res) => {
    try {
        const ambientes = await BD.query(
            'SELECT * FROM ambientes ORDER BY ativo DESC, id_ambiente'
        );

        if (ambientes.rows.length === 0) {
            return res.status(404).json({
                message: 'Nenhum ambiente encontrado'
            });
        }

        return res.status(200).json(ambientes.rows);
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});

router.get('/ambientes', autenticarToken, async (req, res) => {
    try {
        const ambientes = await BD.query(
            'SELECT * FROM ambientes WHERE ativo = TRUE ORDER BY id_ambiente'
        );

        if (ambientes.rows.length === 0) {
            return res.status(404).json({
                message: 'Nenhum ambiente encontrado'
            });
        }

        return res.status(200).json(ambientes.rows);

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


// ========================
// CADASTRAR AMBIENTE
// ========================
router.post('/ambientes', autenticarToken, apenasAdmin, async (req, res) => {
    const { sala, temperatura_min, temperatura_max } = req.body;

    const camposFaltando = [];

    if (!sala) camposFaltando.push("sala");
    if (temperatura_min === undefined) camposFaltando.push("temperatura_min");
    if (temperatura_max === undefined) camposFaltando.push("temperatura_max");

    if (camposFaltando.length > 0) {
        return res.status(400).json({
            message: "Campos obrigatórios faltando",
            fields: camposFaltando
        });
    }

    try {
        // 🔥 VERIFICA DUPLICADO
        const existe = await BD.query(
            'SELECT id_ambiente FROM ambientes WHERE sala = $1',
            [sala]
        );

        if (existe.rows.length > 0) {
            return res.status(409).json({
                message: 'Já existe um ambiente com esta sala'
            });
        }

        await BD.query(
            `INSERT INTO ambientes (sala, temperatura_min, temperatura_max)
             VALUES ($1, $2, $3)`,
            [sala, temperatura_min, temperatura_max]
        );

        return res.status(201).json({
            message: 'Ambiente cadastrado com sucesso'
        });

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


// ========================
// ATUALIZAR AMBIENTE
// ========================
router.put('/ambientes/:id_ambiente', autenticarToken, apenasAdmin, async (req, res) => {
    const { id_ambiente } = req.params;
    const { sala, temperatura_min, temperatura_max } = req.body;

    const camposFaltando = [];

    if (!sala) camposFaltando.push("sala");
    if (temperatura_min === undefined) camposFaltando.push("temperatura_min");
    if (temperatura_max === undefined) camposFaltando.push("temperatura_max");

    if (camposFaltando.length > 0) {
        return res.status(400).json({
            message: "Campos obrigatórios faltando",
            fields: camposFaltando
        });
    }

    try {
        const verificar = await BD.query(
            'SELECT * FROM ambientes WHERE id_ambiente = $1',
            [id_ambiente]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({
                message: 'Ambiente não encontrado'
            });
        }

        // 🔥 VERIFICA DUPLICADO (EXCETO ELE MESMO)
        const existe = await BD.query(
            'SELECT id_ambiente FROM ambientes WHERE sala = $1 AND id_ambiente <> $2',
            [sala, id_ambiente]
        );

        if (existe.rows.length > 0) {
            return res.status(409).json({
                message: 'Já existe um ambiente com esta sala'
            });
        }

        await BD.query(
            `UPDATE ambientes 
             SET sala = $1,
                 temperatura_min = $2,
                 temperatura_max = $3
             WHERE id_ambiente = $4`,
            [sala, temperatura_min, temperatura_max, id_ambiente]
        );

        return res.status(200).json({
            message: 'Ambiente atualizado com sucesso'
        });

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


// ========================
// ATIVAR OU DESATIVAR AMBIENTE
// ========================
router.patch('/ambientes/:id_ambiente/status', autenticarToken, apenasAdmin, async (req, res) => {
    const { id_ambiente } = req.params;
    const { ativo } = req.body;

    if (typeof ativo !== 'boolean') {
        return res.status(400).json({
            message: 'O campo ativo deve ser booleano'
        });
    }

    try {
        const resultado = await BD.query(
            'UPDATE ambientes SET ativo = $1 WHERE id_ambiente = $2 RETURNING *',
            [ativo, id_ambiente]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                message: 'Ambiente não encontrado'
            });
        }

        return res.status(200).json({
            message: `Ambiente ${ativo ? 'ativado' : 'desativado'} com sucesso`,
            ambiente: resultado.rows[0]
        });

    } catch (error) {
        console.error('Erro ao alterar status do ambiente:', error);

        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});

export default router;