import "./App.css";
import { useState } from "react";

import lightBg from "./images/lightmode.png";
import darkBg from "./images/darkmode.jpg";

import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterBar from "./components/FilterBar";

function App() {
  const [todos, setTodos] = useState([
  ]);

  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);
  const [draggedTodo, setDraggedTodo] = useState(null);

 // Add todo
const addTodo = (e) => {
  e.preventDefault();
  if (!text.trim()) return;

  setTodos(prevTodos => [
    { id: Date.now(), text, completed: false },
    ...prevTodos
  ]);

  setText("");
};


  // Toggle complete
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Clear completed
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  // Filter todos
  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const itemsLeft = todos.filter(todo => !todo.completed).length;

  // Drag start
  const handleDragStart = (todo) => {
    setDraggedTodo(todo);
  };

  // Drop
  const handleDrop = (targetTodo) => {
    if (!draggedTodo) return;

    const newList = [...todos];
    const fromIndex = newList.findIndex(t => t.id === draggedTodo.id);
    const toIndex = newList.findIndex(t => t.id === targetTodo.id);

    newList.splice(fromIndex, 1);
    newList.splice(toIndex, 0, draggedTodo);

    setTodos(newList);
    setDraggedTodo(null);
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div
        className="bg"
        style={{
          backgroundImage: `url(${darkMode ? darkBg : lightBg})`
        }}
      ></div>

      <div className="wrapper">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        <TodoInput text={text} setText={setText} addTodo={addTodo} />

        <div className="todo-card">
          <TodoList
            todos={filteredTodos}
            toggleTodo={toggleTodo}
            handleDragStart={handleDragStart}
            handleDrop={handleDrop}
          />

          <FilterBar
            itemsLeft={itemsLeft}
            filter={filter}
            setFilter={setFilter}
            clearCompleted={clearCompleted}
          />
        </div>

        <p className="drag-text">Drag and drop to reorder list</p>
      </div>
    </div>
  );
}

export default App;
