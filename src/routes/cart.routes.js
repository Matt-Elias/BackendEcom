const express = require("express");
const router = express.Router();
const { verificarAutenticacion } = require("../middlewares/auth");

const {
    crearCarrito,
    obtenerCarritos,
    obtenerCarrito,
    actualizarCarrito
} = require("../Controllers/cart.controller");

// El usuario solo puede ver/modificar SU PROPIO carrito
router.post("/", verificarAutenticacion, crearCarrito);
router.get("/", verificarAutenticacion, obtenerCarritos); // Usuario ve su carrito, admin ve todos
router.get("/:id", verificarAutenticacion, obtenerCarrito);
router.put("/:id", verificarAutenticacion, actualizarCarrito);

module.exports = router;
