import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import Counter from "./components/Counter";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      {/* Particle Background */}
      <div className="particles">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: Math.random() * 100 + "%",
              animationDelay: Math.random() * 10 + "s",
              animationDuration: 10 + Math.random() * 10 + "s",
            }}
          ></span>
        ))}
      </div>

      {/* 3D Background */}
<div className="bg-3d">
  {Array.from({ length: 8 }).map((_, i) => (
    <div key={i} className="cube"></div>
  ))}
</div>

      <Navbar />

      <div className="container">
        <Routes>

          <Route
            path="/"
            element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Home />
              </motion.div>
            }
          />

          <Route
            path="/students"
            element={
              <motion.div initial={{ x: 100 }} animate={{ x: 0 }}>
                <Students />
              </motion.div>
            }
          />

          <Route
            path="/add"
            element={
              <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
                <AddStudent />
              </motion.div>
            }
          />

          <Route
            path="/counter"
            element={
              <motion.div initial={{ y: 50 }} animate={{ y: 0 }}>
                <Counter />
              </motion.div>
            }
          />

        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;