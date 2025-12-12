const Usuario = require("../Models/User");
const bcrypt = require("bcrypt");
const { generarToken } = require("../utils/jwt");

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
            usuario: {
                id: nuevoUsuario.id,
                nombre: nuevoUsuario.nombre,
                correoElectronico: nuevoUsuario.correoElectronico,
                Rol: nuevoUsuario.Rol
            }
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
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                correoElectronico: usuario.correoElectronico,
                Rol: usuario.Rol
            }
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al actualizar usuario" });
    }
};

// Cambiar estado del usuario
exports.cambiarEstadoUsuario = async (req, res) => {
    try {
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
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                estado: usuario.estado
            }
        });
    } catch (error) {
        console.log("Error completo:", error);
        res.status(500).json({ error: "Error al cambiar estado del usuario" });
    }
};

exports.loginUsuario = async (req, res) => {
    try {
        const { correoElectronico, contrasena } = req.body;

        // Validar campos requeridos
        if (!correoElectronico || !contrasena) {
            return res.status(400).json({ 
                error: "Correo electrónico y contraseña son requeridos" 
            });
        }

        // Buscar usuario por correo
        const usuario = await Usuario.findOne({ 
            where: { correoElectronico } 
        });

        if (!usuario) {
            return res.status(401).json({ 
                error: "Credenciales incorrectas" 
            });
        }

        // Verificar si el usuario está activo
        if (usuario.estado === "inactivo") {
            return res.status(403).json({ 
                error: "Usuario inactivo. Contacte al administrador" 
            });
        }

        // Verificar contraseña
        const contrasenaValida = await bcrypt.compare(contrasena, usuario.contrasena);

        if (!contrasenaValida) {
            return res.status(401).json({ 
                error: "Credenciales incorrectas" 
            });
        }

        // Generar token JWT
        const token = generarToken(usuario);

        // Responder con token y datos del usuario (sin contraseña)
        res.json({
            mensaje: "Inicio de sesión exitoso",
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                apellidoPaterno: usuario.apellidoPaterno,
                apellidoMaterno: usuario.apellidoMaterno,
                correoElectronico: usuario.correoElectronico,
                Rol: usuario.Rol,
                tipoUsuario: usuario.tipoUsuario,
                estado: usuario.estado
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al iniciar sesión" });
    }
};

exports.registrarUsuario = async (req, res) => {
    try {
        const { 
            nombre, 
            apellidoPaterno, 
            apellidoMaterno, 
            correoElectronico, 
            contrasena,
            estadoPais,
            ciudad,
            direccion,
            codigoPostal
        } = req.body;

        // Validar campos requeridos
        if (!nombre || !apellidoPaterno || !apellidoMaterno || !correoElectronico || !contrasena) {
            return res.status(400).json({ 
                error: "Todos los campos obligatorios deben ser proporcionados" 
            });
        }

        // Verificar si el correo ya existe
        const usuarioExistente = await Usuario.findOne({ 
            where: { correoElectronico } 
        });

        if (usuarioExistente) {
            return res.status(400).json({ 
                error: "El correo electrónico ya está registrado" 
            });
        }

        // Encriptar contraseña
        const contrasenaEncriptada = await bcrypt.hash(contrasena, 10);

        // Crear usuario (siempre como cliente en el registro público)
        const nuevoUsuario = await Usuario.create({
            nombre,
            apellidoPaterno,
            apellidoMaterno,
            correoElectronico,
            contrasena: contrasenaEncriptada,
            tipoUsuario: "cliente",
            Rol: "cliente", // Siempre cliente en registro
            estadoPais,
            ciudad,
            direccion,
            codigoPostal
        });

        // Generar token
        const token = generarToken(nuevoUsuario);

        res.status(201).json({
            mensaje: "Usuario registrado correctamente",
            token,
            usuario: {
                id: nuevoUsuario.id,
                nombre: nuevoUsuario.nombre,
                apellidoPaterno: nuevoUsuario.apellidoPaterno,
                correoElectronico: nuevoUsuario.correoElectronico,
                Rol: nuevoUsuario.Rol
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al registrar usuario" });
    }
};

// Obtener perfil del usuario autenticado
exports.obtenerPerfil = async (req, res) => {
    try {
        const usuario = await Usuario.findByPk(req.usuario.id, {
            attributes: { exclude: ["contrasena"] }
        });

        res.json(usuario);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener perfil" });
    }
};
