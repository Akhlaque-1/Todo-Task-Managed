import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Form({ dispatch }) {
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    dispatch({
      type: "ADD_TODO",
      payload: { id: Date.now(), title, completed: false },
    });

    setTitle("");
    navigate("/todos");
  };

  return (
    <div className="container">
      <h2>Add New Task</h2>
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>
    </div>
  );
}