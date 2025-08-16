import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { addRating, getMyRatings } from "../controllers/ratingController.js";

const router = express.Router();

// POST rating → use controller
router.post("/", authMiddleware, addRating);

// GET ratings for logged-in user
router.get("/me", authMiddleware, getMyRatings);

export default router;
