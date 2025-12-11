const Inventario = require("../Models/Inventory");
const Producto = require("../Models/Product");
const Categoria = require("../Models/Category");

// Crear inventario
exports.crearInventario = async (req, res) => {
    try {
        const { productoId, cantidad, ubicacion } = req.body;

        // Verificar que el producto exista
        const producto = await Producto.findByPk(productoId);
        if (!producto) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        // Actualizar la cantidad en el producto también
        await producto.update({ cantidad });

        const inventario = await Inventario.create({
            productoId,
            cantidad,
            ubicacion,
            fechaActualizacion: new Date()
        });

        res.json({
            mensaje: "Inventario creado correctamente",
            inventario
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al crear inventario" });
    }
};

// Obtener todo el inventario
exports.obtenerInventarios = async (req, res) => {
    try {
        const inventarios = await Inventario.findAll({
            include: [{
                model: Producto,
                as: 'producto',
                attributes: ['id', 'nombreProducto', 'precio', 'autor', 'editorial'],
                include: [{
                    model: Categoria,
                    as: 'categoria',
                    attributes: ['nombreCategoria']
                }]
            }]
        });
        res.json(inventarios);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al obtener inventarios" });
    }
};

// Obtener un inventario específico
exports.obtenerInventario = async (req, res) => {
    try {
        const inventario = await Inventario.findByPk(req.params.id, {
            include: [{
                model: Producto,
                as: 'producto',
                include: [{
                    model: Categoria,
                    as: 'categoria'
                }]
            }]
        });

        if (!inventario) {
            return res.status(404).json({ error: "Inventario no encontrado" });
        }

        res.json(inventario);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al obtener inventario" });
    }
};

// Actualizar inventario (cuando se compra o se añade stock)
exports.actualizarInventario = async (req, res) => {
    try {
        const { cantidad, ubicacion } = req.body;

        const inventario = await Inventario.findByPk(req.params.id);

        if (!inventario) {
            return res.status(404).json({ error: "Inventario no encontrado" });
        }

        // Actualizar inventario
        await inventario.update({
            cantidad,
            ubicacion,
            fechaActualizacion: new Date()
        });

        // Actualizar también la cantidad en el producto
        const producto = await Producto.findByPk(inventario.productoId);
        if (producto) {
            await producto.update({ cantidad });
        }

        res.json({
            mensaje: "Inventario actualizado correctamente",
            inventario
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al actualizar inventario" });
    }
};

// Actualizar solo cantidad (para compras)
exports.actualizarCantidad = async (req, res) => {
    try {
        const { cantidadVendida } = req.body;

        const inventario = await Inventario.findByPk(req.params.id);

        if (!inventario) {
            return res.status(404).json({ error: "Inventario no encontrado" });
        }

        const nuevaCantidad = inventario.cantidad - cantidadVendida;

        if (nuevaCantidad < 0) {
            return res.status(400).json({ error: "Stock insuficiente" });
        }

        // Actualizar inventario
        await inventario.update({
            cantidad: nuevaCantidad,
            fechaActualizacion: new Date()
        });

        // Actualizar también en producto
        const producto = await Producto.findByPk(inventario.productoId);
        if (producto) {
            await producto.update({ cantidad: nuevaCantidad });
        }

        res.json({
            mensaje: "Cantidad actualizada correctamente",
            cantidadAnterior: inventario.cantidad + cantidadVendida,
            cantidadActual: nuevaCantidad,
            inventario
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al actualizar cantidad" });
    }
};
