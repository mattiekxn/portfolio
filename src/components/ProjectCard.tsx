// src/components/ProjectCard.tsx
import { AllProject } from "@prisma/client";
import Link from "next/link";

interface ProjectCardProps {
  project: AllProject;
  isAdmin: boolean;
}

export default function ProjectCard({ project, isAdmin }: ProjectCardProps) {
  return (
    <div className="group relative">
      {/* 🖼 Image Container (Placeholder style) */}
      <div className="aspect-[4/5] bg-[#F5F5F5] rounded-[2rem] overflow-hidden mb-6 relative transition-all duration-700 group-hover:shadow-2xl group-hover:shadow-black/5 border border-gray-50">
        <div className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-[0.3em] font-bold text-gray-200">
          {project.title.substring(0, 2)} / Concept
        </div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.03] transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl transform translate-y-8 group-hover:translate-y-0 transition-all duration-500">
            <span className="text-2xl">↗</span>
          </div>
        </div>
      </div>

      {/* 📝 Content */}
      <div className="px-2">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-medium tracking-tight group-hover:underline decoration-1 underline-offset-8 transition-all">
            {project.title}
          </h3>
          
          {/* 🛠 Admin Tools: โชว์เฉพาะคุณ */}
          {isAdmin && (
            <div className="flex gap-2">
              <Link 
                href={`/admin/edit/${project.id}`}
                className="text-[9px] uppercase tracking-widest font-bold bg-gray-100 px-3 py-1 rounded-full hover:bg-black hover:text-white transition-colors"
              >
                Edit
              </Link>
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
          {project.tags.map((tag) => (
            <span key={tag} className="text-[10px] uppercase tracking-widest font-bold">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Link ไปที่ผลงาน (ถ้ามี) */}
      {project.link && (
        <a 
          href={project.link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="absolute inset-0 z-10"
          aria-label={`View ${project.title}`}
        ></a>
      )}
    </div>
  );
}