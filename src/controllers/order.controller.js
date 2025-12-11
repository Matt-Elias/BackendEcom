const Order = require("../Models/Order");
const OrderItem = require("../Models/OrderItem");
const Producto = require("../Models/Product");
const Carrito = require("../Models/Cart");
const ItemCarrito = require("../Models/CartItem");

// Crear pedido
exports.crearPedido = async (req, res) => {
    try {
        const { usuarioId, carritoId } = req.body;
        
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
        const pedidos = await Order.findAll({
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

