const mongoose = require("mongoose");

const treinoSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: true,
      trim: true
    },
    descricao: {
      type: String,
      required: true,
      trim: true
    },
    objetivo: {
      type: String,
      required: true,
      trim: true
    },
    alunoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Aluno",
      required: true
    },
    instrutorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Treino", treinoSchema);