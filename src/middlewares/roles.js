// Middleware para verificar roles específicos
exports.verificarRol = (...rolesPermitidos) => {
    return (req, res, next) => {
        if (!req.usuario) {
            return res.status(401).json({ 
                error: "No autenticado" 
            });
        }

        if (!rolesPermitidos.includes(req.usuario.Rol)) {
            return res.status(403).json({ 
                error: "No tienes permisos para acceder a este recurso",
                rolRequerido: rolesPermitidos,
                tuRol: req.usuario.Rol
            });
        }

        next();
    };
};

// Middleware específicos para cada rol
exports.soloAdmin = (req, res, next) => {
    if (req.usuario.Rol !== "admin") {
        return res.status(403).json({ 
            error: "Solo administradores pueden acceder a este recurso" 
        });
    }
    next();
};

exports.adminOEmpleado = (req, res, next) => {
    if (req.usuario.Rol !== "admin" && req.usuario.Rol !== "empleado") {
        return res.status(403).json({ 
            error: "Solo administradores o empleados pueden acceder a este recurso" 
        });
    }
    next();
};

