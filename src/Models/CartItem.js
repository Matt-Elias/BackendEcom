const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Carrito = require("./Cart");
const Producto = require("./Product");

const ItemCarrito = sequelize.define("ItemCarrito", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    carritoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'carritos',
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
    tableName: "items_carrito",
    timestamps: true
});

// Relaciones
ItemCarrito.belongsTo(Carrito, { foreignKey: 'carritoId', as: 'carrito' });
Carrito.hasMany(ItemCarrito, { foreignKey: 'carritoId', as: 'items' });

ItemCarrito.belongsTo(Producto, { foreignKey: 'productoId', as: 'producto' });
Producto.hasMany(ItemCarrito, { foreignKey: 'productoId', as: 'itemsCarrito' });

module.exports = ItemCarrito;

