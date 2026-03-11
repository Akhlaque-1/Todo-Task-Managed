import React from "react";

export default function Home({ todos }) {
  const allTodos = todos || []; // fallback to empty array

  const completedTasks = allTodos.filter((t) => t.completed);
  const pendingTasks = allTodos.filter((t) => !t.completed);

  return (
    <div className="container">
      <h2>Dashboard</h2>
      <div className="dashboard">
        <div className="dashboard-card completed">
          <h3>Completed Tasks</h3>
          <p>{completedTasks.length}</p>
        </div>
        <div className="dashboard-card pending">
          <h3>Pending Tasks</h3>
          <p>{pendingTasks.length}</p>
        </div>
      </div>
    </div>
  );
}