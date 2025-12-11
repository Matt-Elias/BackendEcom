const express = require("express");
const router = express.Router();
const {
    crearPedido,
    obtenerPedidos,
    obtenerPedido,
    actualizarPedido
} = require("../controllers/order.controller");

// Rutas para los pedidos
router.post("/", crearPedido); // Crear pedido
router.get("/", obtenerPedidos); // Obtener todos los pedidos
router.get("/:id", obtenerPedido); // Obtener pedido específico
router.put("/:id", actualizarPedido); // Actualizar pedido

module.exports = router;

