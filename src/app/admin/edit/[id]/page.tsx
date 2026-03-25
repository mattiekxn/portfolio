import { prisma } from "@/lib/db";
import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth"; // Import authOptions มาใช้เช็คสิทธิ์
import { revalidatePath } from "next/cache";
import Link from "next/link";

export default async function EditProjectPage({ params }: { params: { id: string } }) {
  // 1. เช็คสิทธิ์ Admin (Whitelist)
  const session = await getServerSession(authOptions);
  const allowedEmails = ["blalba@gmail.com"]; // แก้เป็นอีเมลของคุณ
  const isAllowed = session?.user?.email && 
                    allowedEmails.map(e => e.toLowerCase())
                                 .includes(session.user.email.toLowerCase());

  if (!isAllowed) {
    redirect("/api/auth/signin?callbackUrl=/admin/edit/" + params.id);
  }

  // 2. ดึงข้อมูลเดิมมาใส่ในฟอร์ม
  const project = await prisma.allProject.findUnique({
    where: { id: params.id },
  });

  if (!project) notFound();

  // 3. Server Action สำหรับ Update ข้อมูล
  async function updateProject(formData: FormData) {
    "use server";
    
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const link = formData.get("link") as string;
    const tagsInput = formData.get("tags") as string;
    const tags = tagsInput ? tagsInput.split(",").map(t => t.trim()) : [];

    await prisma.allProject.update({
      where: { id: params.id },
      data: { title, description, link, tags },
    });

    revalidatePath("/admin");
    revalidatePath("/");
    redirect("/admin");
  }

  return (
    <main className="min-h-screen bg-[#F9F9F9] text-black selection:bg-black selection:text-white">
      {/* Background noise effect */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 py-20 relative z-10">
        {/* Navigation Back */}
        <Link 
          href="/admin" 
          className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 hover:text-black transition-all duration-500 mb-16"
        >
          <span className="group-hover:-translate-x-2 transition-transform duration-500">←</span> 
          Cancel & Back
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Side: Title & Status */}
          <div className="lg:col-span-4">
            <h1 className="text-6xl font-medium tracking-tighter leading-[0.8] mb-6 uppercase">
              Edit <br /> <span className="text-gray-200 italic">Work</span>
            </h1>
            <p className="text-xs uppercase tracking-widest font-bold text-gray-400">
              Editing ID: {params.id.substring(0, 8)}...
            </p>
          </div>

          {/* Right Side: Form (Design ตามที่คุณชอบ) */}
          <div className="lg:col-span-8 bg-white p-10 md:p-14 rounded-[3rem] shadow-sm border border-gray-100">
            <form action={updateProject} className="space-y-12">
              
              {/* Project Title */}
              <div className="group relative">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-300 group-focus-within:text-black transition-colors duration-500 block mb-2">
                  01 — Project Title
                </label>
                <input
                  name="title"
                  type="text"
                  defaultValue={project.title}
                  required
                  className="w-full bg-transparent border-b border-gray-100 py-4 outline-none focus:border-black transition-all duration-700 text-3xl font-light placeholder:text-gray-100"
                />
              </div>

              {/* Description */}
              <div className="group relative">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-300 group-focus-within:text-black transition-colors duration-500 block mb-2">
                  02 — Description
                </label>
                <textarea
                  name="description"
                  defaultValue={project.description}
                  required
                  rows={5}
                  className="w-full bg-transparent border-b border-gray-100 py-4 outline-none focus:border-black transition-all duration-700 text-lg font-light placeholder:text-gray-100 resize-none"
                ></textarea>
              </div>

              {/* Link & Tags Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="group relative">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-300 group-focus-within:text-black transition-colors duration-500 block mb-2">
                    03 — Live Link / Repo
                  </label>
                  <input
                    name="link"
                    type="text"
                    defaultValue={project.link || ""}
                    placeholder="https://..."
                    className="w-full bg-transparent border-b border-gray-100 py-2 outline-none focus:border-black transition-all duration-700 text-sm placeholder:text-gray-100"
                  />
                </div>

                <div className="group relative">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-300 group-focus-within:text-black transition-colors duration-500 block mb-2">
                    04 — Technologies
                  </label>
                  <input
                    name="tags"
                    type="text"
                    defaultValue={project.tags.join(", ")}
                    placeholder="React, Next.js, etc."
                    className="w-full bg-transparent border-b border-gray-100 py-2 outline-none focus:border-black transition-all duration-700 text-sm placeholder:text-gray-100"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-10">
                <button 
                  type="submit"
                  className="group relative w-full h-16 overflow-hidden bg-black text-white rounded-full transition-all duration-500 active:scale-[0.98]"
                >
                  <div className="absolute inset-0 bg-neutral-800 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                  <span className="relative text-[10px] uppercase tracking-[0.4em] font-bold">
                    Update Changes ↗
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}