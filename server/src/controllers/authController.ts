import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/authService.js";

// Register controller
export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        // Required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required",
            });
        }

        // Basic validation
        if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({
                message: "Invalid input format",
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters",
            });
        }

        const user = await registerUser(name, email, password);

        return res.status(201).json({
            message: "Registration successful",
            user,
        });
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Registration failed";

        if (message === "Email is already registered") {
            return res.status(409).json({ message });
        }

        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Registration failed",
        });
    }
};

// Login controller
export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required",
            });
        }

        if (typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({
                message: "Invalid input format",
            });
        }

        const result = await loginUser(email, password);

        return res.status(200).json({
            message: "Login successful",
            ...result,
        });
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Login failed";

        if (message === "Invalid email or password") {
            return res.status(401).json({ message });
        }

        console.error("Login error:", error);

        return res.status(500).json({
            message: "Login failed",
        });
    }
};