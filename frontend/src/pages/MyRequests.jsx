// src/pages/MyRequests.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function MyRequests() {
  const { token, user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  if (!user || user.userType !== "Rider") {
    return <p className="p-6 text-red-500">Only Riders can view this page.</p>;
  }

  const fetchRequests = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/requests/rider`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setRequests(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (loading) return <p className="p-6">Loading your requests...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">My Ride Requests</h2>
      {requests.length === 0 ? (
        <p>You have not made any requests yet.</p>
      ) : (
        requests.map(req => (
          <div key={req._id} className="border p-3 mb-2 rounded">
            <p className="font-bold">{req.ride.source} → {req.ride.destination}</p>
            <p className="text-sm text-gray-500">
              Departure: {new Date(req.ride.departureTime).toLocaleString()}
            </p>
            <p>Status:{" "}
              <span className={
                req.status === "Accepted" ? "text-green-600" :
                req.status === "Rejected" ? "text-red-600" :
                "text-yellow-600"
              }>
                {req.status}
              </span>
            </p>
            {req.status === "Accepted" && req.ride.status === "Confirmed" && (
              <p className="text-green-700 text-sm mt-1">✅ Ride is confirmed!</p>
            )}
          </div>
        ))
      )}
    </div>
  );
}
