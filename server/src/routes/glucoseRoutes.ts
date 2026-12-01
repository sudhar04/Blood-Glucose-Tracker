import { Router } from "express";
import {
  getAllReadings,
  getReadingById,
  addReading,
  updateReading,
  removeReading,
} from "../controllers/glucoseController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = Router();

// Protect all glucose routes
router.use(protect);

// GET all glucose readings
router.get("/", getAllReadings);

// GET a single glucose reading
router.get("/:id", getReadingById);

// POST a new glucose reading
router.post("/", addReading);

// PUT update glucose reading
router.patch("/:id", updateReading);

// DELETE glucose reading
router.delete("/:id", removeReading);

export default router;