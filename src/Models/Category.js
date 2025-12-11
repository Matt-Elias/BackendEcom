const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Categoria = sequelize.define("Categoria", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    nombreCategoria: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true, // Es opcional
    },
    estado: {
        type: DataTypes.ENUM("activo", "inactivo"),
        allowNull: false,
        defaultValue: "activo"
    }
}, {
    tableName: "categorias",
    timestamps: true
});

module.exports = Categoria;
