"use client";

import { Download } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { experiences, personalInfo, projects, skills } from "@config/portfolio-config";

const tabs = ["About", "Experience", "Education", "Interests"] as const;

const stats = [
  { value: `${personalInfo.yearsOfExperience}+`, label: "Years Experience" },
  { value: projects.length, label: "Projects" },
  { value: skills.flatMap((group) => group.items).length, label: "Technologies" },
  { value: personalInfo.languages.length, label: "Languages" },
];

const card = "rounded-xl border border-white/10 bg-white/5 p-4";

export default function About() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("About");

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = personalInfo.resumeUrl;
    link.download = `${personalInfo.name}-Resume.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="grid-lines bg-linear-to-br from-black via-purple-950/60 to-black px-5 py-24">
      <h2 className="brand-text mx-auto w-fit text-4xl font-black">About Me</h2>
      <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white/10 bg-black/40 p-5 sm:p-8">
        <div className="flex items-center gap-4">
          <Image src={personalInfo.avatar} alt="" width={96} height={96} className="size-12 rounded-xl object-cover object-[50%_20%]" />
          <div>
            <h3 className="text-xl font-bold">{personalInfo.name}</h3>
            <p className="text-sm text-purple-300">{personalInfo.title}</p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className={`${card} flex flex-col-reverse text-center`}>
              <dt className="text-xs text-gray-300">{stat.label}</dt>
              <dd className="text-xl font-bold text-cyan-300">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div role="tablist" aria-label="About" className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {tabs.map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              id={`tab-${name}`}
              aria-selected={tab === name}
              aria-controls="about-panel"
              onClick={() => setTab(name)}
              className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                tab === name ? "brand-fill border-transparent" : "border-white/15 bg-white/5 text-gray-300 hover:text-white"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div id="about-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-6 space-y-3">
          {tab === "About" && <p className={`${card} leading-relaxed text-gray-200`}>{personalInfo.longBio}</p>}
          {tab === "Experience" &&
            experiences.map((job) => (
              <div key={job.period} className={card}>
                <p className="text-sm text-cyan-400">{job.period}</p>
                <h4 className="font-semibold">{job.title}</h4>
                <p className="text-sm text-purple-300">{job.company}</p>
                <p className="mt-1 text-sm text-gray-300">{job.description}</p>
              </div>
            ))}
          {tab === "Education" &&
            personalInfo.education.map((item) => (
              <div key={item.degree} className={card}>
                <p className="text-sm text-cyan-400">{item.period}</p>
                <h4 className="font-semibold">{item.degree}</h4>
              </div>
            ))}
          {tab === "Interests" && (
            <ul className="grid gap-3 sm:grid-cols-2">
              {personalInfo.interests.map((interest) => <li key={interest} className={card}>{interest}</li>)}
            </ul>
          )}
        </div>

        <div className="mt-6 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
          <div className={`${card} min-w-0`}>
            <p className="mb-1 font-medium text-cyan-400">Email:</p>
            <p className="break-words">{personalInfo.email}</p>
          </div>
          <div className={card}>
            <p className="mb-1 font-medium text-cyan-400">Languages:</p>
            <p>{personalInfo.languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(", ")}</p>
          </div>
        </div>

        {/* CV татаж авах товч / CV download button */}
        <div className="mt-6 flex justify-center border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={downloadResume}
            className="flex items-center gap-3 rounded-2xl border px-6 py-3 font-semibold border-cyan-500/40 bg-purple-950/50 text-white transition hover:border-cyan-400"
          >
            <Download className="size-5 text-cyan-400" aria-hidden /> Download Resume
          </button>
        </div>
      </div>
    </section>
  );
}
