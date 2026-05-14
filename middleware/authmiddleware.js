const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // 🔍 Debug (baad me hata sakte ho)
    console.log("HEADERS:", req.headers);

    const authHeader = req.headers.authorization;

    // ❌ Token missing
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "No token provided"
      });
    }

    // ❌ Wrong format
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Invalid token format (Use: Bearer TOKEN)"
      });
    }

    // 🔐 Extract token
    const token = authHeader.split(" ")[1];

    if (!token || token === "null" || token === "undefined") {
      return res.status(401).json({
        success: false,
        message: "Token missing or invalid"
      });
    }

    // 🔑 Verify token
    const decoded = jwt.verify(token, "mysecretkey");

    // ❌ Payload check
    if (!decoded || !decoded.id) {
      return res.status(401).json({
        success: false,
        message: "Invalid token payload (id missing)"
      });
    }

    // ✅ FINAL: sirf required data attach karo
    req.user = {
      id: decoded.id,
      email: decoded.email
    };

    next();

  } catch (error) {
    console.log("JWT ERROR 👉", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
      error: error.message
    });
  }
};

module.exports = authMiddleware;