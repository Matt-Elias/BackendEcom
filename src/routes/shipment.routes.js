const express = require("express");
const router = express.Router();

const {
    crearEnvio,
    obtenerEnvios,
    obtenerEnviosPorUsuario
} = require("../controllers/shipment.controller");

router.post("/", crearEnvio);
router.get("/", obtenerEnvios);
router.get("/usuario/:id", obtenerEnviosPorUsuario);

module.exports = router;
