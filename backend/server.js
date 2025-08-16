// server.js
import express from "express";
import http from "http";
import dotenv from "dotenv";
import cors from "cors";
import { Server } from "socket.io";
import connectDB from "./config/db.js";
import { errorHandler } from "./middleware/errorMiddleware.js";

import userRoutes from "./routes/authRoutes.js";
import rideRoutes from "./routes/rideRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import ratingRoutes from "./routes/ratingRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js"; // new

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// 🔌 Set up Socket.IO
export const io = new Server(server, {
  cors: {
    origin: "*", // change in production to frontend URL
    methods: ["GET", "POST"],
  },
});

// 🌐 In-memory user-session map
export const onlineUsers = {};

// 🎧 Socket listeners
io.on("connection", (socket) => {
  console.log("⚡ New user connected:", socket.id);

  // When frontend provides userId, register user for real-time notifications
  socket.on("register", (userId) => {
    onlineUsers[userId] = socket.id;
    console.log(`✅ User ${userId} registered with socket ${socket.id}`);
  });

  socket.on("disconnect", () => {
    for (const [uid, sid] of Object.entries(onlineUsers)) {
      if (sid === socket.id) {
        delete onlineUsers[uid];
        console.log(`❌ User ${uid} disconnected`);
        break;
      }
    }
  });
});

// 🔗 Routes
app.use("/api/auth", userRoutes);
app.use("/api/rides", rideRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/notifications", notificationRoutes); // new

// 🧯 Error Handler
app.use(errorHandler);

// 🚀 Launch
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
