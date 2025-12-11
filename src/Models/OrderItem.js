const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Order = require("./Order");
const Producto = require("./Product");

const OrderItem = sequelize.define("OrderItem", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    orderId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'pedidos',
            key: 'id'
        }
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
    precioUnitario: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    subtotalItem: {
        type: DataTypes.FLOAT,
        allowNull: false,
    }
}, {
    tableName: "items_pedido",
    timestamps: true
});

// Relaciones
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'pedido' });
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });

OrderItem.belongsTo(Producto, { foreignKey: 'productoId', as: 'producto' });
Producto.hasMany(OrderItem, { foreignKey: 'productoId', as: 'itemsPedido' });

module.exports = OrderItem;

