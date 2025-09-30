require("dotenv").config(); // Load .env before anything else
 // Confirm it loads correctly

const express = require("express");
const cors = require("cors");

const app = express();


// Connect to DB
require("./connections/conn");

// Middleware
app.use(express.json());
app.use(cors());

// Test Route
app.get("/", (req, res) => {
  res.send("Hello from backend side");
});

// Import Routes
const UserRoutes = require("./routes/user");
const BookRoutes = require("./routes/book");
const FavouriteRoutes = require("./routes/favourite");
const CartRoutes = require("./routes/cart");
const OrderRoutes = require("./routes/order");
const ContactRoutes = require("./routes/contact");
const SearchRoutes = require("./routes/search");
const GeminiRoutes=require("./routes/ai");
// Use Routes
app.use("/api/v1", UserRoutes);
app.use("/api/v1", BookRoutes);
app.use("/api/v1", FavouriteRoutes);
app.use("/api/v1", CartRoutes);
app.use("/api/v1", OrderRoutes);
app.use("/api/v1", ContactRoutes);
app.use("/api/v1", SearchRoutes);
app.use("/api/v1",GeminiRoutes);





// Handle Undefined Routes
app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});



