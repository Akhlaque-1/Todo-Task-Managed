import React from "react";
import { useParams, Link } from "react-router-dom";

export default function TaskDetails({ todos }) {
  const { id } = useParams();
  const task = todos.find((todo) => todo.id === Number(id));

  if (!task) return <p className="container">Task not found</p>;

  return (
    <div className="container">
      <h2>Task Details</h2>
      <p><strong>Title:</strong> {task.title}</p>
      <p><strong>Status:</strong> {task.completed ? "Completed" : "Pending"}</p>
      <Link to="/todos">Back to List</Link>
    </div>
  );
}