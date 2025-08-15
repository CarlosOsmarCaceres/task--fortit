import { useState } from 'react';
import { TrashIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

// Componente para mostrar una tarea individual
const TaskItem = ({ task, onUpdate, onDelete }) => {
    // Estado para controlar si estamos en modo edición
    const [isEditing, setIsEditing] = useState(false);
    // Estado para los datos de edición
    const [editData, setEditData] = useState({
        title: task.title,
        description: task.description
    });

    // Función para manejar el cambio de estado de la tarea
    const handleToggleComplete = () => {
        // Llamamos a la función onUpdate con el ID de la tarea y el nuevo estado
        onUpdate(task.id, { completed: !task.completed });
    };

    // Función para manejar la eliminación de la tarea
    const handleDelete = () => {
        // Llamamos a la función onDelete con el ID de la tarea
        onDelete(task.id);
    };

    // Función para iniciar la edición
    const handleEdit = () => {
        setIsEditing(true);
    };

    // Función para manejar los cambios en el formulario de edición
    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Función para guardar los cambios
    const handleSave = () => {
        onUpdate(task.id, editData);
        setIsEditing(false);
    };

    // Función para cancelar la edición
    const handleCancel = () => {
        setEditData({
            title: task.title,
            description: task.description
        });
        setIsEditing(false);
    };

    // Renderizamos el componente
    return (
        // Contenedor principal de la tarea
        <div className="task-item">
            {/* Contenido de la tarea */}
            <div className="task-content">
                {/* Checkbox para marcar la tarea como completa */}
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={handleToggleComplete}
                    className="task-checkbox"
                />

                {/* Información de la tarea */}
                <div className="task-info">
                    {isEditing ? (
                        // Formulario de edición
                        <div className="edit-form">
                            <input
                                type="text"
                                name="title"
                                value={editData.title}
                                onChange={handleEditChange}
                                className="edit-input"
                                placeholder="Título de la tarea"
                            />
                            <textarea
                                name="description"
                                value={editData.description}
                                onChange={handleEditChange}
                                className="edit-textarea"
                                placeholder="Descripción de la tarea"
                            />
                            <div className="edit-actions">
                                <button onClick={handleSave} className="button save-button">
                                    Guardar
                                </button>
                                <button onClick={handleCancel} className="button cancel-button">
                                    Cancelar
                                </button>
                            </div>
                        </div>
                    ) : (
                        // Vista normal de la tarea
                        <>
                            <h3 className={`task-title ${task.completed ? 'completed' : ''}`}>
                                {task.title}
                            </h3>
                            <p className="task-description">{task.description}</p>
                        </>
                    )}
                </div>
            </div>

            {/* Botones de acción */}
            <div className="task-actions">
                {!isEditing && (
                    // Botón para editar la tarea
                    <button
                        onClick={handleEdit}
                        className="edit-button"
                        aria-label="Editar tarea"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="task-icon"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                        </svg>
                    </button>
                )}
                {/* Botón para eliminar la tarea */}
                <button
                    onClick={handleDelete}
                    className="delete-button"
                    aria-label="Eliminar tarea"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="task-icon"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
};

// Exportamos el componente TaskItem
export default TaskItem; 