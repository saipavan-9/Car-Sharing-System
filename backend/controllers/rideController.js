import Ride from "../models/Ride.js";
import Request from "../models/Request.js";
import Rating from "../models/Rating.js";
import User from "../models/User.js";

// ==================== Helper ====================
const markPastRidesCompleted = async () => {
  const now = new Date();
  await Ride.updateMany(
    { departureTime: { $lt: now }, status: { $ne: "Completed" } },
    { $set: { status: "Completed" } }
  );
};

// ==================== Create Ride ====================
export const createRide = async (req, res) => {
  try {
    const { source, destination, departureTime, availableSeats } = req.body;
    const ride = new Ride({
      driverId: req.user._id,
      source,
      destination,
      departureTime,
      availableSeats,
      status: "Pending",
    });
    await ride.save();
    res.status(201).json(ride);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==================== Get Available Rides ====================
export const getAvailableRides = async (req, res) => {
  try {
    const rides = await Ride.find({
      status: "Pending",
      availableSeats: { $gt: 0 },
    }).lean();
    res.json(rides);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==================== Search Rides ====================
export const searchRides = async (req, res) => {
  const { source, destination } = req.query;

  if (!source || !destination) {
    return res.status(400).json({ message: "Please provide source and destination" });
  }

  try {
    const rides = await Ride.find({
  source: { $eq: source.trim() },
  destination: { $eq: destination.trim() },
  status: "Pending",
  availableSeats: { $gt: 0 },
}).lean();


    res.json(rides);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};




// ==================== Get Completed Rides (Ready for Rating) ====================
export const getCompletedRidesForUser = async (req, res) => {
  try {
    const userId = req.user._id;

    // Step 1: Auto-complete past rides
    await markPastRidesCompleted();

    // --- Rides as Driver ---
    const ridesAsDriver = await Ride.find({ driverId: userId, status: "Completed" }).lean();

    const driverResults = await Promise.all(
      ridesAsDriver.map(async (ride) => {
        const requests = await Request.find({ rideId: ride._id, status: "Accepted" })
          .populate("riderId", "name")
          .lean();

        const ratedRiders = await Rating.find({ rideId: ride._id, fromUserId: userId }).lean();
        const ratedRiderIds = ratedRiders.map((r) => r.toUserId.toString());

        return requests.map((r) => ({
          rideId: ride._id,
          source: ride.source,
          destination: ride.destination,
          otherUserId: r.riderId._id,
          otherUserName: r.riderId.name || "Unknown",
          hasRated: ratedRiderIds.includes(r.riderId._id.toString()),
        }));
      })
    );

    // --- Rides as Rider ---
    const requestsAsRider = await Request.find({ riderId: userId, status: "Accepted" })
      .populate({
        path: "rideId",
        populate: { path: "driverId", select: "name" },
      })
      .lean();

    const riderResults = await Promise.all(
      requestsAsRider.map(async (reqItem) => {
        const ride = reqItem.rideId;
        if (!ride || ride.status !== "Completed") return null;

        const ratedDriver = await Rating.findOne({ rideId: ride._id, fromUserId: userId }).lean();

        return {
          rideId: ride._id,
          source: ride.source,
          destination: ride.destination,
          otherUserId: ride.driverId._id,
          otherUserName: ride.driverId.name || "Unknown",
          hasRated: !!ratedDriver,
        };
      })
    );

    // Flatten arrays and filter nulls
    const completedRides = [...driverResults.flat(), ...riderResults.filter(Boolean)];

    res.json(completedRides);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// ==================== Submit Rating ====================
export const submitRating = async (req, res) => {
  try {
    const { rideId, toUserId, rating, comment } = req.body;
    const fromUserId = req.user._id;

    const ride = await Ride.findById(rideId);
    if (!ride) return res.status(404).json({ message: "Ride not found" });

    // Only allow rating after ride is completed
    if (ride.status !== "Completed") {
      return res.status(400).json({ message: "Ride is not completed yet" });
    }

    // Prevent duplicate rating
    const existing = await Rating.findOne({ rideId, fromUserId, toUserId });
    if (existing) return res.status(400).json({ message: "You have already rated this partner" });

    const newRating = new Rating({
      rideId,
      fromUserId,
      toUserId,
      rating,
      comment,
    });

    await newRating.save();
    res.status(201).json({ message: "Rating submitted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
// ==================== Get Rides Created by Driver ====================
export const getRidesByDriver = async (req, res) => {
  try {
    const driverId = req.user._id;

    const rides = await Ride.find({ driverId }).lean();

    if (!rides.length) {
      return res.status(404).json({ message: "No rides found for this driver" });
    }

    res.json(rides);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

