import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  createRide,
  getAvailableRides,
  getCompletedRidesForUser,
  searchRides,
  getRidesByDriver
} from "../controllers/rideController.js";

const router = express.Router();

router.post("/", authMiddleware, createRide);
router.get("/", getAvailableRides);
router.get("/completed", authMiddleware, getCompletedRidesForUser);
router.get("/search", authMiddleware, searchRides);
router.get("/myrides", authMiddleware, getRidesByDriver);

export default router;
