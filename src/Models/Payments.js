const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Order = require("./Order");
const Usuario = require("./User");

const Payments = sequelize.define("Payments", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    pedidoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'pedidos',
            key: 'id'
        }
    },
    usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'usuarios',
            key: 'id'
        }
    },
    monto: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    metodo_pago: {
        type: DataTypes.ENUM("tarjeta", "efectivo"),
        allowNull: false,
    },
    fecha_pago: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    estado_pago: {
        type: DataTypes.ENUM("activo", "inactivo"),
        defaultValue: "activo",
    }
}, {
    tableName: "pagos",
    timestamps: true
});

// Relaciones
Payments.belongsTo(Order, { foreignKey: "pedidoId", as: "pedido" });
Order.hasOne(Payments, { foreignKey: "pedidoId", as: "pago" });

Payments.belongsTo(Usuario, { foreignKey: "usuarioId", as: "usuario" });
Usuario.hasMany(Payments, { foreignKey: "usuarioId", as: "pagos" });

module.exports = Payments;

