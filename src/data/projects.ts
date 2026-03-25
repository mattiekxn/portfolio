
export interface AllProject {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export const projects: AllProject[] = [
  {
    id: 1,
    title: "Curriculum Prediction System",
    description: "ระบบทำนายการเลือกหลักสูตรสำหรับนักศึกษาปี 1 โดยใช้ AI",
    tags: ["Next.js", "TypeScript", "Python"],
    link: "#",
  },
  {
    id: 2,
    title: "Store Management Platform",
    description: "ระบบจัดการร้านค้าครบวงจร พร้อมระบบสต็อกสินค้า",
    tags: ["React", "PostgreSQL", "neonbase"],
    link: "#",
  },
  {
    id: 3,
    title: "Shipping Label Generator",
    description: "เครื่องมือสร้างฉลากการจัดส่งสินค้าอัตโนมัติ",
    tags: ["Node.js", "PDFLib", "Tailwind"],
    link: "#",
  },
];