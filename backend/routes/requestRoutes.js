import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  createRequest,
  getDriverRequests,
  acceptRequest,
  rejectRequest,
  getRiderRequests
} from "../controllers/requestController.js";

const router = express.Router();

// Rider creates a new request
router.post("/", authMiddleware, createRequest);

// Driver: get all requests for this driver
router.get("/driver", authMiddleware, getDriverRequests);

// Rider: get all requests made by this rider
router.get("/rider", authMiddleware, getRiderRequests);

// Driver accepts a request
router.put("/:id/accept", authMiddleware, acceptRequest);

// Driver rejects a request
router.put("/:id/reject", authMiddleware, rejectRequest);

export default router;
