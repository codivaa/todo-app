function TodoItem({ todo, toggleTodo, handleDragStart, handleDrop }) {
  return (
    <div
      className={`todo-row ${todo.completed ? "done" : ""}`}
      draggable
      onDragStart={() => handleDragStart(todo)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => handleDrop(todo)}
    >
      <span
        className={`circle ${todo.completed ? "checked" : ""}`}
        onClick={() => toggleTodo(todo.id)}
      >
        {todo.completed && "✓"}
      </span>
      <p>{todo.text}</p>
    </div>
  );
}

export default TodoItem;
