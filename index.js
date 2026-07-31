const express = require('express');
const app = express();

// OBLIGATORIO: Permite que Express lea JSON enviado en el body (POST/PUT)
app.use(express.json());

// 1. GET - Probar lectura
app.get('/api/prueba', (req, res) => {
  res.status(200).json({
    mensaje: "Respuesta GET recibida con éxito"
  });
});

// 2. POST - Probar creación enviando un JSON en el Body
app.post('/api/prueba', (req, res) => {
  const datosRecibidos = req.body;

  res.status(201).json({
    mensaje: "Respuesta POST recibida",
    datos: datosRecibidos
  });
});

// 3. PUT - Probar actualización enviando un ID en la URL
app.put('/api/prueba/:id', (req, res) => {
  const { id } = req.params;
  const datosNuevos = req.body;

  res.status(200).json({
    mensaje: `Respuesta PUT: Actualizando ID ${id}`,
    datos: datosNuevos
  });
});

// 4. DELETE - Probar eliminación enviando un ID en la URL
app.delete('/api/prueba/:id', (req, res) => {
  const { id } = req.params;

  res.status(200).json({
    mensaje: `Respuesta DELETE: Recurso con ID ${id} eliminado`
  });
});

// Iniciar servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});