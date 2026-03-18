# Agenda API

API REST de agenda de contatos desenvolvida com Node.js, Express, Sequelize e SQLite.

## Requisitos

- [Node.js](https://nodejs.org/) v18+
- npm

## Instalação

```bash
npm install
```

## Executar

```bash
# Produção
npm start

# Desenvolvimento (hot-reload)
npm run dev
```

O servidor sobe em `http://localhost:3000`.  
O banco de dados `db/app.db` é criado automaticamente na primeira execução.

---

## Endpoints

### Listar todos os contatos

```
GET /contatos
```

**Resposta 200:**
```json
[
  {
    "id": 1,
    "nome": "João Silva",
    "idade": 25,
    "empresa": "Tech Co",
    "email": "joao@email.com",
    "createdAt": "2026-03-18T00:00:00.000Z",
    "updatedAt": "2026-03-18T00:00:00.000Z"
  }
]
```

---

### Buscar contato por ID

```
GET /contatos/:id
```

**Resposta 200:**
```json
{
  "id": 1,
  "nome": "João Silva",
  "idade": 25,
  "empresa": "Tech Co",
  "email": "joao@email.com",
  "createdAt": "2026-03-18T00:00:00.000Z",
  "updatedAt": "2026-03-18T00:00:00.000Z"
}
```

**Resposta 404:**
```json
{ "erro": "Contato não encontrado" }
```

---

### Criar contato

```
POST /contatos
Content-Type: application/json
```

**Body:**
```json
{
  "nome": "João Silva",
  "idade": 25,
  "empresa": "Tech Co",
  "email": "joao@email.com"
}
```

**Resposta 201:**
```json
{
  "id": 1,
  "nome": "João Silva",
  "idade": 25,
  "empresa": "Tech Co",
  "email": "joao@email.com",
  "createdAt": "2026-03-18T00:00:00.000Z",
  "updatedAt": "2026-03-18T00:00:00.000Z"
}
```

---

### Atualizar contato

```
PUT /contatos/:id
Content-Type: application/json
```

**Body:**
```json
{
  "nome": "João Atualizado",
  "idade": 26,
  "empresa": "Nova Empresa",
  "email": "joao.novo@email.com"
}
```

**Resposta 200:** retorna o contato atualizado.  
**Resposta 404:** `{ "erro": "Contato não encontrado" }`

---

### Deletar contato

```
DELETE /contatos/:id
```

**Resposta 204:** sem conteúdo.  
**Resposta 404:** `{ "erro": "Contato não encontrado" }`

---

## Testando com Postman

1. Importe o arquivo `agenda-api.postman_collection.json` no Postman (**Import → selecionar o arquivo**)
2. Com o servidor rodando, execute as requisições da collection na ordem sugerida:
   - **Criar contato** → anote o `id` retornado
   - **Listar todos** → confirme que o contato aparece
   - **Buscar por ID** → substitua `:id` pelo valor anotado
   - **Atualizar** → altere os dados e envie
   - **Deletar** → remove o contato

## Testando com curl

```bash
# Criar
curl -X POST http://localhost:3000/contatos \
  -H "Content-Type: application/json" \
  -d '{"nome":"João Silva","idade":25,"empresa":"Tech Co","email":"joao@email.com"}'

# Listar
curl http://localhost:3000/contatos

# Buscar por ID
curl http://localhost:3000/contatos/1

# Atualizar
curl -X PUT http://localhost:3000/contatos/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"João Atualizado","idade":26,"empresa":"Nova Empresa","email":"joao.novo@email.com"}'

# Deletar
curl -X DELETE http://localhost:3000/contatos/1
```

## Estrutura do Projeto

```
agenda-api/
├── db/
│   └── connection.js          # Configuração da conexão com SQLite
├── models/
│   └── Contato.js             # Model Sequelize da tabela contatos
├── routes/
│   └── contatos.js            # Rotas CRUD
├── app.js                     # Entrada da aplicação
├── agenda-api.postman_collection.json
├── .gitignore
└── package.json
```
