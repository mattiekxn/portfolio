"use client";
import { useEffect, useState, useRef } from "react";

export default function Footer() {
  const [isFooterInView, setIsFooterInView] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsFooterInView(true);
      },
      { threshold: 0.1 }
    );
    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

   const socialLinks = [
    { name: "Github ↗", url: "https://github.com/mattiekxn" },
    { name: "LinkedIn ↗", url: "www.linkedin.com/in/kanyanat-suwanmanee-2568b73b3" },
  ];

  return (
    <footer 
      ref={footerRef}
      className={`bg-black text-white pt-24 pb-10 px-8 md:px-12 rounded-t-[3rem] relative z-10 transition-opacity duration-1000 ${isFooterInView ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
          <h4 className="text-[8vw] md:text-[5vw] leading-[1] font-medium tracking-tighter cursor-default">
            <span className="block overflow-hidden">
              <span className={`block transition-transform duration-1000 ${isFooterInView ? 'translate-y-0' : 'translate-y-full'}`}>
                LET'S WORK
              </span>
            </span>
            <span className="block overflow-hidden italic font-serif text-[#EDDCC6] ml-12 md:ml-24">
              <span className={`block transition-transform duration-1000 delay-200 ${isFooterInView ? 'translate-y-0' : 'translate-y-full'}`}>
                TOGETHER
              </span>
            </span>
          </h4>
        </div>

        {/* Bottom Section: จัดให้ดู Clean และชิดกันมากขึ้น */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end border-t border-white/5 pt-10">
          
          {/* Left: Contact */}
          <div className="space-y-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.4em] text-white/50 font-bold mb-2">Email</p>
              <a href="kanyanatsuwanmanee27@gmail.com" className="text-xl md:text-2xl font-light hover:text-[#EDDCC6] transition-colors">
                kanyanatsuwanmanee27@gmail.com
              </a>
            </div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-white/10 font-medium">
              © 2026 ALL RIGHTS RESERVED
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-2 md:justify-end">
            {socialLinks.map((link) => (
              <a 
                key={link.name}
                href={link.url} 
                target="_blank" 
                className="text-[12px] uppercase tracking-[0.2em] font-bold text-white/70 hover:text-[#EDDCC6] transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}