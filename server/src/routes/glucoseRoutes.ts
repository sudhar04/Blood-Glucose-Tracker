import { Router } from "express";
import {
  getAllReadings,
  getReadingById,
  addReading,
  updateReading,
  removeReading,
} from "../controllers/glucoseController.js";

const router = Router();

// GET all glucose readings
router.get("/", getAllReadings);

// GET a single glucose reading
router.get("/:id", getReadingById);

// POST a new glucose reading
router.post("/", addReading);

// PUT update glucose reading
router.put("/:id", updateReading);

// DELETE glucose reading
router.delete("/:id", removeReading);

export default router;