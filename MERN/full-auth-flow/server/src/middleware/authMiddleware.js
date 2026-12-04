import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || req.headers.Authorization;
    // Not found Auth header
    if (!authHeader || authHeader === "undefined" || !authHeader.startsWith("Bearer")) {
      return res.status(401).json({
        success: false,
        message: "Invalid or    missing JWT",
      });
    }

    // Extraxt token from authHeader "Bearer HJFHgfhkll8yiuh67hjk"
    const token = authHeader.split(" ")[1];
    // Not Found  token
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Invalid or missing JWT",
        });
    }
    
    // Verify jwt token
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    // Store decoded information in request
    req.user = decoded;
    next();
  } catch (error) {
     if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError" ||
      error.name === "NotBeforeError"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired JWT token",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export default authMiddleware;
