const Producto = require("../Models/Product");
const Categoria = require("../Models/Category");

// Crear
exports.crearProducto = async (req, res) => {
    try {
        const producto = await Producto.create(req.body);
        res.json(producto);
    } catch (error) {
        res.status(500).json({ error: "Error al crear producto" });
    }
};

// Obtener todos
exports.obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.findAll({
            include: [{
                model: Categoria,
                as: 'categoria',
                attributes: ['id', 'nombreCategoria']
            }]
        });
        res.json(productos);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener productos" });
    }
};

// Obtener uno
exports.obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findByPk(req.params.id, {
            include: [{
                model: Categoria,
                as: 'categoria'
            }]
        });
        if (!producto) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json(producto);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener producto" });
    }
};

// Actualizar
exports.actualizarProducto = async (req, res) => {
    try {
        const [updated] = await Producto.update(req.body, {
            where: { id: req.params.id }
        });
        if (updated) {
            res.json({ mensaje: "Producto actualizado" });
        } else {
            res.status(404).json({ error: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar producto" });
    }
};

// Actualizar completo (todos los atributos)
exports.actualizarProductoCompleto = async (req, res) => {
    try {
        const { 
            nombreProducto, 
            precio, 
            cantidad, 
            autor, 
            editorial, 
            noPaginas, 
            categoriaId, 
            imagenPng 
        } = req.body;

        // Validación básica
        if (!nombreProducto || !precio || !cantidad || !categoriaId) {
            return res.status(400).json({ 
                error: "Faltan campos obligatorios: nombreProducto, precio, cantidad, categoriaId" 
            });
        }

        const producto = await Producto.findByPk(req.params.id);
        
        if (!producto) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        await producto.update({
            nombreProducto,
            precio,
            cantidad,
            autor,
            editorial,
            noPaginas,
            categoriaId,
            imagenPng
        });

        res.json({ 
            mensaje: "Producto actualizado completamente",
            producto 
        });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar producto completo" });
    }
};

