const express = require("express");
const router = express.Router();

const controller = require("../controllers/category.controller");

router.post("/", controller.crearCategoria);
router.get("/", controller.obtenerCategorias);
router.get("/:id", controller.obtenerCategoria);
router.put("/:id", controller.actualizarCategoria);

module.exports = router;
