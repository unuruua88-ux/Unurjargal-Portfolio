import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

// =============================================================================
// PERSONAL INFORMATION CONFIGURATION
// =============================================================================
// Энд өөрийн хувийн мэдээллээ оруулна уу / Enter your personal information here
// Хоосон ("") үлдээсэн мэдээлэл сайт дээр харагдахгүй.
export const personalInfo = {
  // Үндсэн мэдээлэл / Basic Information
  name: "Unurjargal",
  nickname: "Unur", // Товч нэр / Short name
  nameJapanese: "ウヌル", // Япон хэл дээрх нэр / Japanese name
  title: "IT Engineer", // Албан тушаал / Job title

  // Холбоо барих мэдээлэл / Contact Information
  email: "unuruu.a88@gmail.com",
  phone: "", // Утсаа нийтэд харуулах бол энд бичнэ
  location: "", // Жишээ: "Tokyo, Japan"

  // Танилцуулга / Bio descriptions
  bio: "IT engineer with a background in education and information technology. I build web applications with React and Next.js, develop systems, and analyze data. I speak Mongolian, Japanese (N2) and English.",
  longBio:
    "I have worked as an IT teacher, IT engineer, system engineer and statistical analyst in Mongolia, and as a translator and interpreter in Japan. Today I bring that experience together by building web applications with React, Next.js and Firebase.",
  description: "Portfolio of Unurjargal, IT engineer: web projects, skills and experience.",

  // Зураг / Images
  avatar: "/portfolio.png", // public фолдер дотор байрлуулна / Place in public folder
  resumeUrl: "/unurjargal-cv.pdf", // CV файлын зам / CV file path

  // Статистик / Statistics
  yearsOfExperience: 12,

  // Ажлын төлөв / Work status. Жишээ: "Available for freelance projects"
  availability: "",

  // Хэлний мэдлэг / Language Skills
  languages: [
    { name: "Mongolian", level: "Native" },
    { name: "Japanese", level: "JLPT N2" },
    { name: "English", level: "" },
  ],

  // Боловсрол / Education
  education: [
    { degree: "Japanese Language Proficiency Test N2", period: "2025" },
    { degree: "Master's degree, Software Engineering", period: "2014 – 2016" },
    { degree: "Bachelor's degree, Information Technology", period: "2006 – 2010" },
  ],

  // Сонирхол / Interests
  interests: ["Web development", "Data analysis", "Education technology", "Japanese language"],
};

// =============================================================================
// SOCIAL MEDIA & EXTERNAL LINKS CONFIGURATION
// =============================================================================
export const socialLinks = {
  github: "https://github.com/unuruua88-ux",
  facebook: "", // Холбоосоо бичихэд дүрс нь өөрөө гарч ирнэ
  instagram: "",
};

// =============================================================================
// SKILLS CONFIGURATION
// =============================================================================
// level: 0-100. Өөрөө үнэлж бичихэд Proficiency зураас харагдана. Жишээ: level: 80
export type Skill = { name: string; color: string; level?: number };

export const skills: { category: string; items: Skill[] }[] = [
  {
    category: "Frontend",
    items: [
      { name: "JavaScript", color: "#F7DF1E" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "React", color: "#61DAFB" },
      { name: "Next.js", color: "#FFFFFF" },
      { name: "Tailwind CSS", color: "#06B6D4" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", color: "#5FA04E" },
      { name: "Python", color: "#4B8BBE" },
      { name: "Java", color: "#F89820" },
      { name: "C#", color: "#A179DC" },
      { name: "PHP", color: "#8892BF" },
      { name: "Firebase", color: "#FFCA28" },
    ],
  },
  {
    category: "Data",
    items: [
      { name: "SQL Server", color: "#E05A5A" },
      { name: "PostgreSQL", color: "#6A9BD1" },
      { name: "MySQL", color: "#00A3C4" },
      { name: "Tableau", color: "#E97627" },
      { name: "ArcGIS", color: "#4CB5F5" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", color: "#F05032" },
      { name: "Linux", color: "#FCC624" },
      { name: "PowerShell", color: "#6CA0DC" },
      { name: "WordPress", color: "#4FA3C7" },
    ],
  },
];

// =============================================================================
// PROJECTS CONFIGURATION
// =============================================================================
// Шинэ төсөл нэмэх: { ... } блокыг бүтнээр нь хуулаад id, мэдээллийг солино.
// Зургаа public хавтсанд хийгээд "/нэр.png" гэж бичнэ.
export const projects = [
  {
    id: 1,
    title: "ABS Build",
    description: "Construction company website with an admin panel",
    longDescription:
      "A company website where news, projects and services are managed from a protected admin panel.",
    image: "/abs.jpg",
    technologies: ["Next.js", "Tailwind CSS", "Firebase"],
    githubUrl: "", // Private repo
    demoUrl: "https://abs-construction-rho.vercel.app",
    category: "fullstack",
    features: ["Admin panel for news, projects and services", "Project and news detail pages", "Contact form"],
    createdAt: "2026-12",
  },
  {
    id: 2,
    title: "Burger AI",
    description: "Bilingual burger ordering app",
    longDescription:
      "Build a burger from 18 ingredients, add it to the cart and follow the order. Administrators move each order through its stages.",
    image: "/burger-ai.jpg",
    technologies: ["React", "TypeScript", "Firebase"],
    githubUrl: "https://github.com/unuruua88-ux/burger-ai",
    demoUrl: "https://burger-ai-rho.vercel.app",
    category: "fullstack",
    features: ["Email and password sign-in", "Cart, checkout and order status", "Mongolian and English"],
    createdAt: "2026-12",
  },
  {
    id: 3,
    title: "Burger Builder",
    description: "Build your own burger and order delivery",
    longDescription:
      "Add or remove ingredients and the burger picture updates at once. Includes delivery details, order tracking and reward points.",
    image: "/burger-builder.jpg",
    technologies: ["React", "Firebase"],
    githubUrl: "https://github.com/unuruua88-ux/BURGERBUILDER",
    demoUrl: "https://burger-build-ten.vercel.app",
    category: "frontend",
    features: ["Live burger preview", "Order tracking", "Mongolian (₮) and English ($)"],
    createdAt: "2026-12",
  },
  {
    id: 4,
    title: "FireMovie",
    description: "Movie app with user accounts",
    longDescription:
      "A React app where visitors register and sign in with Firebase Authentication before they can watch movies.",
    image: "/firemovie.png",
    technologies: ["React", "React Router", "Firebase"],
    githubUrl: "https://github.com/unuruua88-ux/firemovie",
    demoUrl: "https://firemovie-unur.vercel.app",
    category: "frontend",
    features: ["Register, sign in and sign out", "Movies page for signed-in users only", "Works on mobile"],
    createdAt: "2026-12",
  },
];

export type Project = (typeof projects)[number];

// =============================================================================
// WORK EXPERIENCE CONFIGURATION
// =============================================================================
export const experiences = [
  { title: "Translator and Interpreter", company: "SHEFCO Co., Ltd., Japan", period: "2025", description: "Japanese and Mongolian translation and interpreting." },
  { title: "Statistical Analyst", company: "Education Evaluation Center, Mongolia", period: "2021 – 2023", description: "Statistical analysis and data processing for education assessment." },
  { title: "System Engineer", company: "Mongolian National University of Education", period: "2020 – 2021", description: "Engineering work on university systems and data." },
  { title: "IT Engineer", company: "Ministry of Environment and Tourism, Mongolia", period: "2017 – 2019", description: "IT environment and software for the organization." },
  { title: "IT and Physics Teacher", company: "Vocational school and high school, Mongolia", period: "2010 – 2017", description: "Lesson planning, teaching materials, teaching and assessment." },
];

// =============================================================================
// CONTACT INFORMATION CONFIGURATION
// =============================================================================
// Дээрх personalInfo-оос автоматаар авна. Хоосон мөр харагдахгүй.
type ContactItem = { label: string; value: string; icon: LucideIcon; href?: string };

const allContactInfo: ContactItem[] = [
  { label: "Email", value: personalInfo.email, icon: Mail, href: `mailto:${personalInfo.email}` },
  { label: "Phone", value: personalInfo.phone, icon: Phone, href: `tel:${personalInfo.phone}` },
  { label: "Location", value: personalInfo.location, icon: MapPin },
  { label: "Availability", value: personalInfo.availability, icon: Clock },
];

export const contactInfo = allContactInfo.filter((item) => item.value);

// =============================================================================
// EMAILJS CONFIGURATION
// =============================================================================
// EmailJS дээр Service ID, Template ID хоёрыг яг эдгээр нэрээр хадгална.
// Public Key-г .env.local файлд бичнэ (README-г үзнэ үү).
export const emailConfig = {
  serviceId: "unur-portfolio",
  templateId: "unur-portfolio",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
};

// =============================================================================
// HERO CONFIGURATION
// =============================================================================
export const heroConfig = {
  badge: "helloAI.init()",
  // "Hi, I'm ..." хэсэгт ээлжлэн гарах нэрс
  names: [personalInfo.nickname.toUpperCase(), personalInfo.nameJapanese, "IT ENGINEER"],
  // "> ..." хэсэгт бичигдэх өгүүлбэрүүд
  phrases: ["Welcome to my portfolio", "Building with Next.js...", "System online. Ready to code"],
};

// =============================================================================
// THEME AND STYLING CONFIGURATION
// =============================================================================
export const themeConfig = {
  primaryColor: "#06B6D4", // Cyan
  secondaryColor: "#8B5CF6", // Purple
  accentColor: "#EC4899", // Pink
};

// =============================================================================
// NAVIGATION CONFIGURATION
// =============================================================================
export const navigationConfig = {
  // Цэсний элементүүд / Menu items
  menuItems: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ],
  // Лого тохиргоо / Logo configuration
  logo: {
    text: personalInfo.nickname,
    domain: ".portfolio",
  },
};

// =============================================================================
// SEO AND META INFORMATION CONFIGURATION
// =============================================================================
export const seoConfig = {
  title: `${personalInfo.nickname} - ${personalInfo.title}`,
  description: personalInfo.description,
  keywords: [personalInfo.name, personalInfo.title, "Portfolio", "React", "Next.js"],
};
