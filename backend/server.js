// Importamos las dependencias necesarias
const express = require('express');  // Framework web para Node.js
const cors = require('cors');        // Middleware para permitir peticiones entre diferentes dominios
const dotenv = require('dotenv');    // Para cargar variables de entorno

// Cargamos las variables de entorno desde el archivo .env
dotenv.config();

// Creamos una instancia de Express
const app = express();

// Configuramos el puerto desde las variables de entorno o usamos 5000 por defecto
const PORT = process.env.PORT || 5000;

// Middleware para permitir peticiones CORS (Cross-Origin Resource Sharing)
app.use(cors());

// Middleware para procesar datos JSON en las peticiones
app.use(express.json());

// Array para almacenar las tareas (simula una base de datos en memoria)
let tasks = [];

// Ruta GET para obtener todas las tareas
app.get('/api/tasks', (req, res) => {
    // Enviamos el array de tareas como respuesta
    res.json(tasks);
});

// Ruta POST para crear una nueva tarea
app.post('/api/tasks', (req, res) => {
    // Extraemos los datos de la tarea del cuerpo de la petición
    const { title, description } = req.body;

    // Validamos que el título no esté vacío
    if (!title) {
        return res.status(400).json({ error: 'El título es requerido' });
    }

    // Creamos un nuevo objeto de tarea con un ID único
    const newTask = {
        id: Date.now().toString(),  // Usamos timestamp como ID único
        title,
        description,
        completed: false
    };

    // Agregamos la nueva tarea al array
    tasks.push(newTask);

    // Enviamos la nueva tarea como respuesta con código 201 (Created)
    res.status(201).json(newTask);
});

// Ruta PUT para actualizar una tarea existente
app.put('/api/tasks/:id', (req, res) => {
    // Obtenemos el ID de la tarea desde los parámetros de la URL
    const { id } = req.params;
    // Extraemos los datos actualizados del cuerpo de la petición
    const { title, description, completed } = req.body;

    // Buscamos el índice de la tarea en el array
    const taskIndex = tasks.findIndex(task => task.id === id);

    // Si no encontramos la tarea, enviamos error 404
    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    // Actualizamos la tarea existente con los nuevos datos
    tasks[taskIndex] = {
        ...tasks[taskIndex],
        title: title || tasks[taskIndex].title,
        description: description || tasks[taskIndex].description,
        completed: completed !== undefined ? completed : tasks[taskIndex].completed
    };

    // Enviamos la tarea actualizada como respuesta
    res.json(tasks[taskIndex]);
});

// Ruta DELETE para eliminar una tarea
app.delete('/api/tasks/:id', (req, res) => {
    // Obtenemos el ID de la tarea desde los parámetros de la URL
    const { id } = req.params;

    // Buscamos el índice de la tarea en el array
    const taskIndex = tasks.findIndex(task => task.id === id);

    // Si no encontramos la tarea, enviamos error 404
    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    // Eliminamos la tarea del array
    tasks.splice(taskIndex, 1);

    // Enviamos una respuesta de éxito
    res.status(204).send();
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Iniciamos el servidor y escuchamos en el puerto especificado
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
}); 