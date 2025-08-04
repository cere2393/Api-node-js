const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json()); // Middleware para parsear JSON

// Base de datos en memoria
let tareas = [
    { id: 1, titulo: 'Estudiar Node.js' },
    { id: 2, titulo: 'Hacer ejercicio' }
];
let siguienteId = 3;

// GET /tareas → listar todas
app.get('/tareas', (req, res) => {
    res.json(tareas);
});

// GET /tareas/:id → obtener una tarea por id
app.get('/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tarea = tareas.find(t => t.id === id);

    if (!tarea) return res.status(404).json({ mensaje: 'Tarea no encontrada' });
    res.json(tarea);
});

// POST /tareas → crear nueva tarea
app.post('/tareas', (req, res) => {
    const { titulo } = req.body;
    if (!titulo) return res.status(400).json({ mensaje: 'El título es requerido' });

    const nuevaTarea = { id: siguienteId++, titulo };
    tareas.push(nuevaTarea);
    res.status(201).json(tareas); // Devuelve todas las tareas
});

// PUT /tareas/:id → actualizar una tarea
app.put('/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tarea = tareas.find(t => t.id === id);

    if (!tarea) return res.status(404).json({ mensaje: 'Tarea no encontrada' });

    const { titulo } = req.body;
    if (titulo) tarea.titulo = titulo;

    res.json(tarea);
});

// DELETE /tareas/:id → eliminar una tarea
app.delete('/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = tareas.findIndex(t => t.id === id);

    if (index === -1) return res.status(404).json({ mensaje: 'Tarea no encontrada' });

    tareas.splice(index, 1);
    res.status(204).send(); // No content
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`API corriendo en http://localhost:${PORT}`);
});
