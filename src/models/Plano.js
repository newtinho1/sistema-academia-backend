const mongoose = require("mongoose");

const planoSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: true,
      trim: true
    },
    descricao: {
      type: String,
      required: true,
      trim: true
    },
    valor: {
      type: Number,
      required: true,
      min: 0
    },
    duracaoMeses: {
      type: Number,
      required: true,
      min: 1
    },
    ativo: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Plano", planoSchema);