import pool from "../config/db.js";

// Get all glucose readings
export const getAllGlucoseReadings = async () => {
  const result = await pool.query(
    "SELECT * FROM glucose_readings ORDER BY measured_at DESC"
  );

  return result.rows;
};

// Get glucose reading by ID
export const getGlucoseReadingById = async (id: number) => {
  const result = await pool.query(
    "SELECT * FROM glucose_readings WHERE id = $1",
    [id]
  );

  return result.rows[0];
};

// Create glucose reading
export const createGlucoseReading = async (
  glucoseValue: number,
  readingType: string,
  measuredAt: string,
  notes?: string
) => {
  const result = await pool.query(
    `INSERT INTO glucose_readings 
      (glucose_value, reading_type, measured_at, notes)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [glucoseValue, readingType, measuredAt, notes ?? null]
  );

  return result.rows[0];
};

// Update glucose reading
export const updateGlucoseReading = async (
  id: number,
  glucoseValue: number,
  readingType: string,
  measuredAt: string,
  notes?: string
) => {
  const result = await pool.query(
    `UPDATE glucose_readings
     SET glucose_value = $1,
         reading_type = $2,
         measured_at = $3,
         notes = $4
     WHERE id = $5
     RETURNING *`,
    [glucoseValue, readingType, measuredAt, notes ?? null, id]
  );

  return result.rows[0];
};

// Delete glucose reading
export const deleteGlucoseReading = async (id: number) => {
  const result = await pool.query(
    "DELETE FROM glucose_readings WHERE id = $1 RETURNING *",
    [id]
  );

  return result.rows[0];
};