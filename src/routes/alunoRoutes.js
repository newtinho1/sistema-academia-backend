const express = require("express");
const router = express.Router();
const alunoController = require("../controllers/alunoController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/", authMiddleware, roleMiddleware("admin", "instrutor"), alunoController.listarAlunos);
router.get("/:id", authMiddleware, alunoController.buscarAlunoPorId);
router.post("/", authMiddleware, roleMiddleware("admin"), alunoController.criarAluno);
router.put("/:id", authMiddleware, roleMiddleware("admin"), alunoController.atualizarAluno);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), alunoController.deletarAluno);

module.exports = router;