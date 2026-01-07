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
    <div className="container mt-5">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        {["name","email","password","role","profession","hobbies","city"].map(field => (
          <div className="mb-3" key={field}>
            <input
              type={field==="password"?"password":"text"}
              name={field}
              placeholder={field}
              className="form-control"
              value={form[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <button className="btn btn-primary" type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
