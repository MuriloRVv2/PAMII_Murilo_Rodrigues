# Cadastro API

API REST de cadastro em geral (registro, login e gerenciamento de usuários) construída com Express.js.

## Funcionalidades

- Cadastro de usuário com validação de campos (`express-validator`)
- Hash de senha com `bcryptjs` (nunca armazena senha em texto puro)
- Login com autenticação via JWT
- Rotas protegidas por token (listar, buscar, atualizar e remover usuários)
- Tratamento centralizado de erros
- Persistência real em **PostgreSQL** (via `pg`)

## Instalação

```bash
npm install
cp .env.example .env
```

Edite o `.env` e defina um `JWT_SECRET` forte e os dados de conexão do Postgres.

### Configurando o PostgreSQL

Você precisa de um Postgres rodando (local ou em algum serviço gerenciado como
Neon, Supabase, Railway ou Render).

**Opção A — Postgres local instalado na máquina:**
```bash
# cria o banco (rode dentro do psql ou via linha de comando, ajustando o usuário)
createdb cadastro_api
```
No `.env`, preencha `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`.

**Opção B — Postgres via Docker (mais simples se você tem Docker instalado):**
```bash
docker run --name cadastro-postgres -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=cadastro_api -p 5432:5432 -d postgres:16
```
Os valores padrão do `.env.example` já batem com esse comando.

**Opção C — Serviço gerenciado (Neon, Supabase etc.):**
Copie a *connection string* fornecida pelo serviço e cole em `DATABASE_URL`
no `.env` (ela tem prioridade sobre as variáveis `PG*`). Normalmente esses
serviços exigem SSL — nesse caso defina também `PGSSL=true`.

### Criando a tabela

Depois de configurar o `.env`, rode a migração (cria a tabela `users` caso
ainda não exista):

```bash
npm run migrate
```

## Rodando

```bash
npm run dev   # com nodemon
# ou
npm start
```

Servidor sobe em `http://localhost:3000` por padrão.

## Rotas

### Autenticação

| Método | Rota                | Descrição            | Body                                |
|--------|----------------------|-----------------------|--------------------------------------|
| POST   | `/api/auth/register` | Cadastra novo usuário | `{ "name", "email", "password" }`    |
| POST   | `/api/auth/login`    | Autentica e retorna token | `{ "email", "password" }`        |

**Exemplo de cadastro:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Murilo","email":"murilo@email.com","password":"123456"}'
```

**Exemplo de login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"murilo@email.com","password":"123456"}'
```

### Usuários (requer header `Authorization: Bearer <token>`)

| Método | Rota              | Descrição              |
|--------|--------------------|--------------------------|
| GET    | `/api/users`       | Lista todos os usuários |
| GET    | `/api/users/:id`   | Busca usuário por ID    |
| PUT    | `/api/users/:id`   | Atualiza nome/email     |
| DELETE | `/api/users/:id`   | Remove usuário          |

**Exemplo:**
```bash
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

## Estrutura do projeto

```
cadastro-api/
├── server.js
├── package.json
├── .env.example
└── src/
    ├── config/
    │   ├── db.js         # pool de conexão com o Postgres
    │   ├── migrate.js    # script que aplica o schema.sql
    │   └── schema.sql    # definição da tabela users
    ├── controllers/
    │   ├── authController.js
    │   └── userController.js
    ├── middleware/
    │   ├── auth.js
    │   ├── errorHandler.js
    │   └── validate.js
    ├── models/
    │   └── User.js        # consultas SQL (findAll, create, update, remove...)
    └── routes/
        ├── authRoutes.js
        └── userRoutes.js
```

## Próximos passos sugeridos

- Adicionar recuperação de senha (envio de e-mail)
- Adicionar refresh token
- Adicionar testes automatizados (Jest + Supertest)
- Usar uma ferramenta de migração versionada (ex.: `node-pg-migrate`) conforme o projeto crescer
