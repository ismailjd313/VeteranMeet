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
    {/* NAVBAR */}
    <nav
      className="navbar navbar-expand-lg py-3"
      style={{
        background: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
        boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
        borderRadius: "0 0 14px 14px",
      }}
    >
      <div className="container">
        <Link
          className="navbar-brand fw-bold text-white fs-4"
          to="/"
          style={{ letterSpacing: "1px" }}
        >
          🎖 VeteranMeet
        </Link>

        <div className="ms-auto d-flex gap-2">
          <Link
            className="btn btn-outline-light fw-bold"
            to="/register"
            style={{
              borderRadius: "50px",
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Register
          </Link>

          <Link
            className="btn btn-light text-primary fw-bold"
            to="/login"
            style={{
              borderRadius: "50px",
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Login
          </Link>
        </div>
      </div>
    </nav>

    {/* ROUTES */}
    <Routes>
      <Route
        path="/"
        element={
          user ? <Dashboard user={user} /> : <Login setUser={setUser} />
        }
      />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login setUser={setUser} />} />
      <Route
        path="/dashboard"
        element={user ? <Dashboard user={user} /> : <Login setUser={setUser} />}
      />
      <Route
        path="*"
        element={
          <div className="text-center mt-5">
            <h3 className="text-muted">Page Not Found</h3>
          </div>
        }
      />
    </Routes>
  </Router>
);

}

export default App;
