import Rating from "../models/Rating.js";
import Ride from "../models/Ride.js";
import Request from "../models/Request.js";
import User from "../models/User.js";

export const addRating = async (req, res) => {
  try {
    const { rideId, toUserId, rating, comment } = req.body;

    const ride = await Ride.findById(rideId);
    if (!ride) return res.status(404).json({ message: "Ride not found" });
    if (ride.status !== "Completed") return res.status(400).json({ message: "Ride is not completed yet" });

    const isDriver = ride.driverId.toString() === req.user._id.toString();
    const isRider = await Request.exists({ rideId, riderId: req.user._id, status: "Accepted" });

    if (!isDriver && !isRider) return res.status(403).json({ message: "You were not part of this ride" });

    const alreadyRated = await Rating.findOne({ rideId, fromUserId: req.user._id });
    if (alreadyRated) return res.status(400).json({ message: "You have already rated this ride" });

    const newRating = new Rating({ rideId, fromUserId: req.user._id, toUserId, rating, comment });
    await newRating.save();

    res.status(201).json(newRating);
  } catch (error) {
    console.error("Error adding rating:", error);
    res.status(500).json({ message: error.message });
  }
};

export const getMyRatings = async (req, res) => {
  try {
    const userId = req.user._id;
    const ratings = await Rating.find({ toUserId: userId })
      .populate("fromUserId", "name")
      .populate("rideId", "source destination departureTime")
      .lean();

    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
