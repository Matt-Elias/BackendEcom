const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const { verificarAutenticacion, verificarPropietarioOAdmin } = require("../middlewares/auth");
const { soloAdmin } = require("../middlewares/roles");

// Rutas públicas (sin autenticación)
router.post("/registro", userController.registrarUsuario);
router.post("/login", userController.loginUsuario);

// Rutas protegidas (requieren autenticación)
router.get("/perfil", verificarAutenticacion, userController.obtenerPerfil);

// Rutas de administración (solo admin)
router.get("/", verificarAutenticacion, soloAdmin, userController.obtenerUsuarios);
router.post("/", verificarAutenticacion, soloAdmin, userController.crearUsuario);

// Rutas de actualización (usuario propio o admin)
router.put("/:id", verificarAutenticacion, verificarPropietarioOAdmin, userController.actualizarUsuario);

// Rutas de gestión (solo admin)
router.patch("/:id/estado", verificarAutenticacion, soloAdmin, userController.cambiarEstadoUsuario);

module.exports = router;
