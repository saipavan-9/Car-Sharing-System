// src/components/PostRide.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function PostRide() {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ source: "", destination: "", departureTime: "", availableSeats: 1 });
  const [error, setError] = useState("");

  if (!user || user.userType !== "Driver") {
    return <p className="p-6 text-danger text-center fw-bold">Only Drivers can post rides.</p>;
  }

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/rides", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" 
         style={{ background: "linear-gradient(135deg, #6fb1fc, #4364f7, #3f2b96)" }}>
      <div className="card shadow-lg p-5" style={{ maxWidth: "500px", width: "100%", borderRadius: "15px" }}>
        <h2 className="text-center text-primary fw-bold mb-4">Post a Ride</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="source"
              placeholder="Source"
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="destination"
              placeholder="Destination"
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="datetime-local"
              name="departureTime"
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-4">
            <input
              type="number"
              name="availableSeats"
              min="1"
              placeholder="Seats Available"
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <button
            type="submit"
            className="btn w-100 fw-bold"
            style={{ background: "linear-gradient(90deg, #4364f7, #6fb1fc)", border: "none", color: "white" }}
          >
            Post Ride
          </button>
        </form>
      </div>
    </div>
  );
}
