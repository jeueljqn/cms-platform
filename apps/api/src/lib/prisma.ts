import { PrismaClient } from '@prisma/client';

declare global {
  // avoid multiple instances in dev
  var __prisma: PrismaClient | undefined;
}

export const prisma =
  global.__prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : []
  });

if (process.env.NODE_ENV === 'development') global.__prisma = prisma;
