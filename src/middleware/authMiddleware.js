const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ mensagem: "Token não fornecido" });
  }

  const partes = authHeader.split(" ");

  if (partes.length !== 2) {
    return res.status(401).json({ mensagem: "Token inválido" });
  }

  const [schema, token] = partes;

  if (schema !== "Bearer") {
    return res.status(401).json({ mensagem: "Token mal formatado" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ mensagem: "Token inválido ou expirado" });
  }
};