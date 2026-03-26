"use client";
import { useState, useEffect } from "react";
import { AllProject } from "@prisma/client";
import Link from "next/link";
import { useSession } from "next-auth/react";

interface ProjectCardProps {
  project: AllProject & { imageUrl?: string | null };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { data: session } = useSession();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isAdmin = session?.user?.email === "kanyanatsuwanmanee27@gmail.com";

  if (!mounted) {
    return <div className="aspect-[4/5] bg-gray-50 rounded-[3rem] mb-8 animate-pulse" />;
  }
  return (
    <div className="group relative flex flex-col">
      
      <div className="aspect-[4/5] bg-[#F5F5F5] rounded-[3rem] overflow-hidden mb-8 relative transition-all duration-700 group-hover:shadow-2xl group-hover:shadow-black/5 border border-gray-100 flex items-center justify-center">
        
        {project.imageUrl ? (
          <img 
            src={project.imageUrl} 
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <span className="absolute text-[15rem] font-black text-white/40 select-none -bottom-10 -right-10 leading-none tracking-tighter transition-transform duration-1000 group-hover:scale-110">
            {project.title.charAt(0)}
          </span>
        )}

        {project.link && (
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="absolute inset-0 z-20"
          >
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.05] transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl transform translate-y-8 group-hover:translate-y-0 transition-all duration-500">
                <span className="text-2xl text-black">↗</span>
              </div>
            </div>
          </a>
        )}
      </div>

      <div className="px-2 relative z-30">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-2xl font-medium tracking-tighter group-hover:italic transition-all duration-300">
            {project.title}
          </h3>
          
          {isAdmin && (
            <Link 
              href={`/admin/edit/${project.id}`}
              className="relative z-40 text-[9px] uppercase tracking-widest font-bold bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-all shadow-lg"
            >
              Edit
            </Link>
          )}
        </div>

        <div className="flex flex-wrap gap-3 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
          {project.tags?.map((tag) => (
            <span key={tag} className="text-[10px] uppercase tracking-widest font-bold">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}