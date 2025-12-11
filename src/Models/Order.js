const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Usuario = require("./User");
const Carrito = require("./Cart");

const Order = sequelize.define("Order", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'usuarios',
            key: 'id'
        }
    },
    carritoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'carritos',
            key: 'id'
        }
    },
    fechaPedido: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    totalPedido: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    estadoPedido: {
        type: DataTypes.ENUM("pendiente", "completado", "cancelado"),
        allowNull: false,
        defaultValue: "pendiente"
    }
}, {
    tableName: "pedidos",
    timestamps: true
});

// Relaciones
Order.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });
Usuario.hasMany(Order, { foreignKey: 'usuarioId', as: 'pedidos' });

Order.belongsTo(Carrito, { foreignKey: 'carritoId', as: 'carrito' });
Carrito.hasMany(Order, { foreignKey: 'carritoId', as: 'pedidos' });

module.exports = Order;
