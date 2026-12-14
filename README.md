# Barbearia 2026

Sistema de gerenciamento para barbearia composto por API (`backend`), aplicação web (`frontend`) e página institucional (`landing-page`).

---

## Pré-requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (com Docker Compose)
- [Node.js](https://nodejs.org/) (para executar o backend e frontends)

---

## Configuração do Banco de Dados (PostgreSQL + Docker)

O banco de dados PostgreSQL é configurado pelo arquivo `docker-compose.yml` na raiz do projeto e inicializado automaticamente com o schema definido em `backend/src/database/db.sql`.

### Informações padrão de conexão

| Parâmetro  | Valor padrão | Variável de ambiente |
| ---------- | ------------ | -------------------- |
| Host       | `localhost`  | `PGHOST`             |
| Porta      | `5434`       | `PGPORT`             |
| Usuário    | `postgres`   | `PGUSER`             |
| Senha      | `postgres`   | `PGPASSWORD`         |
| Banco      | `barbearia`  | `PGDATABASE`         |
| Container  | `barbearia_postgres` | —            |
| Imagem     | `postgres:16-alpine` | —            |

---

## Tutorial passo a passo

### 1. Configurar o `.env` do backend

Copie o arquivo de exemplo `backend/.env.example` para `backend/.env` (caso ainda não exista) e preencha as variáveis para corresponder ao container Docker:

```env
PGHOST=localhost
PGPORT=5434
PGUSER=postgres
PGPASSWORD=postgres
PGDATABASE=barbearia

BCRYPT_SALTS=10
JWT_SECRET=sua_chave_secreta_aqui
```

> A porta padrão no host foi configurada como `5434` (mapeada para a `5432` do container) para evitar conflito com instalações locais do PostgreSQL no Windows (como nas portas `5432` ou `5433`).

> O arquivo `backend/src/database/connection.ts` carrega o `.env` via `dotenv/config` e o driver `pg` utiliza automaticamente as variáveis `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD` e `PGDATABASE`.

---

### 2. Iniciar o Docker Desktop

Certifique-se de que o **Docker Desktop** esteja aberto e com o motor em execução antes de rodar os comandos abaixo.

---

### 3. Subir o banco de dados

Na raiz do projeto (`barbearia_2026`), execute:

```bash
docker-compose up -d
```

Na primeira execução, o PostgreSQL irá:
1. Criar o banco `barbearia`.
2. Executar `backend/src/database/db.sql` (montado em `/docker-entrypoint-initdb.d/01-db.sql`).
3. Habilitar a extensão `uuid-ossp` e criar todas as tabelas automaticamente.

---

### 4. Verificar se o banco e as tabelas estão funcionando

Verifique o status do container (aguarde ficar como `healthy`):

```bash
docker-compose ps
```

Liste as tabelas criadas dentro do container:

```bash
docker exec -it barbearia_postgres psql -U postgres -d barbearia -c "\dt"
```

As seguintes tabelas devem aparecer:
- `usuarios`
- `servicos`
- `horarios`
- `agendamentos`
- `agendamento_servicos`
- `produtos`
- `vendas`
- `venda_itens`
- `planos`
- `assinaturas`
- `beneficios_aniversario`

---

### 5. Rodar o backend

Em um terminal, acesse a pasta `backend` e inicie a API:

```bash
cd backend
npm install
npm run dev
```

A API será iniciada por padrão em `http://localhost:3000`.

---

### 6. Rodar o frontend e a landing page

Cada um em um terminal:

```bash
cd frontend
npm install
npm run dev
```

```bash
cd landing-page
npm install
npm run dev
```

| Aplicação    | Endereço                |
| ------------ | ----------------------- |
| Frontend     | `http://localhost:5173` |
| Landing page | `http://localhost:5174` |

O botão **Entrar** da landing page leva para a tela de login do frontend. Para apontar para outro endereço (por exemplo, em produção), copie `landing-page/.env.example` para `landing-page/.env` e altere `VITE_APP_URL` antes do build.

---

## Comandos úteis do Docker

- **Ver logs do banco:**
  ```bash
  docker-compose logs -f db
  ```
- **Abrir terminal interativo do PostgreSQL (`psql`):**
  ```bash
  docker exec -it barbearia_postgres psql -U postgres -d barbearia
  ```
- **Parar o banco mantendo os dados salvos (volume `postgres_data`):**
  ```bash
  docker-compose down
  ```
- **Resetar o banco do zero (apaga os dados e reexecuta o `db.sql`):**
  ```bash
  docker-compose down -v
  docker-compose up -d
  ```

> **Importante:** O script `db.sql` só é executado automaticamente quando o volume `postgres_data` é criado pela primeira vez. Se você alterar o `db.sql` depois de já ter subido o container, execute `docker-compose down -v` seguido de `docker-compose up -d` para recriar as tabelas (isso apagará os dados locais do volume).


admin@forja.com
admin123

---

## Backup automático do banco

O `docker-compose up -d` também sobe o serviço `backup`, que gera um dump compactado do banco na pasta `backups/` (fora do git) assim que inicia e depois uma vez a cada 24h. Arquivos com mais de 7 dias são apagados.

Para mudar o intervalo ou a retenção, defina no `.env` da raiz:

```env
BACKUP_INTERVAL_SECONDS=86400
BACKUP_RETENTION_DAYS=7
```

- **Ver os logs do backup:**
  ```bash
  docker-compose logs -f backup
  ```
- **Restaurar um backup:**
  ```bash
  gunzip -c backups/<arquivo>.sql.gz | docker exec -i barbearia_postgres psql -U postgres -d barbearia
  ```
