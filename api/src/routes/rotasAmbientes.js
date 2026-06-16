import { Router } from "express";
import { BD } from "../../db.js";
import { autenticarToken } from "../middleware/autenticacao.js";

const router = Router();


// ========================
// LISTAR AMBIENTES
// ========================
router.get('/ambientes', autenticarToken, async (req, res) => {
    try {
        const ambientes = await BD.query('SELECT * FROM ambientes');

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
router.post('/ambientes', autenticarToken, async (req, res) => {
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
router.put('/ambientes/:id_ambiente', autenticarToken, async (req, res) => {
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
// DELETAR AMBIENTE
// ========================
router.delete('/ambientes/:id_ambiente', autenticarToken, async (req, res) => {
    const { id_ambiente } = req.params;

    try {
        const resultado = await BD.query(
            'DELETE FROM ambientes WHERE id_ambiente = $1 RETURNING *',
            [id_ambiente]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                message: 'Ambiente não encontrado'
            });
        }

        return res.status(200).json({
            message: 'Ambiente removido com sucesso',
            ambiente: resultado.rows[0]
        });

    } catch (error) {

        if (error.code === '23503') {
            return res.status(400).json({
                message: 'Existem leituras vinculadas a este ambiente'
            });
        }

        console.error('Erro ao deletar ambiente:', error);

        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});

export default router;