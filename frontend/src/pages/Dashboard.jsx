import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      {user && (
        <p>Welcome back, {user.name}! You are logged in as <b>{user.userType}</b>.</p>
      )}
    </div>
  );
}
