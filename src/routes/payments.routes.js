const express = require("express");
const router = express.Router();

const {
    crearPago,
    obtenerPagos,
    obtenerPago,
    actualizarEstadoPago
} = require("../controllers/payments.controller");

router.post("/", crearPago);
router.get("/", obtenerPagos);
router.get("/:id", obtenerPago);
router.put("/:id", actualizarEstadoPago);

module.exports = router;

