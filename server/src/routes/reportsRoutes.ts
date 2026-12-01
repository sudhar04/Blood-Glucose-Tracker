import { Router } from "express";
import { getDailyReport,getMonthToDateReport,getPreviousMonthReport, } from "../controllers/reportsController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);

router.get("/daily", getDailyReport);
router.get("/month-to-date", getMonthToDateReport);
router.get("/previous-month", getPreviousMonthReport);

export default router;
