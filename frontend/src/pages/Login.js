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
    <div className="container mt-5">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>
        <button className="btn btn-success" type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
