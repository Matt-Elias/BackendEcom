const Order = require("../Models/Order");
const OrderItem = require("../Models/OrderItem");
const Producto = require("../Models/Product");
const Carrito = require("../Models/Cart");
const ItemCarrito = require("../Models/CartItem");

// Crear pedido
exports.crearPedido = async (req, res) => {
    try {
        const usuarioId = req.usuario.id; // Usuario autenticado
        const { carritoId } = req.body;
        
        // Verificar que el carrito exista
        const carrito = await Carrito.findByPk(carritoId);
        if (!carrito) {
            return res.status(404).json({ error: "Carrito no encontrado" });
        }

        // Calcular el total del pedido
        const items = await ItemCarrito.findAll({ where: { carritoId } });

        let totalPedido = 0;

        for (const item of items) {
            totalPedido += item.subtotalItem; // Sumar los subtotales
        }

        // Crear el pedido
        const pedido = await Order.create({
            usuarioId,
            carritoId,
            fechaPedido: new Date(),
            totalPedido,
            estadoPedido: "pendiente"
        });

        res.status(201).json({
            mensaje: "Pedido creado correctamente",
            pedido
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al crear pedido" });
    }
};

// Obtener todos los pedidos
exports.obtenerPedidos = async (req, res) => {
    try {
        let pedidos;
        
        // Admin y empleado ven todos los pedidos
        if (req.usuario.Rol === "admin" || req.usuario.Rol === "empleado") {
            pedidos = await Order.findAll({
                include: [{
                    model: OrderItem,
                    as: 'items',
                    include: [{
                        model: Producto,
                        as: 'producto',
                        attributes: ['id', 'nombreProducto', 'precio']
                    }]
                }]
            });
        } else {
            // Cliente solo ve sus pedidos
            pedidos = await Order.findAll({
                where: { usuarioId: req.usuario.id },
                include: [{
                    model: OrderItem,
                    as: 'items',
                    include: [{
                        model: Producto,
                        as: 'producto',
                        attributes: ['id', 'nombreProducto', 'precio']
                    }]
                }]
            });
        }
        
        res.json(pedidos);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al obtener pedidos" });
    }
};

// Obtener un pedido específico
exports.obtenerPedido = async (req, res) => {
    try {
        const pedido = await Order.findByPk(req.params.id, {
            include: [{
                model: OrderItem,
                as: 'items',
                include: [{
                    model: Producto,
                    as: 'producto'
                }]
            }]
        });

        if (!pedido) {
            return res.status(404).json({ error: "Pedido no encontrado" });
        }

        if (req.usuario.Rol !== "admin" && req.usuario.Rol !== "empleado" && pedido.usuarioId !== req.usuario.id) {
            return res.status(403).json({ error: "No tienes permiso para ver este pedido" });
        }

        res.json(pedido);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al obtener pedido" });
    }
};

// Actualizar estado del pedido
exports.actualizarPedido = async (req, res) => {
    try {
        const { estadoPedido } = req.body;
        const pedido = await Order.findByPk(req.params.id);

        if (!pedido) {
            return res.status(404).json({ error: "Pedido no encontrado" });
        }

        await pedido.update({ estadoPedido });

        res.json({
            mensaje: "Estado del pedido actualizado correctamente",
            pedido
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al actualizar pedido" });
    }
};

