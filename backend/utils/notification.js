import Notification from "../models/Notification.js";
import { io, onlineUsers } from "../server.js";

// Send a notification to a user
export const sendNotification = async (userId, type, message, rideId = null) => {
  const notification = await Notification.create({ userId, type, message, rideId });

  // Send real-time via Socket.IO if user online
  if (onlineUsers[userId.toString()]) {
    io.to(onlineUsers[userId.toString()]).emit("notification", notification);
  }

  return notification;
};
