const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Pedido = require("./Order");
const Usuario = require("./User");

const Shipment = sequelize.define("Shipment", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    id_pedido: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    id_usuario: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    direccion_entrega: {
        type: DataTypes.STRING,
        allowNull: false
    },

    zona_reparto: {
        type: DataTypes.STRING,
        allowNull: false
    },

    fecha_salida_estimada: {
        type: DataTypes.STRING,
        allowNull: false
    },

    fecha_entrega_estimada: {
        type: DataTypes.STRING,
        allowNull: false
    },

    codigo_seguimiento: {
        type: DataTypes.STRING,
        allowNull: false
    },

    estado_envio: {
        type: DataTypes.ENUM("pendiente", "en_camino", "entregado", "cancelado"),
        allowNull: false,
        defaultValue: "pendiente"
    }

}, {
    tableName: "shipments",
    timestamps: true
});

// Relaciones (opcional)
Shipment.belongsTo(Pedido, { foreignKey: "id_pedido" });
Shipment.belongsTo(Usuario, { foreignKey: "id_usuario" });

module.exports = Shipment;
