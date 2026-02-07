function FilterBar({ itemsLeft, filter, setFilter, clearCompleted }) {
  return (
    <div className="filter-bar">
      <span>{itemsLeft} items left</span>

      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          className={filter === "active" ? "active" : ""}
          onClick={() => setFilter("active")}
        >
          Active
        </button>

        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      <button className="clear" onClick={clearCompleted}>
        Clear Completed
      </button>
    </div>
  );
}

export default FilterBar;
