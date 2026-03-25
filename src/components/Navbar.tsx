"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

export default function Navbar() {
  const { data: session, status } = useSession();
  
  const adminEmail = "kanyanatsuwanmanee27@gmail.com"; 
  const isAdmin = session?.user?.email?.toLowerCase() === adminEmail.toLowerCase();

  return (
    // เปลี่ยนเป็น bg-black (ดำสนิท) และ text-white
    <nav className="flex justify-between items-center px-8 md:px-12 py-8 bg-black sticky top-0 z-50 border-b border-white/5 text-white">
      
      {/* Logo */}
      <Link href="/" className="text-xl font-bold tracking-tighter hover:text-[#EDDCC6] transition-colors duration-500">
        PORTFOLIO.
      </Link>

      <div className="flex gap-12 items-center">
        <Link 
          href="/#work" 
          className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 hover:text-[#EDDCC6] transition-all duration-500 relative group"
        >
          Work
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#EDDCC6] transition-all duration-500 group-hover:w-full"></span>
        </Link>
        
        <Link 
          href="/#about" 
          className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 hover:text-[#EDDCC6] transition-all duration-500 relative group"
        >
          About
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#EDDCC6] transition-all duration-500 group-hover:w-full"></span>
        </Link>

        {/* Auth Section */}
        <div className="flex items-center gap-8 border-l border-white/10 pl-10">
          {status === "authenticated" ? (
            <>
              {isAdmin && (
                <Link 
                  href="/admin" 
                  className="bg-[#EDDCC6] text-black px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-all duration-500 active:scale-95 shadow-lg shadow-[#EDDCC6]/10"
                >
                  Dashboard
                </Link>
              )}
              
              <button 
                onClick={() => signOut({ callbackUrl: '/' })}
                className="text-[10px] uppercase tracking-widest font-bold text-gray-500 hover:text-[#EDDCC6] transition-colors duration-500"
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link 
              href="/api/auth/signin" 
              className="group relative px-8 py-2.5 overflow-hidden border border-[#EDDCC6]/30 rounded-full transition-all duration-500 hover:border-[#EDDCC6]"
            >
              {/* Hover Effect: พื้นหลังสี #EDDCC6 เลื่อนขึ้น */}
              <div className="absolute inset-0 bg-[#EDDCC6] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              <span className="relative text-[10px] uppercase tracking-widest font-bold text-[#EDDCC6] group-hover:text-black transition-colors duration-500">
                Login
              </span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}