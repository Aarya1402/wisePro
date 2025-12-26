import { Request, Response, NextFunction } from "express";
import { getDashboardData } from "../services/dashboard.service";

export const getDashboardController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user?.userId; // from auth middleware

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const data = await getDashboardData(userId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};
