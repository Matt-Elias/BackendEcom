const express = require("express");
const cors = require("cors");

const app = express();

// Para recibir JSON
app.use(express.json());

// Permitir peticiones del frontend
app.use(cors());

// Importar rutas
const userRoutes = require("./routes/user.routes");
const categoriasRoutes = require("./routes/category.routes");
const productosRoutes = require("./routes/product.routes");
const inventariosRoutes = require("./routes/inventory.routes");
const carritosRoutes = require("./routes/cart.routes");
const orderRoutes = require("./routes/order.routes");  
const pagosRoutes = require("./routes/payments.routes");
const enviosRoutes = require("./routes/shipment.routes");


// Usar rutas
app.use("/api/usuarios", userRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/productos", productosRoutes);
app.use("/api/inventarios", inventariosRoutes);
app.use("/api/carritos", carritosRoutes);
app.use("/api/pedidos", orderRoutes);
app.use("/api/pagos", pagosRoutes);
app.use("/api/envios", enviosRoutes);   


app.use(express.urlencoded({ extended: true }));

module.exports = app;
