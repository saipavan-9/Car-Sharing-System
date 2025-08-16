// src/context/NotificationContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import { useAuth } from "./AuthContext";
  import axios from "axios";

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [socket, setSocket] = useState(null);




useEffect(() => {
  if (user) {
    const newSocket = io("http://localhost:5000");
    setSocket(newSocket);

    newSocket.emit("register", user._id);

    newSocket.on("notification", (data) => {
      setNotifications((prev) => [data, ...prev]);
    });

    // Fetch persisted notifications from DB
    axios.get("http://localhost:5000/api/notifications", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    }).then(res => setNotifications(res.data))
      .catch(err => console.log(err));

    return () => {
      newSocket.disconnect();
    };
  }
}, [user]);




  const clearNotifications = () => setNotifications([]);

  return (
    <NotificationContext.Provider
      value={{ notifications, clearNotifications, socket }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext);
