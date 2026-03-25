"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

const prisma = new PrismaClient();

export async function createProject(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const link = formData.get("link") as string;
  const tagsString = formData.get("tags") as string;
  const session = await getServerSession();

  // แปลง tags จาก string "React, Next.js" เป็น Array ["React", "Next.js"]
  const tags = tagsString.split(",").map((tag) => tag.trim()).filter((tag) => tag !== "");

  await prisma.allProject.create({
    data: {
      title,
      description,
      link,
      tags,
    },
  });

    if (!session || session.user?.email !== "your-email@gmail.com") {
        throw new Error("Unauthorized");
    }

  revalidatePath("/projects"); // ล้าง catch
  redirect("/projects");
}

export async function deleteProject(id: string) {
  const session = await getServerSession();
  
  // เช็คสิทธิ์ Admin อีกครั้งเพื่อความปลอดภัย
  if (!session || session.user?.email !== "your-email@gmail.com") {
    throw new Error("Unauthorized");
  }

  await prisma.allProject.delete({
    where: { id },
  });

  revalidatePath("/"); // Refresh หน้าแรกเพื่ออัปเดตข้อมูล
}