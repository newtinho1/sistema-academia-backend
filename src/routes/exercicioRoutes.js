const express = require("express");
const router = express.Router();
const exercicioController = require("../controllers/exercicioController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/", authMiddleware, exercicioController.listarExercicios);
router.get("/:id", authMiddleware, exercicioController.buscarExercicioPorId);
router.post("/", authMiddleware, roleMiddleware("admin", "instrutor"), exercicioController.criarExercicio);
router.put("/:id", authMiddleware, roleMiddleware("admin", "instrutor"), exercicioController.atualizarExercicio);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), exercicioController.deletarExercicio);

module.exports = router;