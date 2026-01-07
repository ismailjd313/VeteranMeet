import React, { useState } from "react";
import API from "../services/api";

const Login = ({ setUser }) => {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await API.post("/auth/login", form);

    alert(response.data.message);

    // ✅ Save user in localStorage
    localStorage.setItem("user", JSON.stringify(response.data.user));

    // ✅ Also update user state in App.js
    setUser(response.data.user);

    // ✅ Redirect to dashboard
    window.location.href = "/dashboard";

  } catch (err) {
    const message = err.response ? err.response.data.message : err.message;
    alert(message);
  }
};




  return (
  <div
    className="d-flex justify-content-center align-items-center vh-100"
    style={{
      background: "linear-gradient(135deg, #3B82F6, #111827)",
    }}
  >
    <div
      className="card p-4"
      style={{
        width: "400px",
        borderRadius: "18px",
        boxShadow: "0 16px 40px rgba(0,0,0,0.2)",
        backgroundColor: "#ffffff",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
    >
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">🎖 VeteranMeet</h2>
        <p className="text-muted mb-0">Connect and engage with the veteran community</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="form-control shadow-sm"
            value={form.email}
            onChange={handleChange}
            required
            style={{
              borderRadius: "12px",
              padding: "0.8rem 1rem",
              border: "1px solid #e2e8f0",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            }}
            onFocus={e => (e.target.style.boxShadow = "0 0 8px rgba(59,130,246,0.4)")}
            onBlur={e => (e.target.style.boxShadow = "none")}
          />
        </div>

        <div className="mb-4">
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control shadow-sm"
            value={form.password}
            onChange={handleChange}
            required
            style={{
              borderRadius: "12px",
              padding: "0.8rem 1rem",
              border: "1px solid #e2e8f0",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            }}
            onFocus={e => (e.target.style.boxShadow = "0 0 8px rgba(59,130,246,0.4)")}
            onBlur={e => (e.target.style.boxShadow = "none")}
          />
        </div>

        <button
          type="submit"
          className="btn w-100 fw-bold text-white"
          style={{
            background: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
            borderRadius: "50px",
            padding: "0.6rem 0",
            fontSize: "1rem",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          Login
        </button>
      </form>

      <div className="text-center mt-3">
        <small className="text-muted">
          Don't have an account? <span className="text-primary" style={{ cursor: "pointer" }}>Register</span>
        </small>
      </div>
    </div>
  </div>
);

};

export default Login;
