import { PrismaClient } from '@prisma/client';

// Prevent multiple PrismaClient instances during hot reload in development
declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

const db = global.__prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== 'production') global.__prisma = db;

export default db;
