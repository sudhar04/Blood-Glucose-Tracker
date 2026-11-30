import pool from "../config/db.js";

export const getDailyGlucoseReport = async (
  userId: number,
  reportDate: string
) => {
  const result = await pool.query(
    `SELECT id, user_id, glucose_value, reading_slot,
            reading_date::text AS reading_date, notes, created_at
     FROM glucose_readings
     WHERE user_id = $1 AND reading_date = $2
     ORDER BY
       CASE reading_slot
         WHEN 'morning' THEN 1
         WHEN 'after_breakfast' THEN 2
         WHEN 'after_lunch' THEN 3
         WHEN 'after_dinner' THEN 4
       END`,
    [userId, reportDate]
  );

  const readings = result.rows;

  if (readings.length === 0) {
    return {
      date: reportDate,
      totalReadings: 0,
      averageGlucose: null,
      highestGlucose: null,
      lowestGlucose: null,
      readings: [],
    };
  }

  const glucoseValues = readings.map(
    (reading) => reading.glucose_value
  );

  const total = glucoseValues.reduce(
    (sum, value) => sum + value,
    0
  );

  return {
    date: reportDate,
    totalReadings: readings.length,
    averageGlucose: Number(
      (total / readings.length).toFixed(1)
    ),
    highestGlucose: Math.max(...glucoseValues),
    lowestGlucose: Math.min(...glucoseValues),
    readings,
  };
};
