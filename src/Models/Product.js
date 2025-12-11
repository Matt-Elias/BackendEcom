const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Categoria = require("./Category");

const Producto = sequelize.define("Producto", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    nombreProducto: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    precio: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    autor: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    editorial: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    noPaginas: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    categoriaId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'categorias',
            key: 'id'
        }
    },
    imagenPng: {
        type: DataTypes.STRING, // Guardarás la ruta o URL de la imagen
        allowNull: true,
    },
    estado: {
        type: DataTypes.ENUM("activo", "inactivo"),
        allowNull: false,
        defaultValue: "activo"
    }
}, {
    tableName: "productos",
    timestamps: true
});

// Relación
Producto.belongsTo(Categoria, { foreignKey: 'categoriaId', as: 'categoria' });
Categoria.hasMany(Producto, { foreignKey: 'categoriaId', as: 'productos' });

module.exports = Producto;