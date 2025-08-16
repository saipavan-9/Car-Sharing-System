import Request from "../models/Request.js";
import Notification from "../models/Notification.js";
import Ride from "../models/Ride.js";
import { io, onlineUsers } from "../server.js";
import { sendNotification } from "../utils/notification.js";

// Rider creates a ride request
export const createRequest = async (req, res) => {
  try {
    const { rideId } = req.body;
    const ride = await Ride.findById(rideId);
    if (!ride) return res.status(404).json({ message: "Ride not found" });

    const request = await Request.create({ riderId: req.user._id, rideId, status: "Pending" });

    // Notify driver (Socket.io + DB)
    const notificationMessage = `${req.user.name} requested a ride from ${ride.source} to ${ride.destination}.`;
    await sendNotification(ride.driverId, "rideRequest", notificationMessage, ride._id);

    if (onlineUsers[ride.driverId.toString()]) {
      const notification = await Notification.findOne({ userId: ride.driverId }).sort({ createdAt: -1 });
      io.to(onlineUsers[ride.driverId.toString()]).emit("notification", notification);
    }

    res.status(201).json({ message: "Request created", request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Driver accepts a request
export const acceptRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id).populate("rideId riderId");
    if (!request) return res.status(404).json({ message: "Request not found" });
    if (request.rideId.driverId.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Not authorized" });
    if (request.rideId.availableSeats <= 0) return res.status(400).json({ message: "No seats available" });

    request.status = "Accepted";
    await request.save();

    request.rideId.availableSeats -= 1;
    if (request.rideId.availableSeats === 0) request.rideId.status = "Confirmed";
    await request.rideId.save();

    // Notify rider
    const notificationMessage = `Your ride from ${request.rideId.source} to ${request.rideId.destination} has been accepted!`;
    await sendNotification(request.riderId._id, "accepted", notificationMessage, request.rideId._id);

    if (onlineUsers[request.riderId._id.toString()]) {
      const notification = await Notification.findOne({ userId: request.riderId._id }).sort({ createdAt: -1 });
      io.to(onlineUsers[request.riderId._id.toString()]).emit("notification", notification);
    }

    res.json({ message: "Request accepted", request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Driver rejects a request
export const rejectRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id).populate("rideId riderId");
    if (!request) return res.status(404).json({ message: "Request not found" });
    if (request.rideId.driverId.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Not authorized" });

    request.status = "Rejected";
    await request.save();

    // Notify rider
    const notificationMessage = `Your ride from ${request.rideId.source} to ${request.rideId.destination} has been rejected.`;
    await sendNotification(request.riderId._id, "rejected", notificationMessage, request.rideId._id);

    if (onlineUsers[request.riderId._id.toString()]) {
      const notification = await Notification.findOne({ userId: request.riderId._id }).sort({ createdAt: -1 });
      io.to(onlineUsers[request.riderId._id.toString()]).emit("notification", notification);
    }

    res.json({ message: "Request rejected", request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get requests for driver
export const getDriverRequests = async (req, res) => {
  try {
    if (req.user.userType !== "Driver") return res.status(403).json({ message: "Not authorized" });

    const requests = await Request.find()
      .populate("riderId", "name email")
      .populate({
        path: "rideId",
        match: { driverId: req.user._id },
      })
      .lean();

    const driverRequests = [];
    for (const r of requests) {
      if (r.rideId) {
        const notifications = await Notification.find({ rideId: r.rideId._id }).lean();
        driverRequests.push({
          _id: r._id,
          rider: r.riderId,
          ride: r.rideId,
          status: r.status,
          notifications,
        });
      }
    }
    res.json(driverRequests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get requests for rider
export const getRiderRequests = async (req, res) => {
  try {
    if (req.user.userType !== "Rider") return res.status(403).json({ message: "Not authorized" });
    const requests = await Request.find({ riderId: req.user._id }).populate("rideId").lean();
    res.json(requests.map(r => ({ _id: r._id, status: r.status, ride: r.rideId })));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
