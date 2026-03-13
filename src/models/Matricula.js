const mongoose = require("mongoose");

const matriculaSchema = new mongoose.Schema(
  {
    alunoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Aluno",
      required: true
    },
    planoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Plano",
      required: true
    },
    dataInicio: {
      type: Date,
      required: true
    },
    dataFim: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ["ativa", "encerrada", "cancelada"],
      default: "ativa"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Matricula", matriculaSchema);