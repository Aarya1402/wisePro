import { prisma } from '../config/prisma';
import { generateOtp } from '../utils/otp';

export const createMfaOtp = async (
  userId: number
): Promise<{ code: string; isNew: boolean }> => {
  // Reuse an existing unexpired OTP if present to avoid generating
  // multiple codes when the endpoint is called repeatedly (dev StrictMode / retries)
  const existing = await prisma.mfaOtp.findFirst({
    where: { userId, expiresAt: { gt: new Date() } },
    orderBy: { expiresAt: 'desc' },
  });

  if (existing) return { code: existing.code, isNew: false };

  const code = generateOtp();
  await prisma.mfaOtp.create({
    data: {
      code,
      userId,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    },
  });

  return { code, isNew: true };
};
