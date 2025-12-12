const express = require("express");
const router = express.Router();
const { verificarAutenticacion } = require("../middlewares/auth");
const { adminOEmpleado } = require("../middlewares/roles");

const controller = require("../controllers/category.controller");

// PÚBLICAS - Cualquiera puede ver categorías
router.get("/", controller.obtenerCategorias);
router.get("/:id", controller.obtenerCategoria);


// PROTEGIDAS - Solo admin y empleado pueden crear/editar categorías
router.post("/", verificarAutenticacion, adminOEmpleado, controller.crearCategoria);
router.put("/:id", verificarAutenticacion, adminOEmpleado, controller.actualizarCategoria);

module.exports = router;
