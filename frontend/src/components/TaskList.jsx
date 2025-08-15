import { useState, useEffect } from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onUpdateTask, onDeleteTask }) => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    if (loading) return <div className="container">Cargando tareas...</div>;
    if (error) return <div className="error-message">{error}</div>;

    return (
        <div className="task-list">
            <h2>Tareas</h2>
            {tasks.length === 0 ? (
                <p>No hay tareas pendientes</p>
            ) : (
                <div className="tasks-grid">
                    {tasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onUpdate={onUpdateTask}
                            onDelete={onDeleteTask}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TaskList; 