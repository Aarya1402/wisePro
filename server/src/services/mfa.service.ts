import { prisma } from "../config/prisma";
import { generateOtp } from "../utils/otp";

export const createMfaOtp = async (userId: number) => {
  const code = generateOtp();

  await prisma.mfaOtp.create({
    data: {
      code,
      userId,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    },
  });

  return code;
};
