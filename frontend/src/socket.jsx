// src/socket.js
import { io } from "socket.io-client";

// Create socket instance but don't connect immediately
export const socket = io("http://localhost:5000", {
  autoConnect: false, // we'll connect after login
});

export const registerUser = (userId) => {
  socket.emit("register", userId);
};
