import React from "react";

import "../CSS/Navbar.css";

export default function Navbar({
  setPage,
}) {
  return (
    <div className="navbar">
      {/* Logo */}

      <div className="logo">
        3D OBJECT VIEWER
      </div>

      {/* Navigation Buttons */}

      <div className="nav-links">
        <button
          onClick={() => setPage("home")}
        >
          Home
        </button>

        <button
          onClick={() => setPage("3d")}
        >
          3D Objects
        </button>

        <button
          onClick={() => setPage("2d")}
        >
          2D Shapes
        </button>

        <button
          onClick={() => setPage("about")}
        >
          About
        </button>
      </div>
    </div>
  );
}