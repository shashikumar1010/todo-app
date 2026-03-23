
import React, { useState, useEffect } from "react"; 
import "./App.css";

function App() {
  const [task,setTask] = useState("");
  const [todos, setTodos] = useState([])

  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, task]);
    setTask("");
  };

  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos"));
    if (storedTodos) {
      setTodos(storedTodos);
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  return (
  <div className="container">
    <h1>Todo App</h1>

    <div className="input-group">
      <input
        type="text"
        value={task}
        placeholder="Enter task"
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>
    </div>

    <ul>
      {todos.map((todo, index) => (
        <li key={index}>
          {todo}
          <button
            className="delete-btn"
            onClick={() => deleteTodo(index)}
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  </div>

);
}
export default App;
