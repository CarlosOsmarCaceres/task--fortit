import { useState } from 'react';

const TaskForm = ({ onSubmit, initialTask = null }) => {
    const [title, setTitle] = useState(initialTask?.title || '');
    const [description, setDescription] = useState(initialTask?.description || '');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!title.trim()) {
            setError('Title is required');
            return;
        }

        onSubmit({
            title: title.trim(),
            description: description.trim(),
        });

        setTitle('');
        setDescription('');
    };

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <div className="form-group">
                <label htmlFor="title" className="form-label">
                    Title
                </label>
                <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="form-input"
                    placeholder="Enter task title"
                />
                {error && <p className="error-message">{error}</p>}
            </div>

            <div className="form-group">
                <label htmlFor="description" className="form-label">
                    Description
                </label>
                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="form-input"
                    rows="3"
                    placeholder="Enter task description (optional)"
                />
            </div>

            <button
                type="submit"
                className="button"
            >
                {initialTask ? 'Update Task' : 'Add Task'}
            </button>
        </form>
    );
};

export default TaskForm; 