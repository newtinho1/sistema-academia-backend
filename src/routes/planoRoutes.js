const express = require("express");
const router = express.Router();
const planoController = require("../controllers/planoController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/", authMiddleware, planoController.listarPlanos);
router.get("/:id", authMiddleware, planoController.buscarPlanoPorId);
router.post("/", authMiddleware, roleMiddleware("admin"), planoController.criarPlano);
router.put("/:id", authMiddleware, roleMiddleware("admin"), planoController.atualizarPlano);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), planoController.deletarPlano);

module.exports = router;