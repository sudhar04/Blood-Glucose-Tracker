import pool from "../config/db.js";

export const getDailyGlucoseReport = async (
  userId: number,
  reportDate: string
) => {
  const result = await pool.query(
    `SELECT id, user_id,
            glucose_level AS glucose_value,
            reading_type AS reading_slot,
            recorded_at::date::text AS reading_date,
            notes, created_at
     FROM glucose_readings
     WHERE user_id = $1 AND recorded_at::date = $2::date
     ORDER BY
       CASE reading_type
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
    (reading) => Number(reading.glucose_value)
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


export const getMonthToDateGlucoseReport = async (
  userId: number,
  reportDate: string
) => {
  const result = await pool.query(
    `SELECT id, user_id,
            glucose_level AS glucose_value,
            reading_type AS reading_slot,
            recorded_at::date::text AS reading_date,
            notes, created_at
     FROM glucose_readings
     WHERE user_id = $1
       AND recorded_at::date >= DATE_TRUNC('month', $2::date)::date
       AND recorded_at::date <= $2::date
     ORDER BY recorded_at::date DESC,
       CASE reading_type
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
      startDate: `${reportDate.slice(0, 7)}-01`,
      endDate: reportDate,
      totalReadings: 0,
      averageGlucose: null,
      highestGlucose: null,
      lowestGlucose: null,
      readings: [],
    };
  }

  const glucoseValues = readings.map(
    (reading) => Number(reading.glucose_value)
  );

  const total = glucoseValues.reduce(
    (sum, value) => sum + value,
    0
  );

  const firstDayOfMonth = `${reportDate.slice(0, 7)}-01`;

  return {
    startDate: firstDayOfMonth,
    endDate: reportDate,
    totalReadings: readings.length,
    averageGlucose: Number(
      (total / readings.length).toFixed(1)
    ),
    highestGlucose: Math.max(...glucoseValues),
    lowestGlucose: Math.min(...glucoseValues),
    readings,
  };
};


export const getPreviousMonthGlucoseReport = async (
  userId: number,
  reportDate: string
) => {
  const result = await pool.query(
    `SELECT id, user_id,
            glucose_level AS glucose_value,
            reading_type AS reading_slot,
            recorded_at::date::text AS reading_date,
            notes, created_at
     FROM glucose_readings
     WHERE user_id = $1
       AND recorded_at::date >= (
         DATE_TRUNC('month', $2::date) - INTERVAL '1 month'
       )::date
       AND recorded_at::date < DATE_TRUNC('month', $2::date)::date
     ORDER BY recorded_at::date DESC,
       CASE reading_type
         WHEN 'morning' THEN 1
         WHEN 'after_breakfast' THEN 2
         WHEN 'after_lunch' THEN 3
         WHEN 'after_dinner' THEN 4
       END`,
    [userId, reportDate]
  );

  const readings = result.rows;

  const previousMonthDate = new Date(
    `${reportDate.slice(0, 7)}-01T00:00:00`
  );

  previousMonthDate.setMonth(previousMonthDate.getMonth() - 1);

  const startDate = `${previousMonthDate.getFullYear()}-${String(
    previousMonthDate.getMonth() + 1
  ).padStart(2, "0")}-01`;

  const endDate = new Date(
    previousMonthDate.getFullYear(),
    previousMonthDate.getMonth() + 1,
    0
  );

  const endDateString = `${endDate.getFullYear()}-${String(
    endDate.getMonth() + 1
  ).padStart(2, "0")}-${String(endDate.getDate()).padStart(2, "0")}`;

  if (readings.length === 0) {
    return {
      startDate,
      endDate: endDateString,
      totalReadings: 0,
      averageGlucose: null,
      highestGlucose: null,
      lowestGlucose: null,
      readings: [],
    };
  }

  const glucoseValues = readings.map(
    (reading) => Number(reading.glucose_value)
  );

  const total = glucoseValues.reduce(
    (sum, value) => sum + value,
    0
  );

  return {
    startDate,
    endDate: endDateString,
    totalReadings: readings.length,
    averageGlucose: Number(
      (total / readings.length).toFixed(1)
    ),
    highestGlucose: Math.max(...glucoseValues),
    lowestGlucose: Math.min(...glucoseValues),
    readings,
  };
};
