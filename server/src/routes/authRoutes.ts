import { Router, Request, Response } from "express";
import { register, login } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);

// Protected test endpoint
router.get("/verify", protect, (req: Request, res: Response) => {
    res.status(200).json({
        message: "Authentication verified successfully",
        userId: req.userId,
    });
});

export default router;