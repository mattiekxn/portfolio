import { PrismaClient } from "@prisma/client";

// ประกาศ Type ให้กับ global object เพื่อให้ TypeScript ไม่บ่นเรื่องตัวแปร prisma
const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
};

// เลือกใช้ prisma จาก global ถ้ามีอยู่แล้ว (ป้องกันการสร้าง connection ใหม่ตอน reload)
// ถ้ายังไม่มี ให้สร้าง new PrismaClient() ขึ้นมา
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

// ถ้าไม่ได้อยู่บน Production ให้เก็บ instance ไว้ใน global.prisma
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;