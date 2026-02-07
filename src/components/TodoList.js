import TodoItem from "./TodoItem";

function TodoList({ todos, toggleTodo, handleDragStart, handleDrop }) {
  return (
    <>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          handleDragStart={handleDragStart}
          handleDrop={handleDrop}
        />
      ))}
    </>
  );
}

export default TodoList;
