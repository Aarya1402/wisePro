import { Request, Response, NextFunction } from "express";
import * as AuthService from "../services/auth.service";
import { AuthRequest } from "../types/AuthRequest.type";
import {prisma} from "../config/prisma"
import bcrypt from "bcrypt";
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

export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authReq = req as AuthRequest;
    if (!authReq.user || !authReq.user.userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const userId = authReq.user.userId;

    
    const {
      name,
      emailNotifications,
      city,
      mfaEnabled,
      password
    } = req.body;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(name !== undefined && { name }),
        ...(emailNotifications !== undefined && { emailNotifications }),
        ...(city !== undefined && { city }),
        ...(mfaEnabled!== undefined && {mfaEnabled}),
        ...(password !== undefined && {password})
      },
      select: {
        id: true,
        name: true,
        email: true,
        emailVerified: true,
        mfaEnabled: true,
        emailNotifications: true,
        city: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    res.status(200).json({
      user: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};


export const deleteUser = async(
  req:Request,
  res: Response,
  next:NextFunction
): Promise<void> => {
  try {
    const authReq = req as AuthRequest;
    if (!authReq.user || !authReq.user.userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const userId = authReq.user.userId;
    await prisma.user.delete({where: {id:userId}})
    res.status(200).json({
      message: "User account deleted successfully",
    });
  }catch(err){
    next(err);
  }
};

export const changePassword = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authReq = req as AuthRequest;
    if (!authReq.user || !authReq.user.userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const userId = authReq.user.userId;

    const { currentPassword, newPassword, confirmNewPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmNewPassword) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }

    if (newPassword !== confirmNewPassword) {
      res.status(400).json({ message: "Passwords do not match" });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      res.status(400).json({ message: "Current password is incorrect" });
      return;
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    res.status(200).json({
      message: "Password changed successfully",
    });
  } catch (err) {
    next(err);
  }
};

