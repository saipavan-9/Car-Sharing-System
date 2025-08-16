// src/components/Register.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", userType: "Rider" });
  const [error, setError] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" 
         style={{ background: "linear-gradient(135deg, #6fb1fc, #4364f7, #3f2b96)" }}>
      <div className="card shadow-lg p-5" style={{ maxWidth: "450px", width: "100%", borderRadius: "15px" }}>
        <h2 className="text-center text-primary fw-bold mb-4">Register</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-4">
            <select
              name="userType"
              value={form.userType}
              onChange={handleChange}
              className="form-select"
              required
            >
              <option value="Driver">Driver</option>
              <option value="Rider">Rider</option>
            </select>
          </div>
          <button
            type="submit"
            className="btn w-100 fw-bold"
            style={{ background: "linear-gradient(90deg, #4364f7, #6fb1fc)", border: "none", color: "white" }}
          >
            Register
          </button>
        </form>
        <p className="text-center mt-3 text-muted">
          Already have an account? <a href="/login" className="text-primary">Login</a>
        </p>
      </div>
    </div>
  );
}
