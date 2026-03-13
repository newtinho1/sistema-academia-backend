require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");

const alunoRoutes = require("./routes/alunoRoutes");
const authRoutes = require("./routes/authRoutes");
const planoRoutes = require("./routes/planoRoutes");
const matriculaRoutes = require("./routes/matriculaRoutes");
const treinoRoutes = require("./routes/treinoRoutes");
const exercicioRoutes = require("./routes/exercicioRoutes");
const pagamentoRoutes = require("./routes/pagamentoRoutes");

const { graphqlHTTP } = require("express-graphql");
const { schema, root } = require("./graphqlSchema");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ mensagem: "API da academia funcionando" });
});

app.use("/auth", authRoutes);
app.use("/alunos", alunoRoutes);
app.use("/planos", planoRoutes);
app.use("/matriculas", matriculaRoutes);
app.use("/treinos", treinoRoutes);
app.use("/exercicios", exercicioRoutes);
app.use("/pagamentos", pagamentoRoutes);

app.use("/graphql", graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true
}));

app.listen(process.env.PORT || 3000, () => {
  console.log(`Servidor rodando na porta ${process.env.PORT || 3000}`);
});