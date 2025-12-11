const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Payments = require("./Payments");

const PaidLocation = sequelize.define("PaidLocation", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    paymentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "pagos",
            key: "id"
        }
    },
    lugarPago: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    tokenPago: {
        type: DataTypes.STRING(20),
        allowNull: false,
    }
}, {
    tableName: "pagos_efectivo",
    timestamps: true
});

// Relación 1:1 con pago
PaidLocation.belongsTo(Payments, { foreignKey: "paymentId", as: "pago" });
Payments.hasOne(PaidLocation, { foreignKey: "paymentId", as: "pagoEfectivo" });

module.exports = PaidLocation;

