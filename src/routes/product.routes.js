const express = require("express");
const router = express.Router();

const controller = require("../controllers/product.controller");

router.post("/", controller.crearProducto);
router.get("/", controller.obtenerProductos);
router.get("/:id", controller.obtenerProducto);
router.put("/:id", controller.actualizarProducto);
router.put("/:id/completo", controller.actualizarProductoCompleto); // Actualización completa

module.exports = router;