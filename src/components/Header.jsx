import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <nav className="nav-container">
        <Link to="/">Home</Link>
        <Link to="/todos">Todo List</Link>
        <Link to="/add">Add Task</Link>
      </nav>
    </header>
  );
}