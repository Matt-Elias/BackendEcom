const sequelize = require("./src/config/db");

require("./src/Models/User");
require("./src/Models/Category");
require("./src/Models/Product");
require("./src/Models/Inventory");
require("./src/Models/Cart"); 
require("./src/Models/CartItem");
require("./src/Models/Order"); // Agregar modelo de Pedido
require("./src/Models/OrderItem"); // Agregar modelo de Item del Pedido
require("./src/Models/Payments");
require("./src/Models/PaidLocation");
require("./src/Models/Shipment");

const app = require("./src/app");


sequelize.sync({ alter: true })
    .then(() => console.log("Modelos sincronizados"))
    .catch(err => console.log("Error al sincronizar modelos:", err));

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
