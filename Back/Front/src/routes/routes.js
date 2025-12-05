const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth");
const user = require("../controllers/userController");
const atividade = require("../controllers/atividadeController");

// Usuário
router.post("/registrar", user.registrar);
router.post("/login", user.login);

// Atividades
router.post("/atividades", auth, atividade.criar);
router.get("/atividades", auth, atividade.listar);
router.put("/atividades/:id", auth, atividade.editar);
router.patch("/atividades/:id/status", auth, atividade.status);
router.delete("/atividades/:id", auth, atividade.deletar);

module.exports = router;
