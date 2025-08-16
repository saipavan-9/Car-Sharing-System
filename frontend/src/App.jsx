import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { AuthProvider } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext"; // ✅ added
import PostRide from "./pages/PostRide";
import SearchRides from "./pages/SearchRides";
import ManageRequests from "./pages/ManageRequests";
import MyRequests from "./pages/MyRequests";
import RateAfterRide from "./pages/RateAfterRide";
import MyRatings from "./pages/MyRatings"; // ✅ new page
import MyRides from "./pages/MyRides";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider> {/* ✅ Wrap everything with notifications */}
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/post-ride" element={<PostRide />} />
            <Route path="/search-rides" element={<SearchRides />} />
            <Route path="/manage-requests" element={<ManageRequests />} />
            <Route path="/my-requests" element={<MyRequests />} />
            <Route path="/rate-after-ride" element={<RateAfterRide />} />
            <Route path="/my-ratings" element={<MyRatings />} /> 
            <Route path="/my-rides" element={<MyRides />} />
          </Routes>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
