"use client";

import { useEffect, useState } from "react";

// Тогтмол утгууд: сервер, хөтөч дээр ижил зурагдана.
const petals = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 5 + ((i * 7) % 7),
  duration: 12 + ((i * 5) % 12),
  delay: -((i * 11) % 24),
}));

export default function FallingSakura() {
  const [on, setOn] = useState(true);

  // Ctrl+S дарж асааж, унтраана
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.code === "KeyS") {
        event.preventDefault();
        setOn((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {on && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
          {petals.map((petal, i) => (
            <span
              key={i}
              className="petal absolute top-0 rounded-[80%_0_80%_0] bg-pink-300/50"
              style={{
                left: `${petal.left}%`,
                width: petal.size,
                height: petal.size,
                animation: `fall ${petal.duration}s linear ${petal.delay}s infinite`,
              }}
            />
          ))}
        </div>
      )}
      <p className="fixed right-4 bottom-4 z-40 hidden rounded-lg border border-white/15 bg-black/70 px-3 py-2 text-xs text-gray-300 lg:block">
        Press Ctrl+S to toggle sakura 🌸
      </p>
    </>
  );
}
