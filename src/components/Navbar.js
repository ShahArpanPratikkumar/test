import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [dark, setDark] = useState(false);

  const toggleMode = () => {
    setDark(!dark);
    document.body.classList.toggle("dark");
  };

  return (
    <nav className="navbar">
      <h2>Student Portal</h2>

      <div>
        <NavLink to="/" className="link">Home</NavLink>
        <NavLink to="/students" className="link">Students</NavLink>
        <NavLink to="/add" className="link">Add</NavLink>
        <NavLink to="/counter" className="link">Counter</NavLink>

        <button onClick={toggleMode} className="mode-btn">
          {dark ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;