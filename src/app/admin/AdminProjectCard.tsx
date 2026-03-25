"use client";

import { AllProject } from "@prisma/client";
import { deleteProject } from "./actions"; // Import action สำหรับลบ
import Link from "next/link";
import { motion } from "framer-motion";

export default function AdminProjectCard({ project }: { project: AllProject }) {
  
  // Logic สำหรับปุ่มลบ
  const handleDelete = async () => {
    if (confirm(`คุณแน่ใจใช่ไหมที่จะลบโปรเจกต์นี้ "${project.title}"?`)) {
      await deleteProject(project.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative flex flex-col border-b border-gray-200 py-12 bg-white px-6 rounded-2xl mb-4 shadow-sm hover:border-black transition-all"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex-1">
          <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-2 block font-bold">
            {project.tags[0] || "Project"}
          </span>
          <h3 className="text-2xl font-medium tracking-tight text-gray-900 mb-4">
            {project.title}
          </h3>
          
          <p className="text-sm text-gray-500 max-w-lg mb-4 line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* --- ปุ่มจัดการ (Edit & Delete) --- */}
        <div className="flex items-center gap-3">
          {/* ไปหน้าแก้ไข (เราจะทำหน้านี้ในขั้นตอนถัดไป) */}
          <Link 
            href={`/admin/edit/${project.id}`} 
            className="text-xs uppercase tracking-widest font-bold border border-gray-900 px-5 py-2.5 rounded-full hover:bg-black hover:text-white transition-colors"
          >
            Edit
          </Link>
          
          {/* ปุ่มลบ */}
          <button 
            onClick={handleDelete}
            className="text-xs uppercase tracking-widest font-bold border border-red-200 text-red-400 px-5 py-2.5 rounded-full hover:bg-red-500 hover:text-white transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </motion.div>
  );
}