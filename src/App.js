import React, { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Shape2D from "./components/Shape2D";
import Shape3D from "./components/Shape3D";
import About from "./components/About";

export default function App() {
  const [page, setPage] =
    useState("home");

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
      }}
    >
      {/* Navbar */}

      <Navbar setPage={setPage} />

      {/* Pages */}

      {page === "home" && <Home />}

      {page === "3d" && <Shape3D />}

      {page === "2d" && <Shape2D />}

      {page === "about" && <About />}
    </div>
  );
}