import { Request, Response } from "express";
import {
  getAllGlucoseReadings,
  getGlucoseReadingById,
  createGlucoseReading,
  updateGlucoseReading,
  deleteGlucoseReading,
} from "../services/glucoseService.js";

const VALID_SLOTS = [
  "morning",
  "after_breakfast",
  "after_lunch",
  "after_dinner",
];

// Validate date format and calendar validity
const isValidDate = (date: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const [year, month, day] = date.split("-").map(Number);

  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  return (
    parsedDate.getUTCFullYear() === year &&
    parsedDate.getUTCMonth() === month - 1 &&
    parsedDate.getUTCDate() === day
  );
};

// Get today's date in local server time
const getTodayDate = (): string => {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Validate glucose value
const isValidGlucoseValue = (value: unknown): boolean => {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 40 &&
    value <= 600
  );
};

// GET all readings
export const getAllReadings = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const readings = await getAllGlucoseReadings(userId);

    return res.status(200).json(readings);
  } catch (error) {
    console.error("Error fetching glucose readings:", error);

    return res.status(500).json({
      message: "Failed to fetch glucose readings",
    });
  }
};

// GET reading by ID
export const getReadingById = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const id = Number(req.params.id);

    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid reading ID" });
    }

    const reading = await getGlucoseReadingById(id, userId);

    if (!reading) {
      return res.status(404).json({ message: "Reading not found" });
    }

    return res.status(200).json(reading);
  } catch (error) {
    console.error("Error fetching glucose reading:", error);

    return res.status(500).json({
      message: "Failed to fetch glucose reading",
    });
  }
};

// POST create reading
export const addReading = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const { glucose_value, reading_slot, reading_date, notes } = req.body;

    // Validate glucose value
    if (!isValidGlucoseValue(glucose_value)) {
      return res.status(400).json({
        message: "Glucose value must be an integer between 40 and 600",
      });
    }

    // Validate reading slot
    if (!VALID_SLOTS.includes(reading_slot)) {
      return res.status(400).json({
        message: "Invalid reading slot",
      });
    }

    // Validate reading date
    if (
      typeof reading_date !== "string" ||
      !isValidDate(reading_date)
    ) {
      return res.status(400).json({
        message: "Invalid reading date. Use YYYY-MM-DD format",
      });
    }

    if (reading_date > getTodayDate()) {
      return res.status(400).json({
        message: "Future dates are not allowed",
      });
    }

    // Validate notes
    if (notes !== undefined && typeof notes !== "string") {
      return res.status(400).json({
        message: "Notes must be a string",
      });
    }

    const reading = await createGlucoseReading(
      userId,
      glucose_value,
      reading_slot,
      reading_date,
      notes
    );

    return res.status(201).json({
      message: "Glucose reading created successfully",
      data: reading,
    });
  } catch (error: any) {
    // PostgreSQL unique constraint violation
    if (error.code === "23505") {
      return res.status(409).json({
        message: "A reading already exists for this slot and date",
      });
    }

    console.error("Error creating glucose reading:", error);

    return res.status(500).json({
      message: "Failed to create glucose reading",
    });
  }
};

// PUT update reading
export const updateReading = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const id = Number(req.params.id);

    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid reading ID" });
    }

    const { glucose_value, reading_slot, reading_date, notes } = req.body;

    // Validate glucose value
    if (!isValidGlucoseValue(glucose_value)) {
      return res.status(400).json({
        message: "Glucose value must be an integer between 40 and 600",
      });
    }

    // Validate reading slot
    if (!VALID_SLOTS.includes(reading_slot)) {
      return res.status(400).json({
        message: "Invalid reading slot",
      });
    }

    // Validate reading date
    if (
      typeof reading_date !== "string" ||
      !isValidDate(reading_date)
    ) {
      return res.status(400).json({
        message: "Invalid reading date. Use YYYY-MM-DD format",
      });
    }

    if (reading_date > getTodayDate()) {
      return res.status(400).json({
        message: "Future dates are not allowed",
      });
    }

    // Validate notes
    if (notes !== undefined && typeof notes !== "string") {
      return res.status(400).json({
        message: "Notes must be a string",
      });
    }

    const reading = await updateGlucoseReading(
      id,
      userId,
      glucose_value,
      reading_slot,
      reading_date,
      notes
    );

    if (!reading) {
      return res.status(404).json({
        message: "Reading not found",
      });
    }

    return res.status(200).json({
      message: "Glucose reading updated successfully",
      data: reading,
    });
  } catch (error: any) {
    if (error.code === "23505") {
      return res.status(409).json({
        message: "A reading already exists for this slot and date",
      });
    }

    console.error("Error updating glucose reading:", error);

    return res.status(500).json({
      message: "Failed to update glucose reading",
    });
  }
};

// DELETE reading
export const removeReading = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const id = Number(req.params.id);

    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid reading ID" });
    }

    const reading = await deleteGlucoseReading(id, userId);

    if (!reading) {
      return res.status(404).json({
        message: "Reading not found",
      });
    }

    return res.status(200).json({
      message: "Glucose reading deleted successfully",
      data: reading,
    });
  } catch (error) {
    console.error("Error deleting glucose reading:", error);

    return res.status(500).json({
      message: "Failed to delete glucose reading",
    });
  }
};