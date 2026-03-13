# Sistema de Academia - Backend

Projeto desenvolvido para a disciplina de Desenvolvimento Backend.

## Objetivo

Desenvolver o backend de uma aplicação web com:

- validação de dados
- relacionamento entre entidades
- autenticação com JWT
- interface RESTful
- interface GraphQL

## Tecnologias utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- GraphQL
- express-graphql

## Funcionalidades implementadas

- Cadastro e autenticação de usuários
- Controle de acesso por roles
- Cadastro de alunos
- Cadastro de planos
- Matrículas
- Treinos
- Exercícios
- Pagamentos
- API REST
- API GraphQL

## Estrutura do projeto

```bash
src/
  config/
  controllers/
  middleware/
  models/
  routes/
  graphqlSchema.js
  server.js

# Como executar o projeto

## 1. Instalar dependências
npm install


---

## 2. Criar arquivo `.env`
Crie um arquivo `.env` na raiz do projeto:
PORT=3000
MONGO_URI=sua_string_do_mongodb
JWT_SECRET=seu_segredo

---

## 3. Executar o servidor
npm run dev
Servidor rodará em:
http://localhost:3000
GraphQL:
http://localhost:3000/graphql


---

# Exemplos de Queries GraphQL

## Listar alunos

```graphql
{
  alunos {
    nome
    email
    telefone
  }
}

## Listar Planos
{
  treinos {
    titulo
    descricao
    objetivo
  }
}

## Listar Treinos 
{
  treinos {
    titulo
    descricao
    objetivo
  }
}

## Listar Pagamentos
{
  pagamentos {
    valor
    status
    metodo
  }
}

## EXEMPLOS DE MUTATIONS 
## Criar Alunos: 
mutation {
  criarAluno(
    nome: "Carlos"
    email: "carlos@email.com"
    telefone: "83999999999"
    dataNascimento: "2000-05-10"
  ) {
    nome
    email
  }
}

## Criar Planos: 
mutation {
  criarPlano(
    nome: "Plano Mensal"
    descricao: "Acesso livre por 1 mês"
    valor: 99.9
    duracaoMeses: 1
    ativo: true
  ) {
    nome
    valor
  }
}

## Criar Treinos:
mutation {
  criarTreino(
    titulo: "Treino de Peito"
    descricao: "Supino e crucifixo"
    objetivo: "Hipertrofia"
    alunoId: "ID_DO_ALUNO"
    instrutorId: "ID_DO_INSTRUTOR"
  ) {
    titulo
    descricao
  }
}

## Criar Pagamentos: 
mutation {
  criarPagamento(
    matriculaId: "ID_DA_MATRICULA"
    valor: 99.9
    dataPagamento: "2026-03-12"
    status: "pago"
    metodo: "pix"
  ) {
    valor
    status
  }
}

