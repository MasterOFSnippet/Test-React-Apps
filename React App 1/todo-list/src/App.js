// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://nodejs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn Node.js
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;



import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    const trimmedTask = task.trim();
    if (!trimmedTask) return;

    const newTask = {
      id: Date.now(),
      text: trimmedTask,
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
    setTask("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="app">
      <h1>&#x1F4DD; To-Do List</h1>
      <div className="input-row">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="ADD YOUR TASK"
        />
        <button onClick={addTask}>Add</button>
      </div>

      {tasks.length === 0 ? (
        <p className="empty">No tasks yet. Start adding!</p>
      ) : (
        <ul className="list">
          {tasks.map((t) => (
            <li key={t.id} className={t.completed ? "item done" : "item"}>
              <span className="text" onClick={() => toggleTask(t.id)}>
                {t.text}
              </span>
              <div className="action">
                <button
                  onClick={() => toggleTask(t.id)}
                  title="Mark complete/incomplete"
                >
                  {t.completed ? "↺" : "✅"}
                </button>
                <button
                  onClick={() => deleteTask(t.id)}
                  title="Delete"
                >
                  🗑
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;