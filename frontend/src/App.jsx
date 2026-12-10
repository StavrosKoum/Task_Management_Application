import { useState, useEffect } from 'react';
import TaskList from './components/TaskList';

const API_URL = 'http://localhost:8080/tasks';

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => setTasks(data));
  }, []);

  return (
    <div>
      <h1>Task Manager</h1>
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;