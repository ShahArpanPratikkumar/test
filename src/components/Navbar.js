import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Student Portal</h2>

      <div>
        <NavLink to="/" className="link">
          Home
        </NavLink>

        <NavLink to="/students" className="link">
          Students
        </NavLink>

        <NavLink to="/add" className="link">
          Add Student
        </NavLink>

        <NavLink to="/counter" className="link">
          Counter
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;