import React, { useState } from "react";
import API from "../services/api";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "veteran",
    profession: "",
    hobbies: "",
    city: ""
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const response = await API.post("/auth/register", {
        ...form,
        hobbies: form.hobbies.split(",")
      });
      alert(response.data.message);
    } catch (err) {
      alert(err.response.data.message);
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
        width: "450px",
        borderRadius: "18px",
        boxShadow: "0 16px 40px rgba(0,0,0,0.2)",
        backgroundColor: "#ffffff",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
    >
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">🎖 VeteranMeet</h2>
        <p className="text-muted mb-0">Join and connect with the veteran community</p>
      </div>

      <form onSubmit={handleSubmit}>
        {["name", "email", "password", "role", "profession", "hobbies", "city"].map(
          (field) => (
            <div className="mb-3" key={field}>
              <input
                type={field === "password" ? "password" : "text"}
                name={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                className="form-control shadow-sm"
                value={form[field]}
                onChange={handleChange}
                required
                style={{
                  borderRadius: "12px",
                  padding: "0.8rem 1rem",
                  border: "1px solid #e2e8f0",
                  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                }}
                onFocus={(e) =>
                  (e.target.style.boxShadow = "0 0 8px rgba(59,130,246,0.4)")
                }
                onBlur={(e) => (e.target.style.boxShadow = "none")}
              />
            </div>
          )
        )}

        <button
          type="submit"
          className="btn w-100 fw-bold text-white mb-3"
          style={{
            background: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
            borderRadius: "50px",
            padding: "0.6rem 0",
            fontSize: "1rem",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          Register
        </button>
      </form>

      <div className="text-center mt-2">
        <small className="text-muted">
          Already have an account?{" "}
          <span className="text-primary" style={{ cursor: "pointer" }}>
            Login
          </span>
        </small>
      </div>
    </div>
  </div>
);

};

export default Register;
