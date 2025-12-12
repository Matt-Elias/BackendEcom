const express = require("express");
const router = express.Router();
const { verificarAutenticacion } = require("../middlewares/auth");
const { adminOEmpleado } = require("../middlewares/roles");

const {
    crearPedido,
    obtenerPedidos,
    obtenerPedido,
    actualizarPedido
} = require("../controllers/order.controller");

// Todas requieren autenticación
router.post("/", verificarAutenticacion, crearPedido); // Cliente crea su pedido
router.get("/", verificarAutenticacion, obtenerPedidos); // Cliente ve sus pedidos, admin/empleado ven todos
router.get("/:id", verificarAutenticacion, obtenerPedido); // Ver pedido específico
router.put("/:id", verificarAutenticacion, adminOEmpleado, actualizarPedido); // Solo admin/empleado actualizan estado


module.exports = router;

