const Exercicio = require("../models/Exercicio");
const Treino = require("../models/Treino");

exports.listarExercicios = async (req, res) => {
  try {
    const exercicios = await Exercicio.find().populate("treinoId");

    res.status(200).json(exercicios);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao listar exercícios",
      erro: error.message
    });
  }
};

exports.buscarExercicioPorId = async (req, res) => {
  try {
    const exercicio = await Exercicio.findById(req.params.id).populate("treinoId");

    if (!exercicio) {
      return res.status(404).json({
        mensagem: "Exercício não encontrado"
      });
    }

    res.status(200).json(exercicio);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao buscar exercício",
      erro: error.message
    });
  }
};

exports.criarExercicio = async (req, res) => {
  try {
    const { treinoId, nome, series, repeticoes, carga, observacoes } = req.body;

    if (!treinoId || !nome || !series || !repeticoes) {
      return res.status(400).json({
        mensagem: "Treino, nome, séries e repetições são obrigatórios"
      });
    }

    const treinoExiste = await Treino.findById(treinoId);

    if (!treinoExiste) {
      return res.status(404).json({
        mensagem: "Treino não encontrado"
      });
    }

    const novoExercicio = new Exercicio({
      treinoId,
      nome,
      series,
      repeticoes,
      carga,
      observacoes
    });

    await novoExercicio.save();

    const exercicioCriado = await Exercicio.findById(novoExercicio._id).populate("treinoId");

    res.status(201).json(exercicioCriado);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao criar exercício",
      erro: error.message
    });
  }
};

exports.atualizarExercicio = async (req, res) => {
  try {
    const exercicioAtualizado = await Exercicio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("treinoId");

    if (!exercicioAtualizado) {
      return res.status(404).json({
        mensagem: "Exercício não encontrado"
      });
    }

    res.status(200).json(exercicioAtualizado);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao atualizar exercício",
      erro: error.message
    });
  }
};

exports.deletarExercicio = async (req, res) => {
  try {
    const exercicioRemovido = await Exercicio.findByIdAndDelete(req.params.id);

    if (!exercicioRemovido) {
      return res.status(404).json({
        mensagem: "Exercício não encontrado"
      });
    }

    res.status(200).json({
      mensagem: "Exercício removido com sucesso"
    });
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao deletar exercício",
      erro: error.message
    });
  }
};