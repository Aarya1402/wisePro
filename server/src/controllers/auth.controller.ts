import { Request, Response, NextFunction } from "express";
import * as AuthService from "../services/auth.service";

export const signup = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const user = await AuthService.signup(req.body);
    res.status(201).json({
      message: "Verification email sent",
      userId: user.id,
    });
  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = Number(req.query.user);
    const result = await AuthService.verifyEmail(userId);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { email, password } = req.body;
    const result = await AuthService.login(email, password);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const verifyMfa = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { email, otp } = req.body;
    const token = await AuthService.verifyMfa(email, otp);
    res.status(200).json({ token });
  } catch (error) {
    next(error);
  }
};

export const getUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = req.headers.authorization?.toString() || "";
    if (!token) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }
    const user = await AuthService.getUserFromToken(token);
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};
