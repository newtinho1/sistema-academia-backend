const mongoose = require("mongoose");

const exercicioSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: true,
      trim: true
    },
    series: {
      type: Number,
      required: true,
      min: 1
    },
    repeticoes: {
      type: Number,
      required: true,
      min: 1
    },
    carga: {
      type: Number,
      default: 0
    },
    observacoes: {
      type: String,
      default: "",
      trim: true
    },
    treinoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Treino",
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Exercicio", exercicioSchema);