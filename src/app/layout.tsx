import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Providers } from "@/components/Providers"; // อย่าลืม Import Providers มาด้วย

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Portfolio 2026",
  description: "Minimalist Web Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* 1. หุ้มด้วย Providers เพื่อให้ใช้ Session ได้ทั่วทั้งแอป */}
        <Providers>
          
          {/* 2. วาง Navbar ไว้บนสุดของ Body */}
          <Navbar />

          {/* 3. ส่วนของเนื้อหาแต่ละหน้าจะมาโผล่ตรงนี้ */}
          {children}

        </Providers>
      </body>
    </html>
  );
}