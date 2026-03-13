const express = require("express");
const router = express.Router();
const pagamentoController = require("../controllers/pagamentoController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/", authMiddleware, roleMiddleware("admin"), pagamentoController.listarPagamentos);
router.get("/:id", authMiddleware, roleMiddleware("admin"), pagamentoController.buscarPagamentoPorId);
router.post("/", authMiddleware, roleMiddleware("admin"), pagamentoController.criarPagamento);
router.put("/:id", authMiddleware, roleMiddleware("admin"), pagamentoController.atualizarPagamento);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), pagamentoController.deletarPagamento);

module.exports = router;