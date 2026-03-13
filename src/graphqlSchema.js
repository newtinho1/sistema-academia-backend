const { buildSchema } = require("graphql");

const Aluno = require("./models/Aluno");
const Treino = require("./models/Treino");
const Plano = require("./models/Plano");
const Pagamento = require("./models/Pagamento");
const Matricula = require("./models/Matricula");

const schema = buildSchema(`

type Aluno {
  id: ID
  nome: String
  email: String
  telefone: String
  dataNascimento: String
}

type Treino {
  id: ID
  titulo: String
  descricao: String
  objetivo: String
  alunoId: String
  instrutorId: String
}

type Plano {
  id: ID
  nome: String
  descricao: String
  valor: Float
  duracaoMeses: Int
  ativo: Boolean
}

type Pagamento {
  id: ID
  alunoId: String
  matriculaId: String
  valor: Float
  dataPagamento: String
  status: String
  metodo: String
}

type Query {
  alunos: [Aluno]
  treinos: [Treino]
  planos: [Plano]
  pagamentos: [Pagamento]
}

type Mutation {
  criarAluno(
    nome: String!
    email: String!
    telefone: String!
    dataNascimento: String!
  ): Aluno

  criarTreino(
    titulo: String!
    descricao: String!
    objetivo: String!
    alunoId: String!
    instrutorId: String!
  ): Treino

  criarPlano(
    nome: String!
    descricao: String!
    valor: Float!
    duracaoMeses: Int!
    ativo: Boolean
  ): Plano

  criarPagamento(
    matriculaId: String!
    valor: Float!
    dataPagamento: String!
    status: String
    metodo: String!
  ): Pagamento
}

`);

const root = {
  alunos: async () => {
    return await Aluno.find();
  },

  treinos: async () => {
    return await Treino.find();
  },

  planos: async () => {
    return await Plano.find();
  },

  pagamentos: async () => {
    return await Pagamento.find();
  },

  criarAluno: async ({ nome, email, telefone, dataNascimento }) => {
    const aluno = new Aluno({
      nome,
      email,
      telefone,
      dataNascimento
    });

    return await aluno.save();
  },

  criarTreino: async ({ titulo, descricao, objetivo, alunoId, instrutorId }) => {
    const treino = new Treino({
      titulo,
      descricao,
      objetivo,
      alunoId,
      instrutorId
    });

    return await treino.save();
  },

  criarPlano: async ({ nome, descricao, valor, duracaoMeses, ativo }) => {
    const plano = new Plano({
      nome,
      descricao,
      valor,
      duracaoMeses,
      ativo: ativo !== undefined ? ativo : true
    });

    return await plano.save();
  },

  criarPagamento: async ({ matriculaId, valor, dataPagamento, status, metodo }) => {
    const matricula = await Matricula.findById(matriculaId);

    if (!matricula) {
      throw new Error("Matrícula não encontrada");
    }

    const pagamento = new Pagamento({
      alunoId: matricula.alunoId,
      matriculaId,
      valor,
      dataPagamento,
      status: status || "pendente",
      metodo
    });

    return await pagamento.save();
  }
};

module.exports = { schema, root };