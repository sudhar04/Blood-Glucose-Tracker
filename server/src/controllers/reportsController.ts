import { Request, Response } from "express";
import { getDailyGlucoseReport, getMonthToDateGlucoseReport, } from "../services/reportsService.js";

const isValidDate = (date: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsedDate = new Date(`${date}T00:00:00.000Z`);

  return parsedDate.toISOString().slice(0, 10) === date;
};

export const getDailyReport = async (
  req: Request,
  res: Response
) => {
  try {
    const reportDate = req.query.date;

    if (typeof reportDate !== "string") {
      return res.status(400).json({
        message: "Report date is required (YYYY-MM-DD)",
      });
    }

    if (!isValidDate(reportDate)) {
      return res.status(400).json({
        message: "Invalid date format. Use YYYY-MM-DD",
      });
    }

    if (!req.userId) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const report = await getDailyGlucoseReport(
      req.userId,
      reportDate
    );

    return res.status(200).json({
      message: "Daily glucose report retrieved successfully",
      data: report,
    });
  } catch (error) {
    console.error("Daily report error:", error);

    return res.status(500).json({
      message: "Failed to retrieve daily glucose report",
    });
  }
};


export const getMonthToDateReport = async (
  req: Request,
  res: Response
) => {
  try {
    const reportDate = req.query.date;

    if (typeof reportDate !== "string") {
      return res.status(400).json({
        message: "Report date is required (YYYY-MM-DD)",
      });
    }

    if (!isValidDate(reportDate)) {
      return res.status(400).json({
        message: "Invalid date format. Use YYYY-MM-DD",
      });
    }

    if (!req.userId) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const report = await getMonthToDateGlucoseReport(
      req.userId,
      reportDate
    );

    return res.status(200).json({
      message: "Month-to-date glucose report retrieved successfully",
      data: report,
    });
  } catch (error) {
    console.error("Month-to-date report error:", error);

    return res.status(500).json({
      message: "Failed to retrieve month-to-date glucose report",
    });
  }
};
