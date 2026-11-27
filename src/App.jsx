import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // Load saved todos from localStorage
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem("todos");
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch {
      return [];
    }
  });

  // Input state
  const [task, setTask] = useState("");

  // Edit states
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // Filter state
  const [filter, setFilter] = useState("All");

  // Save todos whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add a new task
  function addTodo() {
    if (task.trim() === "") return;

    const newTodo = {
      id: crypto.randomUUID(),
      title: task.trim(),
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setTask("");
  }

  // Delete a task
  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));

    if (editId === id) {
      setEditId(null);
      setEditText("");
    }
  }

  // Mark task as completed or active
  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  // Start editing
  function startEdit(todo) {
    setEditId(todo.id);
    setEditText(todo.title);
  }

  // Save edited task
  function saveEdit() {
    if (editText.trim() === "") return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === editId ? { ...todo, title: editText.trim() } : todo,
      ),
    );

    setEditId(null);
    setEditText("");
  }

  // Cancel editing
  function cancelEdit() {
    setEditId(null);
    setEditText("");
  }

  // Filter todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "Active") return !todo.completed;
    if (filter === "Completed") return todo.completed;
    return true;
  });

  // Statistics
  const totalTasks = todos.length;

  const activeTasks = todos.filter((todo) => !todo.completed).length;

  const completedTasks = todos.filter((todo) => todo.completed).length;

  return (
    <div className="app">
      <div className="todo-container">
        <h1>My Todo App</h1>
        <p className="subtitle">Organize your daily tasks</p>

        {/* Add Task */}
        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodo();
            }}
          />

          <button onClick={addTodo} className="add-btn">
            Add Task
          </button>
        </div>

        {/* Statistics */}
        <div className="stats">
          <div className="stat-card">
            <h2>{totalTasks}</h2>
            <p>Total</p>
          </div>

          <div className="stat-card">
            <h2>{activeTasks}</h2>
            <p>Active</p>
          </div>

          <div className="stat-card">
            <h2>{completedTasks}</h2>
            <p>Completed</p>
          </div>
        </div>

        {/* Filters */}
        <div className="filters">
          <button
            className={filter === "All" ? "active-filter" : ""}
            onClick={() => setFilter("All")}
          >
            All
          </button>

          <button
            className={filter === "Active" ? "active-filter" : ""}
            onClick={() => setFilter("Active")}
          >
            Active
          </button>

          <button
            className={filter === "Completed" ? "active-filter" : ""}
            onClick={() => setFilter("Completed")}
          >
            Completed
          </button>
        </div>

        {/* Todo List */}
        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className="todo-item">
              {editId === todo.id ? (
                <>
                  <input
                    className="edit-input"
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />

                  <button onClick={saveEdit} className="save-btn">
                    Save
                  </button>

                  <button onClick={cancelEdit} className="cancel-btn">
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <div className="todo-content">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />

                    <span className={todo.completed ? "completed" : ""}>
                      {todo.title}
                    </span>
                  </div>

                  <div className="actions">
                    <button
                      onClick={() => startEdit(todo)}
                      className="edit-btn"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>

        {/* Empty State */}
        {filteredTodos.length === 0 && (
          <p className="empty-message">
            {todos.length === 0
              ? "No tasks yet. Add your first task!"
              : "No tasks found in this filter."}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
