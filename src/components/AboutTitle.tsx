"use client";
import { useEffect, useRef, useState } from "react";

export default function AboutTitle() {
  const [isInView, setIsInView] = useState(false);
  const scrollRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // เมื่อเลื่อนมาเห็น ให้เริ่มเล่นแอนิเมชัน
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.5 }
    );

    if (scrollRef.current) {
      observer.observe(scrollRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const letters = [
    { char: "A", delay: 0.5 },
    { char: "B", delay: 0.8 },
    { char: "O", delay: 1.1 },
    { char: "U", delay: 1.4 },
    { char: "T", delay: 1.7 },
    { char: "M", delay: 2.0, gap: true },
    { char: "E", delay: 2.3 },
  ];

  return (
    <ul 
      ref={scrollRef}
      className={`about-title-container font-medium tracking-tighter text-6xl ${isInView ? 'animate' : ''}`}
    >
      {letters.map((item, index) => (
        <li 
          key={index} 
          style={{ "--i": item.delay } as any}
          className={item.gap ? "ml-4" : ""}
        >
          {item.char}
        </li>
      ))}
    </ul>
  );
}