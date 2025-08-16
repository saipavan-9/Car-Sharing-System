// middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

/**
 * Middleware to protect routes.
 * Checks for a valid JWT in the Authorization header.
 * Attaches the user object to req.user if valid.
 */
export const authMiddleware = async (req, res, next) => {
  let token;

  try {
    // ✅ Extract token from Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" });
    }

    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Find user by decoded ID, exclude password
    const user = await User.findById(decoded._id).select("-passwordHash");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    // ✅ Attach user object to request
    req.user = user;
    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    res.status(401).json({ message: "Token is not valid" });
  }
};
