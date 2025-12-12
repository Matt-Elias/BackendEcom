const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Usuario = sequelize.define("Usuario", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },

    apellidoPaterno: {
        type: DataTypes.STRING,
        allowNull: false
    },

    apellidoMaterno: {
        type: DataTypes.STRING,
        allowNull: false
    },

    correoElectronico: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },

    contrasena: {
        type: DataTypes.STRING,
        allowNull: false
    },

    tipoUsuario: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "cliente"
    },

    Rol: {
        type: DataTypes.ENUM("admin", "empleado", "cliente"),
        allowNull: false,
        defaultValue: "cliente"
    },

    estado: {
        type: DataTypes.ENUM("activo", "inactivo"),
        allowNull: false,
        defaultValue: "activo"
    },

    // Campos para verificación de correo y recuperación de contraseña
    emailVerificado: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },

    codigoVerificacion: {
        type: DataTypes.STRING,
        allowNull: true
    },

    codigoVerificacionExpira: {
        type: DataTypes.DATE,
        allowNull: true
    },

    codigoRecuperacion: {
        type: DataTypes.STRING,
        allowNull: true
    },

    codigoRecuperacionExpira: {
        type: DataTypes.DATE,
        allowNull: true
    },

    // Datos de dirección
    estadoPais: {
        type: DataTypes.STRING,
        allowNull: true
    },

    ciudad: {
        type: DataTypes.STRING,
        allowNull: true
    },

    direccion: {
        type: DataTypes.STRING,
        allowNull: true
    },

    codigoPostal: {
        type: DataTypes.STRING,
        allowNull: true
    }

}, {
    tableName: "usuarios",
    timestamps: true
});

module.exports = Usuario;
