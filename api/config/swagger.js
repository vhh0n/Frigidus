const documentacao = {
    openapi: "3.0.3",
    info: {
        title: "API Frigidus",
        description: "API Frigidus para controle de ambientes e leituras de temperatura e umidade",
        version: "1.0.0"
    },
    servers: [
        {
            url: "http://localhost:3000",
            description: "Servidor Local"
        },
        {
            url: "https://frigidus-brown.vercel.app",
            description: "Servidor Vercel"
        }
    ],
    tags: [
        {
            name: "Usuários",
            description: "Operações relacionadas aos usuários (a maioria exige perfil admin)"
        },
        {
            name: "Autenticação",
            description: "Operações de autenticação"
        },
        {
            name: "Ambientes",
            description: "Operações relacionadas aos ambientes"
        },
        {
            name: "Leituras",
            description: "Operações relacionadas às leituras"
        }
    ],
    paths: {
        "/usuarios": {
            get: {
                tags: [
                    "Usuários"
                ],
                summary: "Listar todos os usuários (somente admin)",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    "200": {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        $ref: "#/components/schemas/Listar_Usuarios"
                                    }
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "403": {
                        description: "Acesso permitido somente para administradores",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ForbiddenResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Nenhum usuário encontrado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/NotFoundResponse"
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: [
                    "Usuários"
                ],
                summary: "Cadastrar novo usuário",
                description: "Recebe nome, email, senha para cadastrar novo usuário. O perfil (role) é sempre \"usuario\"; para virar admin use PUT /usuarios/{id}/admin",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    "201": {
                        description: "Usuário cadastrado com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/SucessoResponse"
                                }
                            }
                        }
                    },
                    "409": {
                        description: "E-mail já cadastrado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/EmailJaCadastrado"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno no servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                },
                security: []
            }
        },
        "/usuarios/{id_usuario}": {
            put: {
                tags: [
                    "Usuários"
                ],
                summary: "Atualizar todos os dados do usuário",
                description: "Atualiza todos os dados de um usuário existente, é necessário enviar todos os campos. Usuário comum só pode alterar o próprio perfil; admin pode alterar qualquer um",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuário a ser atualizado",
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Atualizar_Usuario"
                            },
                            example: {
                                nome: "Ricardo Santos",
                                email: "ricardo5@sesisp.com",
                                senha: "senhaAtualizada"
                            }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Usuário atualizado com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/SucessoResponse"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Requisição inválida",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/BadRequestResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "403": {
                        description: "Usuário comum tentando alterar outro perfil",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ForbiddenResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                example: {
                                    message: "Usuário não encontrado"
                                }
                            }
                        }
                    },
                    "409": {
                        description: "E-mail já cadastrado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/EmailJaCadastrado"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno do servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            },
            delete: {
                tags: [
                    "Usuários"
                ],
                summary: "Remover Usuário (somente admin)",
                description: "Remove usuário existente pelo ID",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuário a ser removido",
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                responses: {
                    "200": {
                        description: "Usuário removido com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/SucessoResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "403": {
                        description: "Acesso permitido somente para administradores",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ForbiddenResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                example: {
                                    message: "Usuário não encontrado"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno do servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            }
        },
        "/usuarios/quantidade": {
            get: {
                tags: [
                    "Usuários"
                ],
                summary: "Consultar quantidade de usuários",
                description: "Retorna a quantidade total de usuários cadastrados no sistema",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    "200": {
                        description: "Quantidade de usuários obtida com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        quantidade: {
                                            type: "integer",
                                            example: 10
                                        }
                                    }
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "403": {
                        description: "Acesso permitido somente para administradores",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ForbiddenResponse"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno do servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            }
        },
        "/usuarios/{id_usuario}/admin": {
            put: {
                tags: [
                    "Usuários"
                ],
                summary: "Transformar usuário em administrador",
                description: "Altera o perfil de um usuário normal para administrador",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuário que será transformado em administrador",
                        schema: {
                            type: "integer",
                            example: 2
                        }
                    }
                ],
                responses: {
                    "200": {
                        description: "Usuário transformado em administrador com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/SucessoResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "403": {
                        description: "Acesso permitido somente para administradores",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ForbiddenResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/NotFoundResponse"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno do servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            }
        },
        "/login": {
            post: {
                tags: [
                    "Autenticação"
                ],
                summary: "Realizar Login",
                description: "Autentica um usuario e retorna token e dados do usuário",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Login_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Login realizado com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Resposta_Login"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Email e senha são obrigatórios",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/BadRequestResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Credenciais inválidas",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno do servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            }
        },
        "/ambientes/admin": {
            get: {
                tags: [
                    "Ambientes"
                ],
                summary: "Listar todos os ambientes, incluindo inativos (somente admin)",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    "200": {
                        description: "Dados obtidos com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        $ref: "#/components/schemas/Listar_Ambiente"
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        "/ambientes": {
            get: {
                tags: [
                    "Ambientes"
                ],
                summary: "Listar ambientes ativos",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    "200": {
                        description: "Dados obtidos com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        $ref: "#/components/schemas/Listar_Ambiente"
                                    }
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Requisição inválida",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/BadRequestResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Ambiente não encontrado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/NotFoundResponse2"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno no servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: [
                    "Ambientes"
                ],
                summary: "Cadastrar ambiente (somente admin)",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Ambiente"
                            }
                        }
                    }
                },
                responses: {
                    "201": {
                        description: "Ambiente cadastrado com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/SucessoResponse"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Requisição inválida",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/BadRequestResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "403": {
                        description: "Acesso permitido somente para administradores",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ForbiddenResponse"
                                }
                            }
                        }
                    },
                    "409": {
                        description: "Ambiente já cadastrado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/AmbienteJaCadastrado"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno no servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            }
        },
        "/ambientes/{id_ambiente}": {
            put: {
                tags: [
                    "Ambientes"
                ],
                summary: "Atualizar ambiente (somente admin)",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_ambiente",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Ambiente"
                            }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Ambiente atualizado com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/SucessoResponse"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Dados inválidos",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/BadRequestResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "403": {
                        description: "Acesso permitido somente para administradores",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ForbiddenResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Ambiente não encontrado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/NotFoundResponse2"
                                }
                            }
                        }
                    },
                    "409": {
                        description: "Ambiente já cadastrado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/AmbienteJaCadastrado"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno no servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            },
        },
        "/ambientes/{id_ambiente}/status": {
            patch: {
                tags: [
                    "Ambientes"
                ],
                summary: "Ativar ou desativar ambiente (somente admin)",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_ambiente",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                required: ["ativo"],
                                properties: {
                                    ativo: {
                                        type: "boolean",
                                        example: false
                                    }
                                }
                            }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Status do ambiente atualizado"
                    },
                    "400": {
                        description: "O campo ativo deve ser booleano"
                    },
                    "401": {
                        description: "Token inválido ou não informado"
                    },
                    "403": {
                        description: "Acesso permitido somente para administradores"
                    },
                    "404": {
                        description: "Ambiente não encontrado"
                    }
                }
            }
        },
        "/leituras": {
            get: {
                tags: [
                    "Leituras"
                ],
                summary: "Listar leituras",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    "200": {
                        description: "Dados obtidos com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        $ref: "#/components/schemas/Listar_Leitura"
                                    }
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Requisição inválida",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/BadRequestResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Nenhuma leitura encontrada",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/NotFoundResponse3"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno no servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: [
                    "Leituras"
                ],
                summary: "Cadastrar leitura",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Leitura"
                            }
                        }
                    }
                },
                responses: {
                    "201": {
                        description: "Leitura cadastrada com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/SucessoResponse"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Dados inválidos",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/BadRequestResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "ID do ambiente não encontrado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/IdAmbienteNaoEncontrado"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno no servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            }
        },
        "/leituras/{id_leitura}": {
            put: {
                tags: [
                    "Leituras"
                ],
                summary: "Atualizar leitura (somente admin)",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_leitura",
                        in: "path",
                        required: true,
                        description: "ID da leitura a ser atualizada",
                        schema: {
                            type: "integer",
                            example: 4
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Leitura"
                            }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Leitura atualizada com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/SucessoResponse"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Dados inválidos",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/BadRequestResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "403": {
                        description: "Acesso permitido somente para administradores",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ForbiddenResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Leitura não encontrada",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/NotFoundResponse3"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno no servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            },
            delete: {
                tags: [
                    "Leituras"
                ],
                summary: "Excluir leitura (somente admin)",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                parameters: [
                    {
                        name: "id_leitura",
                        in: "path",
                        required: true,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    }
                ],
                responses: {
                    "200": {
                        description: "Leitura excluída com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/SucessoResponse"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Requisição inválida",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/BadRequestResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "403": {
                        description: "Acesso permitido somente para administradores",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/ForbiddenResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Leitura não encontrada",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/NotFoundResponse3"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno no servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            }
        },
        "/leituras/filtro": {
            get: {
                tags: [
                    "Leituras"
                ],
                summary: "Filtrar leituras",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                description: "Permite filtrar leituras por ambiente, período, temperatura e umidade",
                parameters: [
                    {
                        name: "id_ambiente",
                        in: "query",
                        required: false,
                        schema: {
                            type: "integer",
                            example: 1
                        }
                    },
                    {
                        name: "data_inicio",
                        in: "query",
                        required: false,
                        schema: {
                            type: "string",
                            format: "date-time",
                            example: "2026-06-01T00:00:00"
                        }
                    },
                    {
                        name: "data_fim",
                        in: "query",
                        required: false,
                        schema: {
                            type: "string",
                            format: "date-time",
                            example: "2026-06-30T23:59:59"
                        }
                    },
                    {
                        name: "temp_min",
                        in: "query",
                        required: false,
                        schema: {
                            type: "number",
                            example: 18
                        }
                    },
                    {
                        name: "temp_max",
                        in: "query",
                        required: false,
                        schema: {
                            type: "number",
                            example: 25
                        }
                    },
                    {
                        name: "umidade_min",
                        in: "query",
                        required: false,
                        schema: {
                            type: "number",
                            example: 40
                        }
                    },
                    {
                        name: "umidade_max",
                        in: "query",
                        required: false,
                        schema: {
                            type: "number",
                            example: 80
                        }
                    }
                ],
                responses: {
                    "200": {
                        description: "Leituras filtradas com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        $ref: "#/components/schemas/Listar_Leitura"
                                    }
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Parâmetros inválidos",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/BadRequestResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Nenhuma leitura encontrada",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/NotFoundResponse3"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno no servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            }
        },
        "/leituras/media": {
            get: {
                tags: [
                    "Leituras"
                ],
                summary: "Média das leituras por ambiente",
                description: "Calcula média de temperatura e umidade agrupadas por ambiente",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    "200": {
                        description: "Médias calculadas com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        $ref: "#/components/schemas/Media_Leitura"
                                    }
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Requisição inválida",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/BadRequestResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Nenhuma leitura encontrada para cálculo",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/NotFoundResponse3"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno no servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            }
        },
        "/leituras/recentes": {
            get: {
                tags: [
                    "Leituras"
                ],
                summary: "Últimas leituras",
                description: "Retorna as 10 leituras mais recentes",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    "200": {
                        description: "Leituras obtidas com sucesso",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        $ref: "#/components/schemas/Listar_Leitura"
                                    }
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Requisição inválida",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/BadRequestResponse"
                                }
                            }
                        }
                    },
                    "401": {
                        description: "Token inválido ou não informado",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/UnauthorizedResponse"
                                }
                            }
                        }
                    },
                    "404": {
                        description: "Nenhuma leitura recente encontrada",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/NotFoundResponse3"
                                }
                            }
                        }
                    },
                    "500": {
                        description: "Erro interno no servidor",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/InternalServerErrorResponse"
                                }
                            }
                        }
                    }
                }
            }
        }
    },
    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT",
                description: "Insira o token JWT obtido no login para autenticação"
            }
        },
        schemas: {
            Listar_Usuarios: {
                type: "object",
                properties: {
                    id_usuario: {
                        type: "integer",
                        example: 1
                    },
                    nome: {
                        type: "string",
                        example: "Isac"
                    },
                    email: {
                        type: "string",
                        example: "isac@gmail.com"
                    },
                    role: {
                        type: "string",
                        enum: [
                            "admin",
                            "usuario"
                        ],
                        example: "usuario"
                    }
                }
            },
            Cadastrar_Usuario: {
                type: "object",
                required: [
                    "nome",
                    "email",
                    "senha"
                ],
                properties: {
                    nome: {
                        type: "string",
                        example: "Isac"
                    },
                    email: {
                        type: "string",
                        example: "isac@gmail.com"
                    },
                    senha: {
                        type: "string",
                        example: "123456"
                    }
                }
            },
            AmbienteJaCadastrado: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Já existe um ambiente com esta sala"
                    }
                }
            },
            Atualizar_Usuario: {
                type: "object",
                properties: {
                    nome: {
                        type: "string",
                        example: "Isac"
                    },
                    email: {
                        type: "string",
                        example: "isac@gmail.com"
                    },
                    senha: {
                        type: "string",
                        example: "123456"
                    }
                }
            },
            Listar_Ambiente: {
                type: "object",
                properties: {
                    id_ambiente: {
                        type: "integer",
                        example: 1
                    },
                    sala: {
                        type: "string",
                        example: "Produção"
                    },
                    temperatura_min: {
                        type: "number",
                        example: 18
                    },
                    temperatura_max: {
                        type: "number",
                        example: 25
                    },
                    ativo: {
                        type: "boolean",
                        example: true
                    }
                }
            },
            Cadastrar_Ambiente: {
                type: "object",
                properties: {
                    sala: {
                        type: "string",
                        example: "Produção"
                    },
                    temperatura_min: {
                        type: "number",
                        example: 18
                    },
                    temperatura_max: {
                        type: "number",
                        example: 25
                    }
                }
            },
            Listar_Leitura: {
                type: "object",
                properties: {
                    id_leitura: {
                        type: "integer",
                        example: 1
                    },
                    id_ambiente: {
                        type: "integer",
                        example: 1
                    },
                    temperatura: {
                        type: "number",
                        example: 24.5
                    },
                    umidade: {
                        type: "number",
                        example: 60
                    },
                    data_hora: {
                        type: "string",
                        format: "date-time",
                        example: "2026-06-08T14:30:00"
                    }
                }
            },
            Cadastrar_Leitura: {
                type: "object",
                required: [
                    "id_ambiente",
                    "temperatura",
                    "umidade"
                ],
                properties: {
                    id_ambiente: {
                        type: "integer",
                        example: 2
                    },
                    temperatura: {
                        type: "number",
                        example: 24.5
                    },
                    umidade: {
                        type: "number",
                        example: 60
                    }
                }
            },
            Login_Usuario: {
                type: "object",
                required: [
                    "email",
                    "senha"
                ],
                properties: {
                    email: {
                        type: "string",
                        example: "isac@gmail.com"
                    },
                    senha: {
                        type: "string",
                        example: "123456"
                    }
                }
            },
            SucessoResponse: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Operação realizada com sucesso"
                    }
                }
            },
            BadRequestResponse: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Dados inválidos"
                    }
                }
            },
            UnauthorizedResponse: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Token inválido ou não informado"
                    }
                }
            },
            ForbiddenResponse: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Acesso permitido somente para administradores"
                    }
                }
            },
            NotFoundResponse: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Usuário não encontrado"
                    }
                }
            },
            NotFoundResponse2: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Ambiente não encontrado"
                    }
                }
            },
            NotFoundResponse3: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Leitura não encontrada"
                    }
                }
            },
            InternalServerErrorResponse: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Erro interno do servidor"
                    }
                }
            },
            IdAmbienteNaoEncontrado: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Ambiente não encontrado"
                    }
                }
            },
            Media_Leitura: {
                type: "object",
                properties: {
                    ambiente: {
                        type: "string",
                        example: "Sala"
                    },
                    temperaturaMedia: {
                        type: "number",
                        example: 24.5
                    },
                    umidadeMedia: {
                        type: "number",
                        example: 60
                    }
                }
            },
            EmailJaCadastrado: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "E-mail já cadastrado"
                    }
                }
            },
            Resposta_Login: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Login realizado com sucesso"
                    },
                    token: {
                        type: "string",
                        example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                    },
                    usuario: {
                        type: "object",
                        properties: {
                            id_usuario: {
                                type: "integer",
                                example: 1
                            },
                            nome: {
                                type: "string",
                                example: "Isac"
                            },
                            email: {
                                type: "string",
                                example: "isac@gmail.com"
                            },
                            role: {
                                type: "string",
                                enum: [
                                    "admin",
                                    "usuario"
                                ],
                                example: "usuario"
                            }
                        }
                    }
                }
            },
            UsuarioNaoEncontrado: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Usuário não encontrado"
                    }
                }
            },
            UsuarioAtualizado: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Usuário atualizado com sucesso"
                    }
                }
            },
            UsuarioExcluido: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Usuário excluído com sucesso"
                    }
                }
            },
            AmbienteCadastrado: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Ambiente cadastrado com sucesso"
                    }
                }
            },
            LeituraCadastrada: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Leitura cadastrada com sucesso"
                    }
                }
            },
            LeituraAtualizada: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Leitura atualizada com sucesso"
                    }
                }
            },
            LeituraExcluida: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Leitura excluída com sucesso"
                    }
                }
            },
            AmbienteAtualizado: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Ambiente atualizado com sucesso"
                    }
                }
            },
            AmbienteExcluido: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Ambiente excluído com sucesso"
                    }
                }
            },
            Listar_Quantidade_Usuarios: {
                type: "object",
                properties: {
                    quantidade: {
                        type: "integer",
                        example: 10
                    }
                }
            },
            Promover_Usuario: {
                type: "object",
                properties: {
                    message: {
                        type: "string",
                        example: "Usuário promovido a administrador com sucesso"
                    }
                }
            }
        }
    }
};

export default documentacao;
