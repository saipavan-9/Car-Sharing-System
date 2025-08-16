// src/pages/SearchRides.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function SearchRides() {
  const { token, user } = useAuth();
  const [search, setSearch] = useState({ source: "", destination: "" });
  const [rides, setRides] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = e => setSearch({ ...search, [e.target.name]: e.target.value });

  const handleSearch = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setRides([]);

    try {
      const res = await fetch(
  `http://localhost:5000/api/rides/search?source=${search.source}&destination=${search.destination}`,
  { headers: { Authorization: `Bearer ${token}` } } // if auth required
);

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Failed to fetch rides.");
      } else if (data.length === 0) {
        setMessage("No rides found for this exact source and destination.");
      } else {
        setRides(data);
      }
    } catch (err) {
      setMessage("Failed to fetch rides.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const requestRide = async rideId => {
    if (!user || user.userType !== "Rider") {
      alert("Only Riders can request rides");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ rideId }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.message || "Failed to send request");
      alert("Request sent!");
    } catch (err) {
      alert("Failed to send request");
      console.error(err);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex justify-content-center align-items-start pt-5"
      style={{ background: "linear-gradient(135deg, #6fb1fc, #4364f7, #3f2b96)" }}
    >
      <div className="card shadow-lg p-4" style={{ maxWidth: "700px", width: "100%", borderRadius: "15px" }}>
        <h2 className="text-center text-primary fw-bold mb-4">Search Rides</h2>

        <form onSubmit={handleSearch} className="d-flex gap-2 mb-4">
          <input
            type="text"
            name="source"
            placeholder="Source"
            onChange={handleChange}
            className="form-control flex-grow-1"
            required
          />
          <input
            type="text"
            name="destination"
            placeholder="Destination"
            onChange={handleChange}
            className="form-control flex-grow-1"
            required
          />
          <button type="submit" className="btn btn-primary px-4">Search</button>
        </form>

        {loading && <p className="text-center">Searching rides...</p>}
        {message && <p className="text-center text-secondary">{message}</p>}

        {rides.map(r => (
          <div
            key={r._id}
            className="border rounded p-3 mb-3 shadow-sm d-flex justify-content-between align-items-center bg-light hover-shadow transition"
          >
            <div>
              <p className="fw-bold">{r.source} → {r.destination}</p>
              <p className="text-sm text-secondary">{new Date(r.departureTime).toLocaleString()}</p>
              <p className="text-sm">Seats: {r.availableSeats}</p>
            </div>
            <button
              onClick={() => requestRide(r._id)}
              className="btn btn-success"
            >
              Request
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
