// src/components/MyRides.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { Link } from "react-router-dom";

export default function MyRides() {
  const { token } = useAuth();
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRides = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/rides/myrides", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRides(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRides();
  }, [token]);

  if (loading) return <p>Loading your rides...</p>;
  if (!rides.length) return <p>No rides posted yet.</p>;

  return (
    <div className="container mt-4">
      <h2>My Posted Rides</h2>
      <table className="table table-hover mt-3">
        <thead>
          <tr>
            <th>Source</th>
            <th>Destination</th>
            <th>Departure Time</th>
            <th>Available Seats</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rides.map((ride) => (
            <tr key={ride._id}>
              <td>{ride.source}</td>
              <td>{ride.destination}</td>
              <td>{new Date(ride.departureTime).toLocaleString()}</td>
              <td>{ride.availableSeats}</td>
              <td>{ride.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Link to="/post-ride" className="btn btn-primary mt-3">Post New Ride</Link>
    </div>
  );
}
