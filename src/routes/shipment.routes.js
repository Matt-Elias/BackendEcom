const express = require("express");
const router = express.Router();
const { verificarAutenticacion } = require("../middlewares/auth");
const { adminOEmpleado } = require("../middlewares/roles");

const {
    crearEnvio,
    obtenerEnvios,
    obtenerEnviosPorUsuario
} = require("../controllers/shipment.controller");

//  Todas requieren autenticación
router.post("/", verificarAutenticacion, adminOEmpleado, crearEnvio); // Solo admin/empleado crean envíos
router.get("/", verificarAutenticacion, adminOEmpleado, obtenerEnvios); // Solo admin/empleado ven todos
router.get("/usuario/:id", verificarAutenticacion, obtenerEnviosPorUsuario); // Usuario ve sus envíos

module.exports = router;
