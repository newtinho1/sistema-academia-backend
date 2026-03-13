const express = require("express");
const router = express.Router();
const treinoController = require("../controllers/treinoController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/", authMiddleware, treinoController.listarTreinos);
router.get("/:id", authMiddleware, treinoController.buscarTreinoPorId);
router.post("/", authMiddleware, roleMiddleware("admin", "instrutor"), treinoController.criarTreino);
router.put("/:id", authMiddleware, roleMiddleware("admin", "instrutor"), treinoController.atualizarTreino);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), treinoController.deletarTreino);

module.exports = router;