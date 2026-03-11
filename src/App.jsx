// App.jsx
import React, { useReducer } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import TodoList from "./components/TodoList.jsx";
import Form from "./components/Form.jsx";
import TaskDetails from "./pages/TaskDetails.jsx";
import "./index.css";

// Initial state
const initialTodos = [];

// Reducer to manage tasks
function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [...state, action.payload];

    case "TOGGLE_TODO":
      return state.map((todo) =>
        todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
      );

    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.payload);

    case "EDIT_TODO":
      return state.map((todo) =>
        todo.id === action.payload.id ? { ...todo, title: action.payload.title } : todo
      );

    default:
      return state;
  }
}

export default function App() {
  const [todos, dispatch] = useReducer(todoReducer, initialTodos);

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        {/* Pass todos to Home for dashboard stats */}
        <Route path="/" element={<Home todos={todos} />} />
        <Route path="/todos" element={<TodoList todos={todos} dispatch={dispatch} />} />
        <Route path="/add" element={<Form dispatch={dispatch} />} />
        <Route path="/tasks/:id" element={<TaskDetails todos={todos} />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}