import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  riderId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  rideId: { type: mongoose.Schema.Types.ObjectId, ref: "Ride", required: true },
  status: { type: String, enum: ["Pending", "Accepted", "Rejected"], default: "Pending" },
}, { timestamps: true });

export default mongoose.model("Request", requestSchema);
