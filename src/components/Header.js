function Header({ darkMode, setDarkMode }) {
  return (
    <div className="top">
      <h1>TODO</h1>
      <span className="moon" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️" : "🌙"}
      </span>
    </div>
  );
}

export default Header;
