const Plano = require("../models/Plano");

exports.listarPlanos = async (req, res) => {
  try {
    const planos = await Plano.find();
    res.status(200).json(planos);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao listar planos",
      erro: error.message
    });
  }
};

exports.buscarPlanoPorId = async (req, res) => {
  try {
    const plano = await Plano.findById(req.params.id);

    if (!plano) {
      return res.status(404).json({ mensagem: "Plano não encontrado" });
    }

    res.status(200).json(plano);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao buscar plano",
      erro: error.message
    });
  }
};

exports.criarPlano = async (req, res) => {
  try {
    const { nome, descricao, valor, duracaoMeses, ativo } = req.body;

    if (!nome || !descricao || valor == null || !duracaoMeses) {
      return res.status(400).json({
        mensagem: "Nome, descrição, valor e duração são obrigatórios"
      });
    }

    const novoPlano = new Plano({
      nome,
      descricao,
      valor,
      duracaoMeses,
      ativo
    });

    await novoPlano.save();

    res.status(201).json(novoPlano);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao criar plano",
      erro: error.message
    });
  }
};

exports.atualizarPlano = async (req, res) => {
  try {
    const planoAtualizado = await Plano.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!planoAtualizado) {
      return res.status(404).json({ mensagem: "Plano não encontrado" });
    }

    res.status(200).json(planoAtualizado);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao atualizar plano",
      erro: error.message
    });
  }
};

exports.deletarPlano = async (req, res) => {
  try {
    const planoRemovido = await Plano.findByIdAndDelete(req.params.id);

    if (!planoRemovido) {
      return res.status(404).json({ mensagem: "Plano não encontrado" });
    }

    res.status(200).json({ mensagem: "Plano removido com sucesso" });
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao deletar plano",
      erro: error.message
    });
  }
};