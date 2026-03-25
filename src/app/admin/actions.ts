"use server";

import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// --- เช็คสิทธิ์ Admin  ---
async function checkAdmin() {
  const session = await getServerSession();
  const allowedEmails = ["your-email@example.com"]; // แก้เป็นอีเมลของคุณ

  if (!session || !session.user?.email || !allowedEmails.includes(session.user.email)) {
    redirect("/api/auth/signin");
  }
}

// --- ดึงข้อมูลโปรเจกต์ทั้งหมด (สำหรับ Dashboard) ---
export async function getAdminProjects() {
  await checkAdmin(); // เช็คสิทธิ์ก่อนดึงข้อมูล

  return await prisma.allProject.findMany({
    orderBy: { createdAt: "desc" }, // เอาล่าสุดขึ้นก่อน
  });
}

// --- ลบโปรเจกต์ ---
export async function deleteProject(id: string) {
  await checkAdmin(); // เช็คสิทธิ์ก่อนลบ

  await prisma.allProject.delete({
    where: { id },
  });

  // ล้าง Cache หน้าแรกและหน้า Admin เพื่อให้ข้อมูลล่าสุดแสดงผล
  revalidatePath("/");
  revalidatePath("/admin");
}