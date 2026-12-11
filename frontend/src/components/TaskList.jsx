function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return <p className="empty-message">No tasks yet.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className="task-item">
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;