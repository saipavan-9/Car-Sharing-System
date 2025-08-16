// routes/notificationRoutes.js
import express from "express";
import {authMiddleware} from "../middleware/authMiddleware.js"; // ✅ Correct default import
import {
  getNotifications,
  markAsRead,
} from "../controllers/notificationController.js";

const router = express.Router();

// Get all notifications for logged-in user
router.get("/", authMiddleware, getNotifications);

// Mark notification as read
router.put("/:id/read", authMiddleware, markAsRead);

export default router;
