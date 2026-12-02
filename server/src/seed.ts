import pool from "./config/db.js";
import bcrypt from "bcrypt";

const DEMO_USER = {
  name: "Sweety Demo",
  email: "demo@sweety.com",
  password: "Sweety@123",
};

const seedDatabase = async () => {
  try {
    console.log("Starting database seed...");

    // Hash demo password
    const passwordHash = await bcrypt.hash(
      DEMO_USER.password,
      10
    );

    // Create demo user if it doesn't exist
    const userResult = await pool.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       ON CONFLICT (email)
       DO UPDATE SET name = EXCLUDED.name
       RETURNING id, name, email`,
      [
        DEMO_USER.name,
        DEMO_USER.email,
        passwordHash,
      ]
    );

    const user = userResult.rows[0];

    console.log("Demo user ready:", user.email);

    // Sample glucose readings
    const sampleReadings = [
      {
        glucose: 110,
        slot: "morning",
        date: "2026-11-28",
        notes: "Fasting reading",
      },
      {
        glucose: 145,
        slot: "after_breakfast",
        date: "2026-11-28",
        notes: "After breakfast",
      },
      {
        glucose: 125,
        slot: "after_lunch",
        date: "2026-11-28",
        notes: "After lunch",
      },
      {
        glucose: 118,
        slot: "after_dinner",
        date: "2026-11-28",
        notes: "After dinner",
      },
      {
        glucose: 105,
        slot: "morning",
        date: "2026-11-29",
        notes: "Fasting reading",
      },
    ];

    for (const reading of sampleReadings) {
      await pool.query(
        `INSERT INTO glucose_readings
         (user_id, glucose_level, reading_type, recorded_at, notes)
         SELECT $1, $2, $3::varchar, $4::date, $5
         WHERE NOT EXISTS (
         SELECT 1
         FROM glucose_readings
         WHERE user_id = $1
            AND reading_type = $3::varchar
            AND recorded_at::date = $4::date
        )`,
        [
          user.id,
          reading.glucose,
          reading.slot,
          reading.date,
          reading.notes,
        ]
      );
    }

    console.log("Sample readings inserted or already exist.");
    console.log("-----------------------------------");
    console.log("Demo account created successfully!");
    console.log("Email:", DEMO_USER.email);
    console.log("Password:", DEMO_USER.password);
    console.log("-----------------------------------");
  } catch (error) {
    console.error("Database seed failed:", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

seedDatabase();
