import { useState } from 'react';

function TaskForm({ onAddTask }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        onAddTask({ title, description });
        setTitle('');
        setDescription('');
    }

    return (
            <form className="task-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
                maxLength={100}
            />
            <textarea
                placeholder="Description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={255}
            />
            <button type="submit">Add Task</button>
        </form>
    );
}

export default TaskForm;