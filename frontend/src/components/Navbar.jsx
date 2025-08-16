// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";
import { Car, LogOut, Bell } from "lucide-react";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { notifications, clearNotifications } = useNotifications();
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3">
      <div className="container">
        {/* Brand */}
        <Link to="/" className="navbar-brand d-flex align-items-center text-primary fw-bold">
          <Car size={28} className="me-2" /> Car Sharing System
        </Link>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar links */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">

            <li className="nav-item">
              <Link className="nav-link text-primary" to="/">Home</Link>
            </li>

            {user?.userType === "Driver" && (
              <>
                <li className="nav-item"><Link className="nav-link text-primary" to="/post-ride">Post Ride</Link></li>
                <li className="nav-item"><Link className="nav-link text-primary" to="/manage-requests">Manage Requests</Link></li>
                <li className="nav-item"><Link className="nav-link text-primary" to="/my-ratings">View Ratings</Link></li>
                <li className="nav-item"><Link className="nav-link text-primary" to="/my-rides">View Rides</Link></li>
              </>
            )}

            {user?.userType === "Rider" && (
              <>
                <li className="nav-item"><Link className="nav-link text-primary" to="/search-rides">Search Rides</Link></li>
                <li className="nav-item"><Link className="nav-link text-primary" to="/my-requests">My Requests</Link></li>
                <li className="nav-item"><Link className="nav-link text-primary" to="/rate-after-ride">Rate Rides</Link></li>
              </>
            )}

            {user && (
              <li className="nav-item dropdown">
                <button
                  className="btn position-relative me-3"
                  onClick={() => setShowDropdown(!showDropdown)}
                  style={{ background: "transparent", border: "none" }}
                >
                  <Bell size={20} className="text-primary" />
                  {notifications.length > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {notifications.length}
                    </span>
                  )}
                </button>
                {showDropdown && (
                  <ul className="dropdown-menu dropdown-menu-end show shadow p-2">
                    <li className="d-flex justify-content-between align-items-center px-2 mb-2 border-bottom">
                      <span className="fw-bold">Notifications</span>
                      <button onClick={clearNotifications} className="btn btn-link p-0 text-primary">Clear</button>
                    </li>
                    {notifications.length === 0 ? (
                      <li className="px-2 text-muted">No notifications</li>
                    ) : (
                      notifications.map((n, idx) => (
                        <li key={idx} className="px-2 py-1 border-bottom">{n.message}</li>
                      ))
                    )}
                  </ul>
                )}
              </li>
            )}

            {!user ? (
              <>
                <li className="nav-item"><Link className="nav-link text-primary" to="/login">Login</Link></li>
                <li className="nav-item"><Link className="nav-link btn btn-primary ms-2" to="/register">Register</Link></li>
              </>
            ) : (
              <li className="nav-item d-flex align-items-center ms-2">
                <span className="me-3 text-muted">Hi, {user.name}</span>
                <button onClick={handleLogout} className="btn btn-outline-danger d-flex align-items-center gap-1">
                  <LogOut size={18} /> Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
