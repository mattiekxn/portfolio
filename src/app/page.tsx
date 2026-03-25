"use client";
import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";

export default async function HomePage() {
  // 1. เช็ค Session เพื่อดูว่าเป็นเจ้าของเว็บไหม
  const session = await getServerSession(authOptions);
  const adminEmail = "blabla@gmail.com";
  const isAdmin = session?.user?.email?.toLowerCase() === adminEmail.toLowerCase();

  // 2. ดึงข้อมูลโปรเจกต์จริงจาก Database
  const projects = await prisma.allProject.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-[#F9F9F9] text-black selection:bg-black selection:text-white">
      
      {/* --- Hero Section --- */}
      <section className="px-8 md:px-12 pt-24 pb-40 max-w-7xl mx-auto">
        <span className="text-[10px] uppercase tracking-[0.5em] text-gray-400 mb-6 block font-bold">
          Based in Thailand
        </span>
        <h1 className="text-[12vw] leading-[0.85] font-medium tracking-tighter mb-12 italic">
          Website <br /> 
          <span className="text-gray-300 italic">— DEVELOPER</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-xl leading-relaxed">
          สร้างสรรค์ประสบการณ์ดิจิทัลที่เน้นความเรียบง่ายแต่ทรงพลัง 
          ผสมผสานระหว่าง <span className="text-black">Modern Code</span> และ <span className="text-black">Minimal Design</span>
        </p>
      </section>

      {/* --- Selected Works Section --- */}
      <section id="work" className="px-8 md:px-12 py-32 bg-white rounded-[3rem] shadow-[0_-20px_40px_rgba(0,0,0,0.02)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-20 border-b border-gray-100 pb-8">
            <div>
              <h2 className="text-4xl font-medium tracking-tighter mb-2">Selected Works</h2>
              <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Total Projects ({projects.length})</p>
            </div>
          </div>

          {/* Grid แสดงผลงาน */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {projects.length > 0 ? (
              projects.map((project) => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  isAdmin={isAdmin} 
                />
              ))
            ) : (
              <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-100 rounded-[2rem]">
                <p className="text-gray-300 italic">No works added yet.</p>
              </div>
            )}
          </div>
        </div>
      </section>

        {/* --- About Section ในหน้า app/page.tsx --- */}
        <section id="about" className="px-12 py-32 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <img src="/your-profile.jpg" className="rounded-[2rem] filter grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
          <div className="space-y-8">
            <h2 className="text-5xl font-medium tracking-tighter">About Me</h2>
            <p className="text-xl text-gray-500 leading-relaxed">
              ผมเป็นนักพัฒนาที่หลงใหลในการสร้าง Digital Experience...
            </p>
            {/* ส่วนโชว์สถิติแบบในรูป */}
            <div className="pt-8 border-t border-gray-100">
              <span className="text-4xl font-bold tracking-tighter">120%</span>
              <p className="text-[10px] uppercase tracking-widest text-gray-400">Average increase in engagement</p>
            </div>
          </div>
        </section>
      {/* --- Footer --- */}
      <footer className="bg-black text-white pt-40 pb-20 px-12 rounded-t-[3rem] mt-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[4vw] leading-none font-medium tracking-tighter mb-20 hover:italic transition-all cursor-default">
            LET'S WORK <br /> TOGETHER
          </h2>
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 opacity-50 text-[10px] uppercase tracking-[0.2em] font-bold">
            <p>hello@yourdomain.com</p>
            <p>© 2026 ALL RIGHTS RESERVED</p>
          </div>
        </div>
      </footer>
    </main>
  );
}