const express = require("express");
const router = express.Router();

const {
    crearCarrito,
    obtenerCarritos,
    obtenerCarrito,
    actualizarCarrito
} = require("../Controllers/cart.controller");

router.post("/", crearCarrito);
router.get("/", obtenerCarritos);
router.get("/:id", obtenerCarrito);
router.put("/:id", actualizarCarrito);

module.exports = router;
