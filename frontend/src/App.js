import { useState, useEffect } from "react";
import Dashboard from "./pages/Dashboard";
// import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";

function App() {
   const [user, setUser] = useState(() => {
    // ✅ Check if user exists in localStorage
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
    <Router>
      <nav className="navbar navbar-expand navbar-light bg-light">
        <Link className="navbar-brand ms-3" to="/">VeteranMeet</Link>
        <div className="ms-auto me-3">
          <Link className="btn btn-outline-primary me-2" to="/register">Register</Link>
          <Link className="btn btn-outline-success" to="/login">Login</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/" element={<h3 className="text-center mt-5">Welcome to VeteranMeet</h3>} />
        <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Login setUser={setUser} />} />
       

      </Routes>
    </Router>
  );
}

export default App;
