const express = require("express");

const app = express();
const PORT = 3000;
const API_URL = process.env.API_URL || "http://localhost:8080/api";

app.use(express.static("public"));

app.get("/api/provincias", async (req, res) => {
  try {
    const respuesta = await fetch(`${API_URL}/provincias`);
    const datos = await respuesta.json();
    res.json(datos);
  } catch (error) {
    res.status(500).json({ error: "No se pudo conectar con la API" });
  }
});

app.listen(PORT, () => {
  console.log(`Interfaz Node lista en http://localhost:${PORT}`);
});
