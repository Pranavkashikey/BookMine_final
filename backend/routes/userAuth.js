const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {
    // Correct the typo in 'Authorization'
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Extract the token after "Bearer "

    if (token == null) {
        return res.status(401).json({ message: "Authentication token required" });
    }

    // Verify the token using the secret key
    jwt.verify(token, "bookStore123", (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Token expired. Please sign in again." });
        }
        req.user = user; // Attach the user information to the request object
        next(); // Proceed to the next middleware or route handler
    });
};

module.exports = { authenticateToken };
