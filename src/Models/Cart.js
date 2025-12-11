const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Usuario = require("./User");

const Carrito = sequelize.define("Carrito", {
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
    totalProductos: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    subtotal: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0
    },
    estado: {
        type: DataTypes.ENUM("activo", "pagado", "cancelado"),
        allowNull: false,
        defaultValue: "activo"
    }
}, {
    tableName: "carritos",
    timestamps: true
});

// Relación
Carrito.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });
Usuario.hasMany(Carrito, { foreignKey: 'usuarioId', as: 'carritos' });

module.exports = Carrito;

