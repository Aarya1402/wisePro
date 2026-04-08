import { NextFunction, Request, Response } from 'express';

interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
  code?: string;
}

export const errorMiddleware = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error('Error:', err);

  // Default error properties
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let isOperational = err.isOperational || false;

  // Handle specific error types
  if (err.message === 'Invalid credentials') {
    statusCode = 401;
    message = 'Invalid email or password';
    isOperational = true;
  } else if (err.message === 'Invalid or expired OTP') {
    statusCode = 400;
    message = 'Invalid or expired verification code';
    isOperational = true;
  } else if (err.message === 'User not found') {
    statusCode = 404;
    message = 'User not found';
    isOperational = true;
  } else if (err.message === 'Invalid token') {
    statusCode = 401;
    message = 'Invalid or expired token';
    isOperational = true;
  } else if (err.message === 'Invalid AI JSON response') {
    statusCode = 500;
    message = 'AI service temporarily unavailable';
    isOperational = true;
  }

  // Handle validation errors (if using express-validator or similar)
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    isOperational = true;
  }

  // Handle database errors
  if (err.name === 'PrismaClientKnownRequestError') {
    statusCode = 400;
    message = 'Database operation failed';
    isOperational = true;
  }

  // Handle network/external API errors
  if (err.code === 'ECONNREFUSED' || err.code === 'ENOTFOUND') {
    statusCode = 503;
    message = 'Service temporarily unavailable';
    isOperational = true;
  }

  // In development, include stack trace
  const isDevelopment = process.env.NODE_ENV === 'development';
  const errorResponse: any = {
    success: false,
    message,
    ...(isDevelopment && { stack: err.stack }),
  };

  res.status(statusCode).json(errorResponse);
};
