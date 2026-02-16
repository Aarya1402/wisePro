import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/verifyToken";
import { prisma } from "../config/prisma";

// Custom JWT Payload interface matching what we sign in tokens
interface JwtPayload {
  userId: number;
  email?: string;
  iat?: number;
  exp?: number;
}

// Extend Express Request
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "Authorization header missing" });
    }

    // IMPORTANT: pass full header (e.g. "Bearer xxx") to utility
    const decoded = await verifyToken(authHeader);


    if (!decoded || typeof decoded.userId !== 'number') {
      console.error("authMiddleware - Invalid decoded payload:", decoded);
      return res.status(401).json({
        message: "Invalid token: missing userId",
      });
    }
    console.log("authMiddleware - Decoded token payload:", decoded);

    if (!decoded.email) {
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: { email: true },
      });

      if (user) {
        decoded.email = user.email;
      }
    }

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
}
