const jwt = require("jsonwebtoken");

// Generar token JWT
exports.generarToken = (usuario) => {
    const payload = {
        id: usuario.id,
        correoElectronico: usuario.correoElectronico,
        Rol: usuario.Rol,
        nombre: usuario.nombre
    };

    return jwt.sign(payload, process.env.JWT_SECRET || "clave_secreta_temporal", {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d"
    });
};

// Verificar token JWT
exports.verificarToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET || "clave_secreta_temporal");
    } catch (error) {
        return null;
    }
};

