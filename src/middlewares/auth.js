const jwt = require("jsonwebtoken");
const Usuario = require("../Models/User");

// Middleware para verificar token JWT
exports.verificarAutenticacion = async (req, res, next) => {
    try {
        // Obtener token del header
        const token = req.headers.authorization?.split(" ")[1]; // Bearer TOKEN

        if (!token) {
            return res.status(401).json({ 
                error: "No se proporcionó token de autenticación" 
            });
        }

        // Verificar token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "clave_secreta_temporal");

        // Buscar usuario en la base de datos
        const usuario = await Usuario.findByPk(decoded.id);

        if (!usuario) {
            return res.status(401).json({ 
                error: "Usuario no encontrado" 
            });
        }

        // Verificar si el usuario está activo
        if (usuario.estado === "inactivo") {
            return res.status(403).json({ 
                error: "Usuario inactivo. Contacte al administrador" 
            });
        }

        // Agregar usuario a la request
        req.usuario = usuario;
        next();

    } catch (error) {
        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({ error: "Token inválido" });
        }
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({ error: "Token expirado" });
        }
        return res.status(500).json({ error: "Error al verificar autenticación" });
    }
};

// Middleware opcional: verificar que el usuario sea el mismo o admin
exports.verificarPropietarioOAdmin = async (req, res, next) => {
    try {
        const usuarioId = parseInt(req.params.id);
        
        if (req.usuario.id === usuarioId || req.usuario.Rol === "admin") {
            next();
        } else {
            return res.status(403).json({ 
                error: "No tienes permisos para realizar esta acción" 
            });
        }
    } catch (error) {
        return res.status(500).json({ error: "Error al verificar permisos" });
    }
};
