const Payments = require("../Models/Payments");
const PaidLocation = require("../Models/PaidLocation");
const Order = require("../Models/Order");

exports.crearPago = async (req, res) => {
    try {
        const usuarioId = req.usuario.id; // Usuario autenticado
        const { pedidoId, monto, metodo_pago, lugarPago, tokenPago } = req.body;

        // Validar si el pedido existe
        const pedido = await Order.findByPk(pedidoId);
        if (!pedido) {
            return res.status(404).json({ error: "Pedido no encontrado" });
        }

        // Validar si el pedido YA tiene un pago
        const pagoExistente = await Payments.findOne({ where: { pedidoId } });
        if (pagoExistente) {
            return res.status(400).json({ error: "Este pedido ya tiene un pago registrado" });
        }

        // Crear pago
        const pago = await Payments.create({
            pedidoId,
            usuarioId,
            monto,
            metodo_pago,
            fecha_pago: new Date(),
            estado_pago: "activo"
        });

        // Si es pago en efectivo, registrar su información
        if (metodo_pago === "efectivo") {
            if (!lugarPago || !tokenPago) {
                return res.status(400).json({ error: "Debe enviar lugarPago y tokenPago para pagos en efectivo" });
            }

            const pagoEfectivo = await PaidLocation.create({
                paymentId: pago.id,
                lugarPago,
                tokenPago
            });

            return res.status(201).json({
                mensaje: "Pago en efectivo registrado correctamente",
                pago,
                pagoEfectivo
            });
        }

        // Pago con tarjeta
        return res.status(201).json({
            mensaje: "Pago registrado correctamente",
            pago
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al crear pago" });
    }
};

exports.obtenerPagos = async (req, res) => {
    try {
        let pagos;
        
        // Admin y empleado ven todos los pagos
        if (req.usuario.Rol === "admin" || req.usuario.Rol === "empleado") {
            pagos = await Payments.findAll({
                include: [
                    { model: PaidLocation, as: "pagoEfectivo" },
                    { model: Order, as: "pedido" }
                ]
            });
        } else {
            // Cliente solo ve sus pagos
            pagos = await Payments.findAll({
                where: { usuarioId: req.usuario.id },
                include: [
                    { model: PaidLocation, as: "pagoEfectivo" },
                    { model: Order, as: "pedido" }
                ]
            });
        }
        
        res.json(pagos);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al obtener pagos" });
    }
};

exports.obtenerPago = async (req, res) => {
    try {
        const pago = await Payments.findByPk(req.params.id, {
            include: [
                { model: PaidLocation, as: "pagoEfectivo" },
                { model: Order, as: "pedido" }
            ]
        });

        if (!pago) {
            return res.status(404).json({ error: "Pago no encontrado" });
        }

        if (req.usuario.Rol !== "admin" && req.usuario.Rol !== "empleado" && pago.usuarioId !== req.usuario.id) {
            return res.status(403).json({ error: "No tienes permiso para ver este pago" });
        }


        res.json(pago);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al obtener pago" });
    }
};

exports.actualizarEstadoPago = async (req, res) => {
    try {
        const { estado_pago } = req.body;

        const pago = await Payments.findByPk(req.params.id);
        if (!pago) {
            return res.status(404).json({ error: "Pago no encontrado" });
        }

        await pago.update({ estado_pago });

        res.json({
            mensaje: "Estado de pago actualizado correctamente",
            pago
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al actualizar estado del pago" });
    }
};
