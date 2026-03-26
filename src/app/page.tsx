import { prisma } from "@/lib/db";
import ProjectCard from "@/components/ProjectCard";
import AboutTitle from "@/components/AboutTitle";
import Footer from "@/components/Footer";

import "./hero.css";

export default async function HomePage() {
  const projects = await prisma.allProject.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-black text-white selection:bg-[#EDDCC6] selection:text-black">
      <section className="relative px-8 md:px-12 pt-24 pb-32 max-w-7xl mx-auto flex flex-col items-center justify-center text-center overflow-hidden">
        <span className="text-[11px] uppercase tracking-[0.6em] text-gray-500 mb-10 block font-bold">
          Based in Thailand
        </span>
        <div className="hero-split-wrapper mb-12">
          <h2 className="split-text-reveal text-6xl md:text-7xl lg:text-8xl">
            Developer
            <span>Developer</span>
            <span>Developer</span>
            <span className="split-inner-text">Website</span>
          </h2>
        </div>
        <div className="typewriter-wrapper">
          <div className="inline-block max-w-max">
           <p className="typewriter-animation">              
            "Hi, I am a developer shaping the future of the web
              <br />
              through purposeful design with a minimalist touch."
            </p>
          </div>
        </div>
      </section>

      {/* --- Selected Works Section --- */}
<section id="work" className="px-8 md:px-12 py-32 bg-white text-black rounded-[3rem] shadow-[0_-20px_40px_rgba(0,0,0,0.02)]">
  <div className="max-w-7xl mx-auto">
    <div className="flex justify-between items-end mb-24 border-b border-gray-100 pb-12">
      <div className="space-y-2">
        <h3 className="text-xl font-medium tracking-tighter">Selected Works</h3>
        <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">
          Archive / Total ({projects.length})
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
      {projects.length > 0 ? (
        projects.map((project) => (
          <div key={project.id} className="group cursor-none"> 
            <ProjectCard project={project} />
          </div>
        ))
      ) : (
        <div className="col-span-full py-40 text-center border border-dashed border-gray-200 rounded-[3rem]">
          <p className="text-gray-300 italic font-serif">Awaiting new creations...</p>
        </div>
      )}
    </div>
  </div>
</section>

      <section id="about" className="px-8 md:px-12 py-32 bg-white text-black border-t border-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gray-100">
p            <img 
              src="https://69c41a66db58cba4d742c6bf.imgix.net/portfolio/ks.jpg"
              alt="Profile"
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="space-y-8">
              <AboutTitle />
            <p className="text-lg text-gray-600 leading-relaxed font-light">
              I'm Kanyanat Suwanmanee <br />
              Crafting the future of the web through scalable cloud services and purposeful design. 
              Committed to continuous growth and aesthetic excellence.
            </p>

            <div className="space-y-10 pt-10 border-t border-gray-100">
              <div className="space-y-6">
                <h3 className="text-[10px] uppercase tracking-[0.5em] text-gray-400 font-bold">Tech Stack & Expertise</h3>
                
                <div className="flex flex-wrap gap-3">
                  {[
                    'Next.js', 'TypeScript', 'Tailwind CSS', 
                    'Node.js', 'PostgreSQL', 'Cloud Hosting', 
                    'UI/UX Design'
                  ].map((skill) => (
                    <span key={skill} className="px-5 py-2.5 bg-gray-50 text-[11px] font-bold uppercase tracking-widest text-gray-600 rounded-full border border-gray-100 hover:bg-black hover:text-white hover:border-black transition-all duration-300 cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    <Footer />
  </main>
  );
}