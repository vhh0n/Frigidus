
import express from 'express';
import cors from 'cors';

import { testarConexao } from './db.js';
import rotasAmbientes from './src/routes/rotasAmbientes.js';
import rotasLeituras from './src/routes/rotasLeituras.js';
import rotasUsuarios from './src/routes/rotasUsuarios.js';
import rotasFiltros from './src/routes/rotasFiltros.js';

import documentacao from './config/swagger.js';
import { swaggerSomenteAdmin } from './src/middleware/swaggerAdmin.js';

const app = express();
const porta = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Em desenvolvimento local, o Swagger não exige validação de administrador.
// Em produção, mantém a proteção existente.
const protegerSwagger =
    process.env.NODE_ENV === 'production'
        ? swaggerSomenteAdmin
        : (req, res, next) => next();

app.get('/swagger', protegerSwagger, (req, res) => {
    res.send(`<!DOCTYPE html>
<html>
<head>
    <title>API Frigidus</title>
    <meta charset="utf-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <link rel="stylesheet"
          href="https://unpkg.com/swagger-ui-dist/swagger-ui.css">
</head>
<body>
    <div id="swagger-ui"></div>

    <script src="https://unpkg.com/swagger-ui-dist/swagger-ui-bundle.js"></script>
    <script>
        const ui = SwaggerUIBundle({
            spec: ${JSON.stringify(documentacao)},
            dom_id: '#swagger-ui'
        });
    </script>
</body>
</html>`);
});

// Verifica a API sem exigir que o banco esteja conectado.
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'API Frigidus funcionando',
        swagger: '/swagger'
    });
});

// Teste explícito de conexão com o banco.
app.get('/teste-banco', async (req, res) => {
    try {
        await testarConexao();
        res.status(200).json({
            message: 'Conexão com o banco funcionando'
        });
    } catch (error) {
        console.error('Erro na conexão com o banco:', error.message);
        res.status(503).json({
            message: 'API acessível, mas o banco não está disponível'
        });
    }
});

// Rotas da API
app.use(rotasAmbientes);
app.use(rotasFiltros);
app.use(rotasLeituras);
app.use(rotasUsuarios);

app.listen(porta, '0.0.0.0', () => {
    console.log(`Servidor local: http://localhost:${porta}`);
    console.log(`Swagger: http://localhost:${porta}/swagger`);
});
