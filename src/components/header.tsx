"use client";

import { motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigationConfig, personalInfo } from "@config/portfolio-config";
import SocialIcons from "./social-icons";

const navItems = navigationConfig.menuItems;

export default function Header() {
  const [active, setActive] = useState(navItems[0].id);
  const [open, setOpen] = useState(false);

  // Дэлгэцийн дунд байгаа хэсгийг цэсэнд тодруулна
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-2">
          <span className="brand-text text-2xl font-black">{navigationConfig.logo.text}</span>
          {navigationConfig.logo.domain && (
            <span className="rounded-md border border-cyan-500/30 px-2 py-0.5 text-xs text-cyan-400">
              {navigationConfig.logo.domain}
            </span>
          )}
        </a>

        {/* Десктоп навигаци / Desktop navigation */}
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`relative block rounded-full px-4 py-2 text-sm font-medium transition ${
                    active === item.id ? "text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {active === item.id && (
                    <motion.span layoutId="active-nav" className="brand-fill absolute inset-0 rounded-full" />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden lg:block"><SocialIcons /></span>
          <a
            href={personalInfo.resumeUrl}
            download={`${personalInfo.name}-Resume.pdf`}
            className="brand-fill flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
          >
            <Download className="size-4" aria-hidden /> Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center md:hidden"
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      {/* Утасны цэс / Mobile menu */}
      {open && (
        <nav aria-label="Mobile" className="border-t border-white/10 px-5 py-3 md:hidden">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)} className="block py-3 text-gray-200">
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
