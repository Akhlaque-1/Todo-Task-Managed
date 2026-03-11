import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function TodoList({ todos, dispatch }) {
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditingTitle(todo.title);
  };

  const saveEdit = (id) => {
    if (!editingTitle.trim()) return;
    dispatch({ type: "EDIT_TODO", payload: { id, title: editingTitle } });
    setEditingId(null);
    setEditingTitle("");
  };

  return (
    <div className="container">
      <h2>Todo List</h2>
      {todos.length === 0 && <p className="empty">No tasks yet!</p>}
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <div className="todo-left">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() =>
                  dispatch({ type: "TOGGLE_TODO", payload: todo.id })
                }
              />
              {editingId === todo.id ? (
                <input
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && saveEdit(todo.id)}
                />
              ) : (
                <span className={todo.completed ? "completed" : ""}>
                  {todo.title}
                </span>
              )}
            </div>

            <div className="todo-actions">
              {editingId === todo.id ? (
                <button onClick={() => saveEdit(todo.id)}>Save</button>
              ) : (
                <button onClick={() => startEdit(todo)}>Edit</button>
              )}
              <button
                className="delete-btn"
                onClick={() =>
                  dispatch({ type: "DELETE_TODO", payload: todo.id })
                }
              >
                Delete
              </button>
              <Link className="details-btn" to={`/tasks/${todo.id}`}>
                Details
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}