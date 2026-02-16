import { prisma } from "../config/prisma";
import { hashPassword, comparePassword } from "../utils/bcrypt";
import { signToken } from "../utils/jwt";
import { sendEmail } from "./email.service";
import { createMfaOtp } from "./mfa.service";
import { verifyToken } from "../utils/verifyToken";

interface SignupInput {
  name: string;
  email: string;
  password: string;
  mfaEnabled: boolean;
}

export const signup = async (data: SignupInput) => {
  const hashed = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashed,
      mfaEnabled: data.mfaEnabled,
    },
  });

  const verifyLink = `http://localhost:5173/verify-email?user=${user.id}`;

  await sendEmail(
    user.email,
    "Verify Email",
    `<p style="font-family: 'Arial', sans-serif; font-size: 16px; color: #333; line-height: 1.5; margin: 10px 0;">
    Dear <span style="font-weight: bold; color: #333;">${user.name}</span>,<br><br>
    Please verify your email address to complete your WisePro account.<br><br>
    <a href="${verifyLink}" 
       style="display: inline-block; background-color: #9EE870; color: #1A1D21; padding: 12px 25px; font-size: 16px; text-decoration: none; border-radius: 5px; font-weight: bold; text-align: center;">
       Verify Email
    </a>
</p>
`
  );

  return user;
};

export const verifyEmail = async (userId: number) => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { emailVerified: true },
  });

  const token = signToken({ userId: user.id, email: user.email });

  if (user.mfaEnabled) {
    const otpRes = await createMfaOtp(user.id);
    if (otpRes.isNew) {
      await sendEmail(
        user.email,
        "OTP for WisePro",
        `<h3 style="color: #333; font-size: 24px; font-family: 'Arial', sans-serif; margin-bottom: 10px;">Confirm Your Login</h3>
<p style="color: #333; font-size: 16px; font-family: 'Arial', sans-serif; line-height: 1.5; margin: 10px 0;">To complete your login, please enter the following One-Time Password (OTP):</p>
<h4 style="font-size: 24px; color: #111827; background-color: #9EE870; padding: 15px; border-radius: 5px; display: inline-block; margin-top: 20px; font-family: 'Courier New', Courier, monospace;" id="otp">${otpRes.code}</h4>
<p style="color: #333; font-size: 16px; font-family: 'Arial', sans-serif; line-height: 1.5; margin-top: 15px;">If you did not request this login, please ignore this message.</p>`
      );
    }
    return { mfaRequired: true, email: user.email };
  }

  return { token };
};

export const login = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("Invalid credentials");

  const valid = await comparePassword(password, user.password);
  if (!valid) throw new Error("Invalid credentials");

  if (user.mfaEnabled) {
    const otpRes = await createMfaOtp(user.id);
    if (otpRes.isNew) {
      await sendEmail(
        user.email,
        "OTP for WisePro",
        `<h3 style="color: #333; font-size: 24px; font-family: 'Arial', sans-serif; margin-bottom: 10px;">Confirm Your Login</h3>
<p style="color: #333; font-size: 16px; font-family: 'Arial', sans-serif; line-height: 1.5; margin: 10px 0;">To complete your login, please enter the following One-Time Password (OTP):</p>
<h4 style="font-size: 24px; color: #111827; background-color: #9EE870; padding: 15px; border-radius: 5px; display: inline-block; margin-top: 20px; font-family: 'Courier New', Courier, monospace;" id="otp">${otpRes.code}</h4>
<p style="color: #333; font-size: 16px; font-family: 'Arial', sans-serif; line-height: 1.5; margin-top: 15px;">If you did not request this login, please ignore this message.</p>`
      );
    }
    return { mfaRequired: true };
  }

  const token = signToken({ userId: user.id, email: user.email });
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

  return signToken({ userId: user.id, email: user.email });
};

export const getUserFromToken = async (token: string) => {
  const payload = await verifyToken(token);
  if (!payload) throw new Error("Invalid token");
  const user = await prisma.user.findUnique({ where: { id: payload.userId } });
  if (!user) throw new Error("User not found");

  return user;
};
