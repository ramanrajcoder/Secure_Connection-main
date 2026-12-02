const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  // 1. Check the standard Authorization header (Bearer token)
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }
  // 2. Fallback: Check if 'token' is sent as a custom header
  else if (req.headers.token) {
    token = req.headers.token;
  }
  // 3. Fallback: Check if 'token' is sent in the request body (not recommended but works)
  else if (req.body && req.body.token) {
    token = req.body.token;
  }

  // 🚨 DEBUG LOG: This will print in your VS Code terminal so you know what Postman is sending
  console.log("Headers received by server:", req.headers);
  console.log("Token extracted by server:", token);

  if (!token) {
    return res.status(403).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(403).json({ message: "User not found" });
    }

    next();
  } catch (err) {
    console.log("JWT Error:", err.message);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

module.exports = { protect };
