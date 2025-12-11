const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Producto = require("./Product");

const Inventario = sequelize.define("Inventario", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    productoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'productos',
            key: 'id'
        }
    },
    cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    ubicacion: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    fechaActualizacion: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: "inventarios",
    timestamps: true
});

// Relación
Inventario.belongsTo(Producto, { foreignKey: 'productoId', as: 'producto' });
Producto.hasOne(Inventario, { foreignKey: 'productoId', as: 'inventario' });

module.exports = Inventario;
