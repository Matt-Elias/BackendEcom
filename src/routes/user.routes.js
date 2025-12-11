const express = require("express");
const router = express.Router();

const {
    crearUsuario,
    obtenerUsuarios,
    actualizarUsuario,
    cambiarEstadoUsuario
} = require("../controllers/user.controller");

router.post("/", crearUsuario);
router.get("/", obtenerUsuarios);
router.put("/:id", actualizarUsuario);
router.patch("/:id/estado", cambiarEstadoUsuario);

module.exports = router;
