const Aluno = require("../models/Aluno");

exports.listarAlunos = async (req, res) => {
  try {
    const alunos = await Aluno.find();
    res.status(200).json(alunos);
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao listar alunos" });
  }
};

exports.buscarAlunoPorId = async (req, res) => {
  try {
    const aluno = await Aluno.findById(req.params.id);

    if (!aluno) {
      return res.status(404).json({ mensagem: "Aluno não encontrado" });
    }

    res.status(200).json(aluno);
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao buscar aluno" });
  }
};

exports.criarAluno = async (req, res) => {
  try {
    const novoAluno = new Aluno(req.body);
    await novoAluno.save();
    res.status(201).json(novoAluno);
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao criar aluno", erro: error.message });
  }
};

exports.atualizarAluno = async (req, res) => {
  try {
    const alunoAtualizado = await Aluno.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!alunoAtualizado) {
      return res.status(404).json({ mensagem: "Aluno não encontrado" });
    }

    res.status(200).json(alunoAtualizado);
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao atualizar aluno" });
  }
};

exports.deletarAluno = async (req, res) => {
  try {
    const alunoRemovido = await Aluno.findByIdAndDelete(req.params.id);

    if (!alunoRemovido) {
      return res.status(404).json({ mensagem: "Aluno não encontrado" });
    }

    res.status(200).json({ mensagem: "Aluno removido com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro ao deletar aluno" });
  }
};