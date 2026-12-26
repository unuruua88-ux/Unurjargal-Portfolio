"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import { personalInfo } from "@config/portfolio-config";

export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] flex items-center justify-center gap-3 bg-black"
        >
          <span className="rounded-lg border border-white/15 bg-white/5 p-2 text-(--primary)">
            <Terminal className="size-6" aria-hidden />
          </span>
          <span className="brand-text text-3xl font-black uppercase">{personalInfo.nickname}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
