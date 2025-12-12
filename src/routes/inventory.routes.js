const express = require("express");
const router = express.Router();
const { verificarAutenticacion } = require("../middlewares/auth");
const { adminOEmpleado, soloAdmin } = require("../middlewares/roles");

const {
    crearInventario,
    obtenerInventarios,
    obtenerInventario,
    actualizarInventario,
    actualizarCantidad
} = require("../controllers/inventory.controller");

// Todas requieren autenticación (admin y empleado)
router.post("/", verificarAutenticacion, adminOEmpleado, crearInventario);
router.get("/", verificarAutenticacion, adminOEmpleado, obtenerInventarios);
router.get("/:id", verificarAutenticacion, adminOEmpleado, obtenerInventario);
router.put("/:id", verificarAutenticacion, adminOEmpleado, actualizarInventario);
router.patch("/:id/cantidad", verificarAutenticacion, adminOEmpleado, actualizarCantidad);


module.exports = router;

