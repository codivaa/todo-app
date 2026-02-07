function TodoInput({ text, setText, addTodo }) {
  return (
    <form className="input-box" onSubmit={addTodo}>
      <span className="circle"></span>
      <input
        type="text"
        placeholder="Create a new todo..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </form>
  );
}

export default TodoInput;
