const express = require("express");
const router = express.Router();
const { verificarAutenticacion } = require("../middlewares/auth");
const { adminOEmpleado } = require("../middlewares/roles");

const {
    crearPago,
    obtenerPagos,
    obtenerPago,
    actualizarEstadoPago
} = require("../controllers/payments.controller");

// Todas requieren autenticación
router.post("/", verificarAutenticacion, crearPago); // Cliente crea pago
router.get("/", verificarAutenticacion, adminOEmpleado, obtenerPagos); // Solo admin/empleado ven todos los pagos
router.get("/:id", verificarAutenticacion, obtenerPago); // Ver pago específico
router.put("/:id", verificarAutenticacion, adminOEmpleado, actualizarEstadoPago); // Solo admin/empleado actualizan


module.exports = router;

