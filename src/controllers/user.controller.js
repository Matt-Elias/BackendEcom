const Usuario = require("../Models/User");
const bcrypt = require("bcrypt");
const { generarToken } = require("../utils/jwt");
const { enviarCorreo } = require("../cloudinary/email");

// Generar código de 6 dígitos
function generarCodigo() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Crear usuario (por admin)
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
            codigoPostal,
            // Los usuarios creados por admin los marcamos como verificados
            emailVerificado: true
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

// Login
exports.loginUsuario = async (req, res) => {
    try {
        const { correoElectronico, contrasena } = req.body;

        if (!correoElectronico || !contrasena) {
            return res.status(400).json({ 
                error: "Correo electrónico y contraseña son requeridos" 
            });
        }

        const usuario = await Usuario.findOne({ 
            where: { correoElectronico } 
        });

        if (!usuario) {
            return res.status(401).json({ 
                error: "Credenciales incorrectas" 
            });
        }

        // Solo bloquear si es cliente y no ha verificado su correo
        if (usuario.Rol === "cliente" && !usuario.emailVerificado) {
            return res.status(403).json({
                error: "Debes verificar tu correo antes de iniciar sesión"
            });
        }

        if (usuario.estado === "inactivo") {
            return res.status(403).json({ 
                error: "Usuario inactivo. Contacte al administrador" 
            });
        }

        const contrasenaValida = await bcrypt.compare(contrasena, usuario.contrasena);

        if (!contrasenaValida) {
            return res.status(401).json({ 
                error: "Credenciales incorrectas" 
            });
        }

        const token = generarToken(usuario);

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

// Registro público de cliente (con código de verificación por correo)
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

        if (!nombre || !apellidoPaterno || !apellidoMaterno || !correoElectronico || !contrasena) {
            return res.status(400).json({ 
                error: "Todos los campos obligatorios deben ser proporcionados" 
            });
        }

        const usuarioExistente = await Usuario.findOne({ 
            where: { correoElectronico } 
        });

        if (usuarioExistente) {
            return res.status(400).json({ 
                error: "El correo electrónico ya está registrado" 
            });
        }

        const contrasenaEncriptada = await bcrypt.hash(contrasena, 10);

        const codigo = generarCodigo();
        const expira = new Date(Date.now() + 15 * 60 * 1000); // 15 minutos

        const nuevoUsuario = await Usuario.create({
            nombre,
            apellidoPaterno,
            apellidoMaterno,
            correoElectronico,
            contrasena: contrasenaEncriptada,
            tipoUsuario: "cliente",
            Rol: "cliente",
            estadoPais,
            ciudad,
            direccion,
            codigoPostal,
            emailVerificado: false,
            codigoVerificacion: codigo,
            codigoVerificacionExpira: expira
        });

        await enviarCorreo({
            para: correoElectronico,
            asunto: "Verificación de cuenta",
            texto: `Hola ${nombre}, tu código de verificación es: ${codigo}. Este código expira en 15 minutos.`
        });

        res.status(201).json({
            mensaje: "Usuario registrado correctamente. Revisa tu correo para verificar la cuenta.",
            usuario: {
                id: nuevoUsuario.id,
                nombre: nuevoUsuario.nombre,
                correoElectronico: nuevoUsuario.correoElectronico,
                Rol: nuevoUsuario.Rol
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al registrar usuario" });
    }
};

// Verificar cuenta con código
exports.verificarCuenta = async (req, res) => {
    try {
        const { correoElectronico, codigo } = req.body;

        if (!correoElectronico || !codigo) {
            return res.status(400).json({
                error: "Correo electrónico y código son requeridos"
            });
        }

        const usuario = await Usuario.findOne({ where: { correoElectronico } });

        if (!usuario) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }

        if (usuario.emailVerificado) {
            return res.status(400).json({ error: "La cuenta ya está verificada" });
        }

        if (
            !usuario.codigoVerificacion || 
            usuario.codigoVerificacion !== codigo ||
            !usuario.codigoVerificacionExpira ||
            usuario.codigoVerificacionExpira < new Date()
        ) {
            return res.status(400).json({ error: "Código inválido o expirado" });
        }

        usuario.emailVerificado = true;
        usuario.codigoVerificacion = null;
        usuario.codigoVerificacionExpira = null;
        await usuario.save();

        const token = generarToken(usuario);

        res.json({
            mensaje: "Cuenta verificada correctamente",
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                correoElectronico: usuario.correoElectronico,
                Rol: usuario.Rol
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al verificar cuenta" });
    }
};

// Solicitar código de recuperación de contraseña
exports.solicitarCodigoRecuperacion = async (req, res) => {
    try {
        const { correoElectronico } = req.body;

        if (!correoElectronico) {
            return res.status(400).json({ error: "El correo electrónico es requerido" });
        }

        const usuario = await Usuario.findOne({ where: { correoElectronico } });

        // No revelamos si existe o no
        if (!usuario) {
            return res.json({
                mensaje: "Si el correo existe, se ha enviado un código de recuperación"
            });
        }

        const codigo = generarCodigo();
        const expira = new Date(Date.now() + 15 * 60 * 1000); // 15 min

        usuario.codigoRecuperacion = codigo;
        usuario.codigoRecuperacionExpira = expira;
        await usuario.save();

        await enviarCorreo({
            para: correoElectronico,
            asunto: "Recuperación de contraseña",
            texto: `Tu código para restablecer la contraseña es: ${codigo}. Expira en 15 minutos.`
        });

        res.json({
            mensaje: "Si el correo existe, se ha enviado un código de recuperación"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al solicitar código de recuperación" });
    }
};

// Restablecer contraseña con código
exports.restablecerContrasena = async (req, res) => {
    try {
        const { correoElectronico, codigo, nuevaContrasena } = req.body;

        if (!correoElectronico || !codigo || !nuevaContrasena) {
            return res.status(400).json({
                error: "Correo, código y nueva contraseña son requeridos"
            });
        }

        const usuario = await Usuario.findOne({ where: { correoElectronico } });

        if (!usuario) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }

        if (
            !usuario.codigoRecuperacion || 
            usuario.codigoRecuperacion !== codigo ||
            !usuario.codigoRecuperacionExpira ||
            usuario.codigoRecuperacionExpira < new Date()
        ) {
            return res.status(400).json({ error: "Código inválido o expirado" });
        }

        const contrasenaEncriptada = await bcrypt.hash(nuevaContrasena, 10);

        usuario.contrasena = contrasenaEncriptada;
        usuario.codigoRecuperacion = null;
        usuario.codigoRecuperacionExpira = null;

        await usuario.save();

        res.json({ mensaje: "Contraseña actualizada correctamente" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al restablecer contraseña" });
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
