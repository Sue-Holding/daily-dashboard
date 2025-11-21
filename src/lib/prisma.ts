import { PrismaClient } from "../../generated/prisma";

declare global {
  // Prevent multiple instances of Prisma Client in development
  // (Next.js hot reload can create many instances)
  var prisma: PrismaClient | undefined;
}

export const prisma =
  global.prisma ||
  new PrismaClient({
    log: ["query"], // optional: logs all Prisma queries
  });

if (process.env.NODE_ENV !== "production") global.prisma = prisma;
