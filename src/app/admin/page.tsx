import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth"; // <--- จุดสำคัญ: ต้อง Import มาเช็คสิทธิ์
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import Link from "next/link";

export default async function AddProjectPage() {
  // 1. ตรวจสอบ Session (ต้องใส่ authOptions เสมอ)
  const session = await getServerSession(authOptions);

  // 2. เช็คสิทธิ์ Admin (Whitelist)
  const allowedEmails = ["kanyanatsuwanmanee27@gmail.com"]; // แก้เป็นอีเมลของคุณ
  const isAllowed = session?.user?.email && 
                    allowedEmails.map(e => e.toLowerCase())
                                 .includes(session.user.email.toLowerCase());

  if (!isAllowed) {
    // ถ้าไม่มีสิทธิ์ ให้เด้งไปหน้า Login พร้อมบอกว่าให้กลับมาหน้านี้หลัง Login เสร็จ
    redirect("/api/auth/signin?callbackUrl=/admin/add");
  }

  // 3. Server Action สำหรับบันทึกข้อมูล (สร้างไว้ในไฟล์นี้เลยเพื่อความง่าย)
  async function createProject(formData: FormData) {
    "use server";

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const link = formData.get("link") as string;
    const tagsInput = formData.get("tags") as string;
    const tags = tagsInput ? tagsInput.split(",").map((tag) => tag.trim()) : [];

    // บันทึกลง Database (Table: allProject ตาม Schema ของคุณ)
    await prisma.allProject.create({
      data: {
        title,
        description,
        link,
        tags,
      },
    });

    // ล้าง Cache เพื่อให้หน้าแรกและหน้า Admin อัปเดตข้อมูลใหม่ทันที
    revalidatePath("/");
    revalidatePath("/admin");
    
    // บันทึกเสร็จแล้ว กลับไปที่หน้า Dashboard
    redirect("/admin");
  }

  return (
    <main className="min-h-screen bg-[#fafafa] py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Navigation Back */}
        <Link href="/admin" className="text-xs uppercase tracking-[0.2em] font-bold text-gray-600 hover:text-black transition mb-8 block">
          ← Back to Dashboard
        </Link>

        <div className="bg-white p-10 md:p-16 rounded-[2.5rem] shadow-sm border border-gray-400">
          <h1 className="text-2xl text-gray-600 font-medium tracking-tighter mb-2">Add Project</h1>
          <p className="text-gray-500 mb-10 text-sm">เพิ่มผลงานใหม่เข้าสู่ระบบ Portfolio ของคุณ</p>

          <form action={createProject} className="space-y-8">
            {/* Title Input */}
            <div className="group">
              <label className="block text-[12px] uppercase tracking-widest font-bold text-gray-600 mb-2 group-focus-within:text-black transition-colors">
                Project Title
              </label>
              <input
                name="title"
                type="text"
                placeholder="ชื่อโปรเจกต์ของคุณ..."
                required
                className="w-full border-b border-gray-500 py-3 outline-none focus:border-black transition-all text-gray-600 placeholder:text-gray-400"
                 />
            </div>

            {/* Description Input */}
            <div className="group">
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-600 mb-2 group-focus-within:text-black transition-colors">
                Description
              </label>
              <textarea
                name="description"
                placeholder="อธิบายรายละเอียดสั้น ๆ "
                required
                rows={4}
                className="w-full border border-gray-400 p-4 rounded-2xl outline-none focus:border-black transition-all text-gray-600 bg-gray-50/50 placeholder:text-gray-400"
              ></textarea>
            </div>

            {/* Link Input */}
            <div className="group">
              <label className="block text-[12px] uppercase tracking-widest font-bold text-gray-400 mb-2 group-focus-within:text-black transition-colors">
                Project Link (Optional)
              </label>
              <input
                name="link"
                type="url"
                placeholder="https://your-project.com"
                className="w-full border-b border-gray-500 py-3 outline-none focus:border-black transition-all text-gray-600 placeholder:text-gray-400"
              />
            </div>

            {/* Tags Input */}
            <div className="group">
              <label className="block text-[11px] uppercase tracking-widest font-bold text-gray-400 mb-2 group-focus-within:text-black transition-colors">
                Tags (แยกด้วยเครื่องหมาย comma ,)
              </label>
              <input
                name="tags"
                type="text"
                placeholder="Next.js, Tailwind, TypeScript"
                className="w-full border-b border-gray-500 py-3 outline-none focus:border-black transition-all text-gray-600 placeholder:text-gray-400"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button 
                type="submit"
                className="w-full bg-black text-white py-5 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-gray-800 transition-all shadow-xl shadow-black/10 active:scale-[0.98]"
              >
                Create Project
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}