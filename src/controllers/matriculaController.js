const Matricula = require("../models/Matricula");
const Plano = require("../models/Plano");

exports.listarMatriculas = async (req, res) => {
  try {
    const matriculas = await Matricula.find()
      .populate("alunoId")
      .populate("planoId");

    res.status(200).json(matriculas);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao listar matrículas",
      erro: error.message
    });
  }
};

exports.buscarMatriculaPorId = async (req, res) => {
  try {
    const matricula = await Matricula.findById(req.params.id)
      .populate("alunoId")
      .populate("planoId");

    if (!matricula) {
      return res.status(404).json({
        mensagem: "Matrícula não encontrada"
      });
    }

    res.status(200).json(matricula);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao buscar matrícula",
      erro: error.message
    });
  }
};

exports.criarMatricula = async (req, res) => {
  try {
    const alunoId = req.usuario.id;
    const { nomePlano, dataInicio } = req.body;

    if (!nomePlano || !dataInicio) {
      return res.status(400).json({
        mensagem: "Nome do plano e data de início são obrigatórios"
      });
    }

    const planoExiste = await Plano.findOne({ nome: nomePlano });

    if (!planoExiste) {
      return res.status(404).json({
        mensagem: "Plano não encontrado"
      });
    }

    const inicio = new Date(dataInicio);

    if (isNaN(inicio.getTime())) {
      return res.status(400).json({
        mensagem: "Data de início inválida"
      });
    }

    const fim = new Date(inicio);
    fim.setMonth(fim.getMonth() + planoExiste.duracaoMeses);

    const novaMatricula = new Matricula({
      alunoId,
      planoId: planoExiste._id,
      dataInicio: inicio,
      dataFim: fim,
      status: "ativa"
    });

    await novaMatricula.save();

    const matriculaCriada = await Matricula.findById(novaMatricula._id)
      .populate("alunoId")
      .populate("planoId");

    res.status(201).json(matriculaCriada);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao criar matrícula",
      erro: error.message
    });
  }
};

exports.atualizarMatricula = async (req, res) => {
  try {
    const matriculaAtualizada = await Matricula.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("alunoId").populate("planoId");

    if (!matriculaAtualizada) {
      return res.status(404).json({
        mensagem: "Matrícula não encontrada"
      });
    }

    res.status(200).json(matriculaAtualizada);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao atualizar matrícula",
      erro: error.message
    });
  }
};

exports.deletarMatricula = async (req, res) => {
  try {
    const matriculaRemovida = await Matricula.findByIdAndDelete(req.params.id);

    if (!matriculaRemovida) {
      return res.status(404).json({
        mensagem: "Matrícula não encontrada"
      });
    }

    res.status(200).json({
      mensagem: "Matrícula removida com sucesso"
    });
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao deletar matrícula",
      erro: error.message
    });
  }
};