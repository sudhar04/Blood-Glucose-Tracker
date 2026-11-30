import { Request, Response } from "express";
import {
  getAllGlucoseReadings,
  getGlucoseReadingById,
  createGlucoseReading,
  updateGlucoseReading,
  deleteGlucoseReading,
} from "../services/glucoseService.js";

// GET all readings
export const getAllReadings = async (_req: Request, res: Response) => {
  try {
    const readings = await getAllGlucoseReadings();
    res.status(200).json(readings);
  } catch (error) {
    console.error("Error fetching glucose readings:", error);
    res.status(500).json({ message: "Failed to fetch glucose readings" });
  }
};

// GET reading by ID
export const getReadingById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid reading ID" });
    }

    const reading = await getGlucoseReadingById(id);

    if (!reading) {
      return res.status(404).json({ message: "Reading not found" });
    }

    res.status(200).json(reading);
  } catch (error) {
    console.error("Error fetching glucose reading:", error);
    res.status(500).json({ message: "Failed to fetch glucose reading" });
  }
};

// POST create reading
export const addReading = async (req: Request, res: Response) => {
  try {
    const { glucose_value, reading_type, measured_at, notes } = req.body;

    if (
      glucose_value === undefined ||
      !reading_type ||
      !measured_at ||
      !Number.isFinite(Number(glucose_value))
    ) {
      return res.status(400).json({
        message: "glucose_value, reading_type and measured_at are required",
      });
    }

    const reading = await createGlucoseReading(
      Number(glucose_value),
      reading_type,
      measured_at,
      notes
    );

    res.status(201).json({
      message: "Glucose reading created successfully",
      data: reading,
    });
  } catch (error) {
    console.error("Error creating glucose reading:", error);
    res.status(500).json({ message: "Failed to create glucose reading" });
  }
};

// PUT update reading
export const updateReading = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid reading ID" });
    }

    const { glucose_value, reading_type, measured_at, notes } = req.body;

    if (
      glucose_value === undefined ||
      !reading_type ||
      !measured_at ||
      !Number.isFinite(Number(glucose_value))
    ) {
      return res.status(400).json({
        message: "glucose_value, reading_type and measured_at are required",
      });
    }

    const reading = await updateGlucoseReading(
      id,
      Number(glucose_value),
      reading_type,
      measured_at,
      notes
    );

    if (!reading) {
      return res.status(404).json({ message: "Reading not found" });
    }

    res.status(200).json({
      message: "Glucose reading updated successfully",
      data: reading,
    });
  } catch (error) {
    console.error("Error updating glucose reading:", error);
    res.status(500).json({ message: "Failed to update glucose reading" });
  }
};

// DELETE reading
export const removeReading = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid reading ID" });
    }

    const reading = await deleteGlucoseReading(id);

    if (!reading) {
      return res.status(404).json({ message: "Reading not found" });
    }

    res.status(200).json({
      message: "Glucose reading deleted successfully",
      data: reading,
    });
  } catch (error) {
    console.error("Error deleting glucose reading:", error);
    res.status(500).json({ message: "Failed to delete glucose reading" });
  }
};