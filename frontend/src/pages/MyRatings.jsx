// src/pages/MyRatings.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function MyRatings() {
  const { token } = useAuth();
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRatings = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/ratings/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch ratings");
      setRatings(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRatings();
  }, []);

  if (loading) return <p className="p-6 text-center">Loading ratings...</p>;
  if (error) return <p className="p-6 text-red-500 text-center">{error}</p>;

  return (
    <div
      className="min-vh-100 d-flex justify-content-center align-items-start pt-5"
      style={{ background: "linear-gradient(135deg, #6fb1fc, #4364f7, #3f2b96)" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{ maxWidth: "700px", width: "100%", borderRadius: "15px" }}
      >
        <h2 className="text-center text-primary fw-bold mb-4">My Ratings</h2>

        {ratings.length === 0 ? (
          <p className="text-center text-secondary">No ratings yet.</p>
        ) : (
          ratings.map((r, index) => (
            <div key={index} className="border rounded p-3 mb-3 bg-light">
              <p className="fw-bold">
                {r.rideId?.source || "Unknown"} → {r.rideId?.destination || "Unknown"}
              </p>
              <p className="text-sm text-secondary">
                From: {r.fromUserId?.name || "Unknown"} | Rating: ⭐ {r.rating}
              </p>
              {r.comment && (
                <p className="mt-1 text-gray-700 fst-italic">"{r.comment}"</p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
