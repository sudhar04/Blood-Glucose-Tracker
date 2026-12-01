import pool from "../config/db.js";

// Get all glucose readings for a specific user
export const getAllGlucoseReadings = async (userId: number) => {
  const result = await pool.query(
    `SELECT
        id,
        user_id,
        glucose_level AS glucose_value,
        reading_type AS reading_slot,
        recorded_at::date AS reading_date,
        notes,
        created_at
     FROM glucose_readings
     WHERE user_id = $1
     ORDER BY recorded_at DESC, created_at DESC`,
    [userId]
  );

  return result.rows;
};

// Get glucose reading by ID for a specific user
export const getGlucoseReadingById = async (
  id: number,
  userId: number
) => {
  const result = await pool.query(
    `SELECT
        id,
        user_id,
        glucose_level AS glucose_value,
        reading_type AS reading_slot,
        recorded_at::date AS reading_date,
        notes,
        created_at
     FROM glucose_readings
     WHERE id = $1 AND user_id = $2`,
    [id, userId]
  );

  return result.rows[0];
};

// Create glucose reading for a specific user
export const createGlucoseReading = async (
  userId: number,
  glucoseValue: number,
  readingSlot: string,
  readingDate: string,
  notes?: string
) => {
  const result = await pool.query(
    `INSERT INTO glucose_readings
      (user_id, glucose_level, reading_type, recorded_at, notes)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING
        id,
        user_id,
        glucose_level AS glucose_value,
        reading_type AS reading_slot,
        recorded_at::date AS reading_date,
        notes,
        created_at`,
    [userId, glucoseValue, readingSlot, readingDate, notes ?? null]
  );

  return result.rows[0];
};

// Update glucose reading for a specific user
export const updateGlucoseReading = async (
  id: number,
  userId: number,
  glucoseValue: number,
  readingSlot: string,
  readingDate: string,
  notes?: string
) => {
  const result = await pool.query(
    `UPDATE glucose_readings
     SET glucose_level = $1,
         reading_type = $2,
         recorded_at = $3,
         notes = $4
     WHERE id = $5 AND user_id = $6
     RETURNING
        id,
        user_id,
        glucose_level AS glucose_value,
        reading_type AS reading_slot,
        recorded_at::date AS reading_date,
        notes,
        created_at`,
    [
      glucoseValue,
      readingSlot,
      readingDate,
      notes ?? null,
      id,
      userId,
    ]
  );

  return result.rows[0];
};

// Delete glucose reading for a specific user
export const deleteGlucoseReading = async (
  id: number,
  userId: number
) => {
  const result = await pool.query(
    `DELETE FROM glucose_readings
     WHERE id = $1 AND user_id = $2
     RETURNING
        id,
        user_id,
        glucose_level AS glucose_value,
        reading_type AS reading_slot,
        recorded_at::date AS reading_date,
        notes,
        created_at`,
    [id, userId]
  );

  return result.rows[0];
};
