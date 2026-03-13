const mongoose = require("mongoose");

const pagamentoSchema = new mongoose.Schema(
  {
    alunoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Aluno",
      required: true
    },
    matriculaId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Matricula",
      required: true
    },
    valor: {
      type: Number,
      required: true,
      min: 0
    },
    dataPagamento: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ["pendente", "pago", "atrasado", "cancelado"],
      default: "pendente"
    },
    metodo: {
      type: String,
      enum: ["pix", "cartao", "boleto", "dinheiro"],
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Pagamento", pagamentoSchema);