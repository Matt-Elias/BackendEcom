const express = require("express");
const router = express.Router();
const { verificarAutenticacion } = require("../middlewares/auth");
const { adminOEmpleado } = require("../middlewares/roles");

const controller = require("../controllers/product.controller");

// PÚBLICAS - Cualquiera puede ver productos
router.get("/", controller.obtenerProductos);
router.get("/:id", controller.obtenerProducto);

// PROTEGIDAS - Solo admin y empleado pueden crear/editar productos
router.post("/", verificarAutenticacion, adminOEmpleado, controller.crearProducto);
router.put("/:id", verificarAutenticacion, adminOEmpleado, controller.actualizarProducto);
router.put("/:id/completo", verificarAutenticacion, adminOEmpleado, controller.actualizarProductoCompleto);

module.exports = router;
