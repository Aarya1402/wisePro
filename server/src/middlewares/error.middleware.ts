import { Request, Response, NextFunction } from "express";

interface AppError extends Error {
  statusCode?: number;
}

export const errorMiddleware = (
  err: AppError,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
) => {
  console.error(err);

  let statusCode = err.statusCode || 500;

  if (
    err.message === "Invalid credentials" ||
    err.message === "Invalid or expired OTP" ||
    err.message === "User not found"
  ) {
    statusCode = 400;
  }

  res.status(statusCode).json({
    message: err.message || "Internal server error",
  });
};

