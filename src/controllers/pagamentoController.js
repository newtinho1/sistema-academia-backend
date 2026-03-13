const Pagamento = require("../models/Pagamento");
const Matricula = require("../models/Matricula");

exports.listarPagamentos = async (req, res) => {
  try {
    const pagamentos = await Pagamento.find()
      .populate("alunoId")
      .populate({
        path: "matriculaId",
        populate: [
          { path: "alunoId" },
          { path: "planoId" }
        ]
      });

    res.status(200).json(pagamentos);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao listar pagamentos",
      erro: error.message
    });
  }
};

exports.buscarPagamentoPorId = async (req, res) => {
  try {
    const pagamento = await Pagamento.findById(req.params.id)
      .populate("alunoId")
      .populate({
        path: "matriculaId",
        populate: [
          { path: "alunoId" },
          { path: "planoId" }
        ]
      });

    if (!pagamento) {
      return res.status(404).json({
        mensagem: "Pagamento não encontrado"
      });
    }

    res.status(200).json(pagamento);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao buscar pagamento",
      erro: error.message
    });
  }
};

exports.criarPagamento = async (req, res) => {
  try {
    const { matriculaId, valor, dataPagamento, status, metodo } = req.body;

    if (!matriculaId || !valor || !dataPagamento || !metodo) {
      return res.status(400).json({
        mensagem: "Matrícula, valor, data de pagamento e método são obrigatórios"
      });
    }

    const matriculaExiste = await Matricula.findById(matriculaId);

    if (!matriculaExiste) {
      return res.status(404).json({
        mensagem: "Matrícula não encontrada"
      });
    }

    const novoPagamento = new Pagamento({
      alunoId: matriculaExiste.alunoId,
      matriculaId: matriculaExiste._id,
      valor,
      dataPagamento,
      status: status || "pendente",
      metodo
    });

    await novoPagamento.save();

    const pagamentoCriado = await Pagamento.findById(novoPagamento._id)
      .populate("alunoId")
      .populate({
        path: "matriculaId",
        populate: [
          { path: "alunoId" },
          { path: "planoId" }
        ]
      });

    res.status(201).json(pagamentoCriado);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao criar pagamento",
      erro: error.message
    });
  }
};

exports.atualizarPagamento = async (req, res) => {
  try {
    const pagamentoAtualizado = await Pagamento.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate("alunoId")
      .populate({
        path: "matriculaId",
        populate: [
          { path: "alunoId" },
          { path: "planoId" }
        ]
      });

    if (!pagamentoAtualizado) {
      return res.status(404).json({
        mensagem: "Pagamento não encontrado"
      });
    }

    res.status(200).json(pagamentoAtualizado);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao atualizar pagamento",
      erro: error.message
    });
  }
};

exports.deletarPagamento = async (req, res) => {
  try {
    const pagamentoRemovido = await Pagamento.findByIdAndDelete(req.params.id);

    if (!pagamentoRemovido) {
      return res.status(404).json({
        mensagem: "Pagamento não encontrado"
      });
    }

    res.status(200).json({
      mensagem: "Pagamento removido com sucesso"
    });
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao deletar pagamento",
      erro: error.message
    });
  }
};