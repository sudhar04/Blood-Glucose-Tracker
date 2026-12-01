import { Router } from "express";
import { getDailyReport,getMonthToDateReport, } from "../controllers/reportsController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);

router.get("/daily", getDailyReport);
router.get("/month-to-date", getMonthToDateReport);

export default router;
