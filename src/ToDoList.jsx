import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

export default function ToDoList() {
  let [todos, setTodos] = useState(() => {
    let saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  let [newTodo, setNewTodo] = useState("");
  let [filter, setFilter] = useState("all");
  let [editId, setEditId] = useState(null);

  // 🔹 Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // ➕ Add / Update Task
  let addTask = () => {
    if (newTodo.trim() === "") return;

    if (editId) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, task: newTodo } : todo
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        { task: newTodo, id: uuidv4(), isDone: false },
      ]);
    }

    setNewTodo("");
  };

  // ❌ Delete
  let deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // ✅ Toggle Done
  let toggleDone = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };

  // ✏️ Edit
  let editTodo = (id) => {
    let todo = todos.find((t) => t.id === id);
    setNewTodo(todo.task);
    setEditId(id);
  };

  // 🔍 Filter logic
  let filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.isDone;
    if (filter === "pending") return !todo.isDone;
    return true;
  });

  return (
    <div className="container">
      <h1 className="title">ToDo Manager</h1>

      {/* Input */}
      <div className="input-section">
        <input
          className="input"
          placeholder="Enter your task..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button className="btn primary" onClick={addTask}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* Filters */}
      <div className="filters">
        <button onClick={() => setFilter("all")} className="btn">
          All
        </button>
        <button onClick={() => setFilter("completed")} className="btn">
          Completed
        </button>
        <button onClick={() => setFilter("pending")} className="btn">
          Pending
        </button>
      </div>

      {/* List */}
      <ul className="todo-list">
        {filteredTodos.length === 0 ? (
          <p className="empty">No tasks found</p>
        ) : (
          filteredTodos.map((todo) => (
            <li className="todo-item" key={todo.id}>
              <span className={todo.isDone ? "done" : ""}>
                {todo.task}
              </span>

              <div className="actions">
                <button
                  className="btn success"
                  onClick={() => toggleDone(todo.id)}
                >
                  {todo.isDone ? "Undo" : "Done"}
                </button>

                <button
                  className="btn"
                  onClick={() => editTodo(todo.id)}
                >
                  Edit
                </button>

                <button
                  className="btn danger"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}