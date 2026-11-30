import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from environment variables");
}

// Extend Express Request
declare global {
    namespace Express {
        interface Request {
            userId?: number;
        }
    }
}

export const protect = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;

        // Check authorization header
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authentication token required",
            });
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Invalid authentication token",
            });
        }

        // Verify token
        const decoded = jwt.verify(token, JWT_SECRET);

        if (
            typeof decoded !== "object" ||
            decoded === null ||
            typeof decoded.userId !== "number"
        ) {
            return res.status(401).json({
                message: "Invalid authentication token",
            });
        }

        // Attach user ID to request
        req.userId = decoded.userId;

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired authentication token",
        });
    }
};