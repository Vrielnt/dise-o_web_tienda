// Importar las dependencias necesarias
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

// Inicializa la aplicación
const app = express();
app.use(bodyParser.json());
app.use(cors());

// Conectar a MongoDB (asegúrate de que MongoDB esté en ejecución en localhost)
mongoose.connect("mongodb://localhost:27017/TiendaDeMusica", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Validar la conexión
mongoose.connection.on("connected", () => {
  console.log("Conexión exitosa a MongoDB");
});
mongoose.connection.on("error", (error) => {
  console.error("Error al conectar a MongoDB:", error);
});

// Crear un esquema y modelo de ejemplo (puedes personalizarlo)
const inventorySchema = new mongoose.Schema({
  product_id: String,
  name: String,
  genre: String,
  type: String,
  price: Number,
  stock: Number,
  release_date: Date,
  supplier: String
});

const Inventory = mongoose.model("Inventory", inventorySchema);

// Ruta de prueba para obtener todos los productos
app.get("/inventory", async (req, res) => {
  try {
    const items = await Inventory.find();
    res.json(items);
  } catch (error) {
    res.status(500).send(error);
  }
});

// Iniciar el servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});