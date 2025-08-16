import mongoose from "mongoose";

const rideSchema = new mongoose.Schema({
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  source: { type: String, required: true },
  destination: { type: String, required: true },
  departureTime: { type: Date, required: true },
  availableSeats: { type: Number, required: true },
  status: { type: String, enum: ["Pending", "Confirmed", "Completed"], default: "Pending" },
}, { timestamps: true });

export default mongoose.model("Ride", rideSchema);
