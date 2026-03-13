const Treino = require("../models/Treino");
const Aluno = require("../models/Aluno");

exports.listarTreinos = async (req, res) => {
  try {
    const treinos = await Treino.find()
      .populate("alunoId")
      .populate("instrutorId", "-senha");

    res.status(200).json(treinos);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao listar treinos",
      erro: error.message
    });
  }
};

exports.buscarTreinoPorId = async (req, res) => {
  try {
    const treino = await Treino.findById(req.params.id)
      .populate("alunoId")
      .populate("instrutorId", "-senha");

    if (!treino) {
      return res.status(404).json({
        mensagem: "Treino não encontrado"
      });
    }

    res.status(200).json(treino);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao buscar treino",
      erro: error.message
    });
  }
};

exports.criarTreino = async (req, res) => {
  try {
    const instrutorId = req.usuario.id;
    const { nomeAluno, titulo, descricao, objetivo } = req.body;

    if (!nomeAluno || !titulo || !descricao || !objetivo) {
      return res.status(400).json({
        mensagem: "Nome do aluno, título, descrição e objetivo são obrigatórios"
      });
    }

    const alunoExiste = await Aluno.findOne({ nome: nomeAluno });

    if (!alunoExiste) {
      return res.status(404).json({
        mensagem: "Aluno não encontrado"
      });
    }

    const novoTreino = new Treino({
      titulo,
      descricao,
      objetivo,
      alunoId: alunoExiste._id,
      instrutorId
    });

    await novoTreino.save();

    const treinoCriado = await Treino.findById(novoTreino._id)
      .populate("alunoId")
      .populate("instrutorId", "-senha");

    res.status(201).json(treinoCriado);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao criar treino",
      erro: error.message
    });
  }
};

exports.atualizarTreino = async (req, res) => {
  try {
    const treinoAtualizado = await Treino.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate("alunoId")
      .populate("instrutorId", "-senha");

    if (!treinoAtualizado) {
      return res.status(404).json({
        mensagem: "Treino não encontrado"
      });
    }

    res.status(200).json(treinoAtualizado);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao atualizar treino",
      erro: error.message
    });
  }
};

exports.deletarTreino = async (req, res) => {
  try {
    const treinoRemovido = await Treino.findByIdAndDelete(req.params.id);

    if (!treinoRemovido) {
      return res.status(404).json({
        mensagem: "Treino não encontrado"
      });
    }

    res.status(200).json({
      mensagem: "Treino removido com sucesso"
    });
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao deletar treino",
      erro: error.message
    });
  }
};