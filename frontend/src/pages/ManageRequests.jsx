// src/components/ManageRequests.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function ManageRequests() {
  const { token, user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  if (!user || user.userType !== "Driver") {
    return <p className="p-6 text-danger text-center fw-bold">Only Drivers can view this page.</p>;
  }

  const fetchRequests = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/requests/driver", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch requests");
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

  async function updateRequestStatus(id, action) {
    try {
      const res = await fetch(`http://localhost:5000/api/requests/${id}/${action}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update status");
      fetchRequests();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p className="p-6 text-center">Loading requests...</p>;
  if (error) return <p className="p-6 text-danger text-center">{error}</p>;

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-start pt-5"
         style={{ background: "linear-gradient(135deg, #6fb1fc, #4364f7, #3f2b96)" }}>
      <div className="card shadow-lg p-4" style={{ maxWidth: "700px", width: "100%", borderRadius: "15px" }}>
        <h2 className="text-center text-primary fw-bold mb-4">Manage Ride Requests</h2>

        {requests.length === 0 ? (
          <p className="text-center text-secondary">No ride requests found.</p>
        ) : (
          requests.map(req => (
            <div key={req._id} className="border rounded p-3 mb-3 bg-light">
              <p className="fw-bold">{req.rider?.name || "Unknown Rider"} ({req.rider?.email || "No Email"})</p>
              <p>{req.ride?.source || "Unknown"} → {req.ride?.destination || "Unknown"}</p>
              <p>Status: <span className="text-capitalize">{req.status}</span></p>

              {req.status?.toLowerCase() === "pending" && (
                <div className="d-flex gap-2 mt-2">
                  <button
                    onClick={() => updateRequestStatus(req._id, "accept")}
                    className="btn btn-success flex-grow-1"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateRequestStatus(req._id, "reject")}
                    className="btn btn-danger flex-grow-1"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
