const Carrito = require("../Models/Cart");
const ItemCarrito = require("../Models/CartItem");
const Producto = require("../Models/Product");
const Usuario = require("../Models/User");

// Crear carrito (con productos)
exports.crearCarrito = async (req, res) => {
    try {
        const usuarioId = req.usuario.id; // Usuario autenticado
        const { productos } = req.body;
        // productos debe ser un array: [{ productoId: 1, cantidad: 2 }, { productoId: 3, cantidad: 1 }]

        // Verificar que el usuario exista
        const usuario = await Usuario.findByPk(usuarioId);
        if (!usuario) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }

        // Crear el carrito
        const carrito = await Carrito.create({
            usuarioId,
            totalProductos: 0,
            subtotal: 0
        });

        let totalProductos = 0;
        let subtotal = 0;

        // Agregar productos al carrito
        for (const item of productos) {
            const producto = await Producto.findByPk(item.productoId);
            
            if (!producto) {
                return res.status(404).json({ error: `Producto con ID ${item.productoId} no encontrado` });
            }

            if (producto.cantidad < item.cantidad) {
                return res.status(400).json({ error: `Stock insuficiente para ${producto.nombreProducto}` });
            }

            const subtotalItem = producto.precio * item.cantidad;

            await ItemCarrito.create({
                carritoId: carrito.id,
                productoId: producto.id,
                cantidad: item.cantidad,
                precioUnitario: producto.precio,
                subtotalItem
            });

            totalProductos += item.cantidad;
            subtotal += subtotalItem;
        }

        // Actualizar totales del carrito
        await carrito.update({ totalProductos, subtotal });

        // Obtener el carrito completo con sus items
        const carritoCompleto = await Carrito.findByPk(carrito.id, {
            include: [{
                model: ItemCarrito,
                as: 'items',
                include: [{
                    model: Producto,
                    as: 'producto',
                    attributes: ['id', 'nombreProducto', 'precio', 'autor']
                }]
            }]
        });

        res.json({
            mensaje: "Carrito creado correctamente",
            carrito: carritoCompleto
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al crear carrito" });
    }
};

// Obtener todos los carritos
exports.obtenerCarritos = async (req, res) => {
    try {
        let carritos;
        
        // Si es admin, ve todos los carritos
        if (req.usuario.Rol === "admin") {
            carritos = await Carrito.findAll({
                include: [
                    {
                        model: Usuario,
                        as: 'usuario',
                        attributes: ['id', 'nombre', 'apellidoPaterno', 'correoElectronico']
                    },
                    {
                        model: ItemCarrito,
                        as: 'items',
                        include: [{
                            model: Producto,
                            as: 'producto',
                            attributes: ['id', 'nombreProducto', 'precio']
                        }]
                    }
                ]
            });
        } else {
            // Cliente solo ve su carrito
            carritos = await Carrito.findAll({
                where: { usuarioId: req.usuario.id },
                include: [
                    {
                        model: Usuario,
                        as: 'usuario',
                        attributes: ['id', 'nombre', 'apellidoPaterno', 'correoElectronico']
                    },
                    {
                        model: ItemCarrito,
                        as: 'items',
                        include: [{
                            model: Producto,
                            as: 'producto',
                            attributes: ['id', 'nombreProducto', 'precio']
                        }]
                    }
                ]
            });
        }
        
        res.json(carritos);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al obtener carritos" });
    }
};


// Obtener un carrito específico
exports.obtenerCarrito = async (req, res) => {
    try {
        const carrito = await Carrito.findByPk(req.params.id, {
            include: [
                {
                    model: Usuario,
                    as: 'usuario',
                    attributes: ['id', 'nombre', 'apellidoPaterno', 'correoElectronico']
                },
                {
                    model: ItemCarrito,
                    as: 'items',
                    include: [{
                        model: Producto,
                        as: 'producto'
                    }]
                }
            ]
        });

        if (!carrito) {
            return res.status(404).json({ error: "Carrito no encontrado" });
        }

        if (req.usuario.Rol !== "admin" && carrito.usuarioId !== req.usuario.id) {
            return res.status(403).json({ error: "No tienes permiso para ver este carrito" });
        }

        res.json(carrito);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al obtener carrito" });
    }
};

// Actualizar carrito (agregar/modificar productos)
exports.actualizarCarrito = async (req, res) => {
    try {
        const { productos } = req.body;
        // productos: [{ productoId: 1, cantidad: 5 }, { productoId: 2, cantidad: 3 }]

        const carrito = await Carrito.findByPk(req.params.id);

        if (!carrito) {
            return res.status(404).json({ error: "Carrito no encontrado" });
        }

        if (req.usuario.Rol !== "admin" && carrito.usuarioId !== req.usuario.id) {
            return res.status(403).json({ error: "No tienes permiso para modificar este carrito" });
        }


        // Eliminar items anteriores
        await ItemCarrito.destroy({ where: { carritoId: carrito.id } });

        let totalProductos = 0;
        let subtotal = 0;

        // Agregar nuevos productos
        for (const item of productos) {
            const producto = await Producto.findByPk(item.productoId);
            
            if (!producto) {
                return res.status(404).json({ error: `Producto con ID ${item.productoId} no encontrado` });
            }

            if (producto.cantidad < item.cantidad) {
                return res.status(400).json({ error: `Stock insuficiente para ${producto.nombreProducto}` });
            }

            const subtotalItem = producto.precio * item.cantidad;

            await ItemCarrito.create({
                carritoId: carrito.id,
                productoId: producto.id,
                cantidad: item.cantidad,
                precioUnitario: producto.precio,
                subtotalItem
            });

            totalProductos += item.cantidad;
            subtotal += subtotalItem;
        }

        // Actualizar totales
        await carrito.update({ totalProductos, subtotal });

        // Obtener carrito actualizado
        const carritoActualizado = await Carrito.findByPk(carrito.id, {
            include: [{
                model: ItemCarrito,
                as: 'items',
                include: [{
                    model: Producto,
                    as: 'producto'
                }]
            }]
        });

        res.json({
            mensaje: "Carrito actualizado correctamente",
            carrito: carritoActualizado
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al actualizar carrito" });
    }
};

