const express = require("express");
const router = express.Router();

const {
    crearInventario,
    obtenerInventarios,
    obtenerInventario,
    actualizarInventario,
    actualizarCantidad
} = require("../controllers/inventory.controller");

router.post("/", crearInventario);
router.get("/", obtenerInventarios);
router.get("/:id", obtenerInventario);
router.put("/:id", actualizarInventario);
router.patch("/:id/cantidad", actualizarCantidad);

module.exports = router;

