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
  const allowedEmails = ["blalba@gmail.com"]; // แก้เป็นอีเมลของคุณ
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
  <main className="min-h-screen bg-[#F9F9F9] text-black">
    {/* Header Navigation - ตามสไตล์ในรูป */}
    <nav className="flex justify-between items-center px-12 py-8 bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="flex items-center gap-10">
        <Link href="/" className="font-bold text-xl tracking-tighter">PORTFOLIO.</Link>
        <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-widest font-bold text-gray-400">
          <Link href="/admin" className="text-black">Dashboard</Link>
          <Link href="#settings" className="hover:text-black transition">Settings</Link>
          <Link href="#stats" className="hover:text-black transition">Statistics</Link>
        </div>
      </div>
      <Link 
        href="/admin" 
        className="text-[11px] uppercase tracking-widest font-bold border border-black px-6 py-2 rounded-full hover:bg-black hover:text-white transition-all duration-300"
      >
        Back to List
      </Link>
    </nav>

    <section className="max-w-6xl mx-auto px-6 py-20">
      {/* Title Section */}
      <div className="mb-16">
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400 block mb-4">
          Management Console
        </span>
        <h1 className="text-6xl font-medium tracking-tighter">Add New <span className="text-gray-300 italic">Project</span></h1>
      </div>

      <div className="bg-white rounded-[2rem] p-12 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100">
        <form action={createProject} className="space-y-12">
          
          {/* Row 1: Title & Tags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-3">
              <label className="text-[11px] uppercase tracking-widest font-bold text-gray-900">Project Name</label>
              <input
                name="title"
                type="text"
                placeholder="Ex. Halo Digital Agency"
                required
                className="w-full bg-[#F5F5F5] border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-black/5 transition-all"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[11px] uppercase tracking-widest font-bold text-gray-900">Categories / Tags</label>
              <input
                name="tags"
                type="text"
                placeholder="UX/UI, Branding, Next.js"
                className="w-full bg-[#F5F5F5] border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-black/5 transition-all"
              />
            </div>
          </div>

          {/* Row 2: Description (Full Width) */}
          <div className="space-y-3">
            <label className="text-[11px] uppercase tracking-widest font-bold text-gray-900">Project Description</label>
            <textarea
              name="description"
              placeholder="Tell us about the project journey and outcomes..."
              required
              rows={6}
              className="w-full bg-[#F5F5F5] border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-black/5 transition-all resize-none"
            ></textarea>
          </div>

          {/* Row 3: Live Link & Image URL (Placeholder) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-3">
              <label className="text-[11px] uppercase tracking-widest font-bold text-gray-900">Live Link (URL)</label>
              <input
                name="link"
                type="url"
                placeholder="https://example.com"
                className="w-full bg-[#F5F5F5] border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-black/5 transition-all"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[11px] uppercase tracking-widest font-bold text-gray-900">Project Cover (Image URL)</label>
              <input
                name="imageUrl"
                type="text"
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-[#F5F5F5] border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-black/5 transition-all"
              />
            </div>
            <div className="group">
            <label className="block text-[12px] uppercase tracking-widest font-bold text-gray-600 mb-2">
              Project Cover (URL)
            </label>
            <input
              name="imageUrl"
              type="text"
              placeholder="https://images.unsplash.com/..."
              className="w-full border-b border-gray-200 py-3 outline-none focus:border-[#EDDCC6] transition-all placeholder:text-gray-700"
            />
          </div>
        </div>

          {/* Submit Button - ดีไซน์ตามปุ่มในรูป */}
          <div className="pt-8 border-t border-gray-50 flex justify-end">
            <button 
              type="submit"
              className="group relative bg-black text-white px-12 py-5 rounded-full text-xs uppercase tracking-widest font-bold hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center gap-3"
            >
              Publish to Portfolio
              <span className="bg-white text-black w-6 h-6 rounded-full flex items-center justify-center text-[10px] group-hover:rotate-45 transition-transform duration-500">↗</span>
            </button>
          </div>
        </form>
      </div>
    </section>

    {/* Simple Footer (เหมือนในรูป) */}
    <footer className="bg-black text-white py-20 px-12 mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-10">
        <h2 className="text-4xl font-medium tracking-tighter">hello@yourname.com</h2>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold opacity-50">
          <span>Home</span>
          <span>About</span>
          <span>Portfolio</span>
        </div>
      </div>
    </footer>
  </main>
);
}