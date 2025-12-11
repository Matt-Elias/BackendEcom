const Categoria = require("../Models/Category");

// Crear
exports.crearCategoria = async (req, res) => {
    try {
        const categoria = await Categoria.create(req.body);
        res.json(categoria);
    } catch (error) {
        res.status(500).json({ error: "Error al crear categoría" });
    }
};

// Obtener todas
exports.obtenerCategorias = async (req, res) => {
    try {
        const categorias = await Categoria.findAll();
        res.json(categorias);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener categorías" });
    }
};

// Obtener una
exports.obtenerCategoria = async (req, res) => {
    try {
        const categoria = await Categoria.findByPk(req.params.id);
        if (!categoria) {
            return res.status(404).json({ error: "Categoría no encontrada" });
        }
        res.json(categoria);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener categoría" });
    }
};

// Actualizar
exports.actualizarCategoria = async (req, res) => {
    try {
        const [updated] = await Categoria.update(req.body, {
            where: { id: req.params.id }
        });
        if (updated) {
            res.json({ mensaje: "Categoría actualizada" });
        } else {
            res.status(404).json({ error: "Categoría no encontrada" });
        }
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar categoría" });
    }
};

