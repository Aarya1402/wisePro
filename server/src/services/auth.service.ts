import { prisma}  from "../config/prisma";
import { hashPassword, comparePassword } from "../utils/bcrypt";
import { signToken } from "../utils/jwt";
import { sendEmail } from "./email.service";
import { createMfaOtp } from "./mfa.service";

export const signup = async (data: any) => {
  const hashed = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashed,
      mfaEnabled: data.mfaEnabled,
    },
  });

  const verifyLink = `${process.env.APP_URL}/verify-email?user=${user.id}`;

  await sendEmail(
    user.email,
    "Verify Email",
    `<a href="${verifyLink}">Verify Email</a>`
  );

  return user;
};

export const verifyEmail = async (userId: number) => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { emailVerified: true },
  });

  const token = signToken({ userId: user.id });

  if (user.mfaEnabled) {
    const otp = await createMfaOtp(user.id);
    await sendEmail(user.email, "MFA OTP", `Your OTP: ${otp}`);
    return { mfaRequired: true };
  }

  return { token };
};

export const login = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("Invalid credentials");

  const valid = await comparePassword(password, user.password);
  if (!valid) throw new Error("Invalid credentials");

  if (user.mfaEnabled) {
    const otp = await createMfaOtp(user.id);
    await sendEmail(user.email, "MFA OTP", `Your OTP: ${otp}`);
    return { mfaRequired: true };
  }

  const token = signToken({ userId: user.id });
  return { token };
};

export const verifyMfa = async (email: string, code: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("User not found");

  const otp = await prisma.mfaOtp.findFirst({
    where: { userId: user.id, code },
  });

  if (!otp || otp.expiresAt < new Date()) {
    throw new Error("Invalid or expired OTP");
  }

  await prisma.mfaOtp.deleteMany({ where: { userId: user.id } });

  return signToken({ userId: user.id });
};
