const Shipment = require("../Models/Shipment");
const Pedido = require("../Models/Order");
const Usuario = require("../Models/User");

// Crear envío
exports.crearEnvio = async (req, res) => {
    try {
        const {
            id_pedido,
            id_usuario,
            direccion_entrega,
            zona_reparto,
            fecha_salida_estimada,
            fecha_entrega_estimada,
            codigo_seguimiento,
            estado_envio
        } = req.body;

        // Validación: pedido debe existir
        const pedido = await Pedido.findByPk(id_pedido);
        if (!pedido) {
            return res.status(404).json({ error: "El pedido no existe" });
        }

        // Validación: usuario debe existir
        const usuario = await Usuario.findByPk(id_usuario);
        if (!usuario) {
            return res.status(404).json({ error: "El usuario no existe" });
        }

        const envio = await Shipment.create({
            id_pedido,
            id_usuario,
            direccion_entrega,
            zona_reparto,
            fecha_salida_estimada,
            fecha_entrega_estimada,
            codigo_seguimiento,
            estado_envio
        });

        res.json({
            mensaje: "Envío registrado correctamente",
            envio
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al crear el envío" });
    }
};

// Obtener todos los envíos
exports.obtenerEnvios = async (req, res) => {
    try {
        const envios = await Shipment.findAll();
        res.json(envios);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener envíos" });
    }
};

// Obtener envíos por usuario
exports.obtenerEnviosPorUsuario = async (req, res) => {
    try {
        const envios = await Shipment.findAll({
            where: { id_usuario: req.params.id }
        });
        res.json(envios);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener los envíos del usuario" });
    }
};
