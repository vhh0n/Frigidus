import { Router } from "express";
import { BD } from "../../db.js";
import { autenticarToken, apenasAdmin } from "../middleware/autenticacao.js";

const router = Router();


// 🟢 LISTAR TODAS AS LEITURAS
router.get('/leituras', autenticarToken, async (req, res) => {
    try {
        const comando = `
            SELECT * FROM leituras
            ORDER BY data_hora DESC
        `;

        const leituras = await BD.query(comando);

        if (leituras.rows.length === 0) {
            return res.status(404).json({
                message: 'Nenhuma leitura encontrada'
            });
        }

        return res.status(200).json(leituras.rows);

    } catch (error) {
        console.error('Erro ao listar leituras:', error);
        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


// 🟢 BUSCAR LEITURA POR ID
router.get('/leituras/:id_leitura', autenticarToken, async (req, res) => {
    const { id_leitura } = req.params;

    try {
        const resultado = await BD.query(
            `SELECT * FROM leituras WHERE id_leitura = $1`,
            [id_leitura]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                message: 'Leitura não encontrada'
            });
        }

        return res.status(200).json(resultado.rows[0]);

    } catch (error) {
        console.error('Erro ao buscar leitura:', error);
        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


// 🟢 CADASTRAR LEITURA
// 🟢 CADASTRAR LEITURA
router.post('/leituras', autenticarToken, async (req, res) => {
    const { id_ambiente, temperatura, umidade } = req.body;

    const camposFaltando = [];

    if (id_ambiente === undefined) camposFaltando.push("id_ambiente");
    if (temperatura === undefined) camposFaltando.push("temperatura");
    if (umidade === undefined) camposFaltando.push("umidade");

    if (camposFaltando.length > 0) {
        return res.status(400).json({
            message: "Campos obrigatórios faltando",
            fields: camposFaltando
        });
    }

    try {

        // 🔥 Verifica se o ambiente existe
        const ambiente = await BD.query(
            'SELECT id_ambiente FROM ambientes WHERE id_ambiente = $1 AND ativo = TRUE',
            [id_ambiente]
        );

        if (ambiente.rows.length === 0) {
            return res.status(404).json({
                message: 'Ambiente não encontrado'
            });
        }

        const resultado = await BD.query(
            `INSERT INTO leituras
            (id_ambiente, temperatura, umidade)
            VALUES ($1, $2, $3)
            RETURNING *`,
            [
                id_ambiente,
                temperatura,
                umidade
            ]
        );

        return res.status(201).json({
            message: 'Leitura cadastrada com sucesso',
            leitura: resultado.rows[0]
        });

    } catch (error) {
        console.error('Erro ao cadastrar leitura:', error);

        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


// 🟡 ATUALIZAR COMPLETO (PUT)
router.put('/leituras/:id_leitura', autenticarToken, apenasAdmin, async (req, res) => {
    const { id_leitura } = req.params;
    const { id_ambiente, temperatura, umidade } = req.body;

    try {
        const verificar = await BD.query(
            `SELECT * FROM leituras WHERE id_leitura = $1`,
            [id_leitura]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({
                message: 'Leitura não encontrada'
            });
        }

        await BD.query(
            `UPDATE leituras
             SET id_ambiente = $1,
                 temperatura = $2,
                 umidade = $3
             WHERE id_leitura = $4`,
            [id_ambiente, temperatura, umidade, id_leitura]
        );

        return res.status(200).json({
            message: 'Leitura atualizada com sucesso'
        });

    } catch (error) {
        console.error('Erro ao atualizar leitura:', error);
        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


// 🟡 ATUALIZAÇÃO PARCIAL (PATCH)
router.patch('/leituras/:id_leitura', autenticarToken, apenasAdmin, async (req, res) => {
    const { id_leitura } = req.params;
    const { id_ambiente, temperatura, umidade } = req.body;

    try {
        const verificar = await BD.query(
            `SELECT * FROM leituras WHERE id_leitura = $1`,
            [id_leitura]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({
                message: 'Leitura não encontrada'
            });
        }

        const campos = [];
        const valores = [];
        let contador = 1;

        if (id_ambiente !== undefined) {
            campos.push(`id_ambiente = $${contador}`);
            valores.push(id_ambiente);
            contador++;
        }

        if (temperatura !== undefined) {
            campos.push(`temperatura = $${contador}`);
            valores.push(temperatura);
            contador++;
        }

        if (umidade !== undefined) {
            campos.push(`umidade = $${contador}`);
            valores.push(umidade);
            contador++;
        }

        if (campos.length === 0) {
            return res.status(400).json({
                message: 'Nenhum campo enviado para atualização'
            });
        }

        valores.push(id_leitura);

        await BD.query(
            `UPDATE leituras
             SET ${campos.join(', ')}
             WHERE id_leitura = $${contador}`,
            valores
        );

        return res.status(200).json({
            message: 'Leitura atualizada com sucesso'
        });

    } catch (error) {
        console.error('Erro ao atualizar leitura:', error);
        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


// 🔴 DELETE LEITURA (CORRIGIDO)
router.delete('/leituras/:id_leitura', autenticarToken, apenasAdmin, async (req, res) => {
    const { id_leitura } = req.params;

    try {
        const resultado = await BD.query(
            `DELETE FROM leituras WHERE id_leitura = $1`,
            [id_leitura]
        );

        if (resultado.rowCount === 0) {
            return res.status(404).json({
                message: 'Leitura não encontrada'
            });
        }

        return res.status(200).json({
            message: 'Leitura removida com sucesso'
        });

    } catch (error) {
        console.error('Erro ao remover leitura:', error);
        return res.status(500).json({
            message: 'Erro interno do servidor'
        });
    }
});


export default router;