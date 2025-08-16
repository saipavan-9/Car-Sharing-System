import jwt from "jsonwebtoken";

export const generateToken = (user) => {
  return jwt.sign(
    {
      _id: user._id, // ✅ always use _id
      name: user.name,
      userType: user.userType
    },
    process.env.JWT_SECRET,
    { expiresIn: "30d" }
  );
};
