"use client";

import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { heroConfig, personalInfo } from "@config/portfolio-config";
import SocialIcons from "./social-icons";

// Үгсийг нэг нэг үсгээр бичиж, арилгаад дараагийнх руу шилжинэ
function useTypewriter(words: string[], speed: number) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let length = Array.from(words[0]).length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      length += deleting ? -1 : 1;
      const letters = Array.from(words[word]);
      setText(letters.slice(0, length).join(""));
      let wait = deleting ? speed / 2 : speed;
      if (deleting && length === 0) {
        deleting = false;
        word = (word + 1) % words.length;
      } else if (!deleting && length === letters.length) {
        deleting = true;
        wait = 2200;
      }
      timer = setTimeout(tick, wait);
    };

    timer = setTimeout(tick, 2500);
    return () => clearTimeout(timer);
  }, [words, speed]);

  return text;
}

export default function Hero() {
  const name = useTypewriter(heroConfig.names, 120);
  const phrase = useTypewriter(heroConfig.phrases, 60);

  return (
    <section id="home" className="grid-lines flex min-h-svh items-center pt-24 pb-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 lg:grid-cols-[3fr_2fr]">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 px-4 py-1.5 text-sm text-cyan-400">
            <span className="size-1.5 rounded-full bg-cyan-400" /> {heroConfig.badge}
          </p>
          <h1 className="mt-8 text-5xl sm:text-6xl">
            <span className="sr-only">Hi, I&apos;m {personalInfo.name}</span>
            <span aria-hidden className="flex min-h-[2.4em] flex-wrap items-baseline gap-x-4 sm:min-h-[1.3em]">
              Hi, I&apos;m <span className="brand-text text-4xl font-black sm:text-5xl">{name}</span>
            </span>
          </h1>
          <p className="mt-2 text-sm font-semibold tracking-wide text-gray-400 uppercase">{personalInfo.title}</p>
          <p aria-hidden className="mt-1 min-h-8 text-xl font-semibold text-cyan-400">&gt; {phrase}</p>
          <p className="mt-8 max-w-xl leading-relaxed text-gray-300">{personalInfo.bio}</p>
          {personalInfo.location && (
            <p className="mt-5 flex items-center gap-2 text-sm text-gray-400">
              <MapPin className="size-4" aria-hidden /> {personalInfo.location}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="brand-fill flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold">
              View My Projects <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href={personalInfo.resumeUrl}
              download={`${personalInfo.name}-Resume.pdf`}
              className="rounded-full border border-cyan-500/50 px-6 py-3 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-500/10"
            >
              Download CV
            </a>
          </div>
          <div className="mt-6 flex gap-3"><SocialIcons /></div>
        </div>

        <div className="mx-auto w-full max-w-80 rounded-full bg-linear-to-br from-(--accent) via-(--secondary) to-(--primary) p-1">
          <Image
            src={personalInfo.avatar}
            alt={personalInfo.name}
            width={640}
            height={640}
            preload
            className="aspect-square w-full rounded-full border-4 border-black object-cover object-[50%_20%]"
          />
        </div>
      </div>
    </section>
  );
}
