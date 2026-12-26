"use client";

import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { projects } from "@config/portfolio-config";

const categories = ["all", ...new Set(projects.map((project) => project.category))];

export default function Projects() {
  const [category, setCategory] = useState("all");
  const shown = projects.filter((project) => category === "all" || project.category === category);

  return (
    <section id="projects" className="px-5 py-24">
      <h2 className="text-center text-4xl font-black">Featured Projects</h2>
      <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap justify-center gap-2">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
            className={`rounded-full border px-5 py-2 text-sm font-semibold capitalize transition ${
              category === name ? "brand-fill border-transparent" : "border-white/15 text-gray-300 hover:text-white"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
        {shown.map((project) => (
          <article key={project.id} className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              width={1280}
              height={800}
              sizes="(min-width: 768px) 500px, 100vw"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="text-cyan-400">{project.description}</p>
              <p className="mt-3 text-sm leading-relaxed text-gray-300">{project.longDescription}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-gray-300">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li key={tech} className="rounded-full bg-white/10 px-3 py-1 text-xs">{tech}</li>
                ))}
              </ul>
              <div className="mt-auto flex gap-5 pt-5 text-sm font-semibold">
                <a href={project.demoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-cyan-400 hover:text-white">
                  <ExternalLink className="size-4" aria-hidden /> Live demo
                </a>
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-white">
                    <FaGithub className="size-4" aria-hidden /> Code
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
