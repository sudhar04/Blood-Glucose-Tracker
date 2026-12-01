import "dotenv/config";
import express from "express";
import cors from "cors";

import healthRoutes from "./routes/healthRoutes.js";
import glucoseRoutes from "./routes/glucoseRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import pool from "./config/db.js";
import reportsRoutes from "./routes/reportsRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/health", healthRoutes);
app.use("/api/glucose", glucoseRoutes);
app.use("/api/reports", reportsRoutes);

// Database test endpoint
app.get("/api/db-test", async (_req, res) => {
  try {
    await pool.query("SELECT 1");

    res.status(200).json({
      message: "Database connected successfully!",
      time: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Database test failed:", error);

    res.status(500).json({
      message: "Database connection failed",
    });
  }
});

// Root endpoint
app.get("/", (_req, res) => {
  res.status(200).json({
    message: "Blood Glucose Tracker API is running",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Sweety backend running on http://localhost:${PORT}`);
});