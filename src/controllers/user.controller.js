const Usuario = require("../Models/User");
const bcrypt = require("bcrypt");

// Crear usuario
exports.crearUsuario = async (req, res) => {
    try {
        const { 
            nombre, 
            apellidoPaterno, 
            apellidoMaterno, 
            correoElectronico, 
            contrasena, 
            tipoUsuario, 
            Rol,
            estadoPais,
            ciudad,
            direccion,
            codigoPostal
        } = req.body;

        const contrasenaEncriptada = await bcrypt.hash(contrasena, 10);

        const nuevoUsuario = await Usuario.create({
            nombre,
            apellidoPaterno,
            apellidoMaterno,
            correoElectronico,
            contrasena: contrasenaEncriptada,
            tipoUsuario,
            Rol,
            estadoPais,
            ciudad,
            direccion,
            codigoPostal
        });

        res.json({
            mensaje: "Usuario creado correctamente",
            usuario: nuevoUsuario
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al crear usuario" });
    }
};

// Consultar usuarios
exports.obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.findAll();
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener usuarios" });
    }
};

// Actualizar datos del usuario (sin contraseña)
exports.actualizarUsuario = async (req, res) => {
    try {
        const { 
            nombre, 
            apellidoPaterno, 
            apellidoMaterno, 
            correoElectronico, 
            tipoUsuario, 
            Rol,
            estadoPais,
            ciudad,
            direccion,
            codigoPostal
        } = req.body;
        
        const usuario = await Usuario.findByPk(req.params.id);
        
        if (!usuario) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }

        await usuario.update({
            nombre,
            apellidoPaterno,
            apellidoMaterno,
            correoElectronico,
            tipoUsuario,
            Rol,
            estadoPais,
            ciudad,
            direccion,
            codigoPostal
        });

        res.json({ 
            mensaje: "Usuario actualizado correctamente",
            usuario 
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al actualizar usuario" });
    }
};

// Cambiar estado del usuario
exports.cambiarEstadoUsuario = async (req, res) => {
    try {
        // Debug: ver qué llega
        console.log("Body recibido:", req.body);
        console.log("Params:", req.params);

        const { estado } = req.body || {};

        if (!estado || !["activo", "inactivo"].includes(estado)) {
            return res.status(400).json({ 
                error: "Estado inválido. Debe ser 'activo' o 'inactivo'",
                recibido: req.body 
            });
        }

        const usuario = await Usuario.findByPk(req.params.id);
        
        if (!usuario) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }

        await usuario.update({ estado });

        res.json({ 
            mensaje: `Usuario ${estado === "activo" ? "activado" : "desactivado"} correctamente`,
            usuario 
        });
    } catch (error) {
        console.log("Error completo:", error);
        res.status(500).json({ error: "Error al cambiar estado del usuario" });
    }
};
