const express = require("express");
const router = express.Router();
const matriculaController = require("../controllers/matriculaController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, matriculaController.listarMatriculas);
router.get("/:id", authMiddleware, matriculaController.buscarMatriculaPorId);
router.post("/", authMiddleware, matriculaController.criarMatricula);
router.put("/:id", authMiddleware, matriculaController.atualizarMatricula);
router.delete("/:id", authMiddleware, matriculaController.deletarMatricula);

module.exports = router;