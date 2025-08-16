// src/pages/RateAfterRide.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function RateAfterRide() {
  const { token } = useAuth();
  const [completedRides, setCompletedRides] = useState([]);
  const [selected, setSelected] = useState(null);
  const [ratingValue, setRatingValue] = useState(5);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  const fetchCompletedRides = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/rides/completed`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setCompletedRides(data.filter(ride => !ride.hasRated));
    } catch (err) {
      console.error("Failed to fetch completed rides", err);
    }
  };

  const submitRating = async () => {
    if (!selected) return alert("Select a ride to rate");
    try {
      const res = await fetch(`http://localhost:5000/api/ratings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          rideId: selected.rideId,
          toUserId: selected.otherUserId,
          rating: ratingValue,
          comment,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Rating submitted successfully!");
        setSelected(null);
        setComment("");
        setRatingValue(5);
        fetchCompletedRides();
      } else {
        alert(data.message || "Failed to submit rating");
      }
    } catch (err) {
      console.error("Failed to submit rating", err);
    }
  };

  useEffect(() => {
    fetchCompletedRides();
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-3xl font-bold mb-6 text-center">Rate Your Ride Partners</h2>

      {completedRides.length === 0 ? (
        <p className="text-gray-500 text-center">No completed rides to rate.</p>
      ) : (
        completedRides.map((ride) => (
          <div
            key={ride.rideId}
            className="border rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition flex justify-between items-center"
          >
            <div>
              <p className="font-semibold text-lg">{ride.source} → {ride.destination}</p>
              <p className="text-gray-600 mt-1">
                Partner:{" "}
                <button
                  onClick={() => setSelected(ride)}
                  className="text-blue-600 font-semibold hover:underline focus:outline-none"
                >
                  {ride.otherUserName || "Unknown"} (Click to Rate)
                </button>
              </p>
            </div>
          </div>
        ))
      )}

      {selected && (
        <div className="mt-6 p-4 border-t border-gray-200 rounded-lg bg-gray-50 shadow-inner">
          <h3 className="text-xl font-bold mb-3">Rate {selected.otherUserName}</h3>

          <div className="flex items-center gap-3 mb-3">
            <label className="font-medium">Rating:</label>
            <input
              type="number"
              min="1"
              max="5"
              value={ratingValue}
              onChange={(e) => setRatingValue(Number(e.target.value))}
              className="border rounded w-16 p-1"
            />
            <span className="text-gray-500">/ 5</span>
          </div>

          <label className="block font-medium mb-1">Comment:</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your feedback..."
            className="w-full border rounded p-2 mb-3 focus:ring-2 focus:ring-blue-200"
          />

          <button
            onClick={submitRating}
            className="bg-blue-600 text-black px-5 py-2 rounded hover:bg-blue-700 transition"
          >
            Submit Rating
          </button>
        </div>
      )}

      {message && <p className="mt-4 text-green-600 font-medium text-center">{message}</p>}
    </div>
  );
}
