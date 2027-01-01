
const express = require("express");
const path = require("path");
require("dotenv").config();

const connectDB = require("./config/db");
const toolRoutes = require("./routes/toolRoutes");

const app = express();
const PORT = process.env.PORT || 10000;
const counterRoutes = require("./routes/counterRoutes");


// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

// API routes
app.use("/api/tools", toolRoutes);
app.use("/api/counter", counterRoutes);
// Static frontend
app.use(express.static(path.join(__dirname, "public")));

// Start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Startup failed:", error);
    process.exit(1);
  }
};

startServer();
