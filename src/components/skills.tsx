import { ChartNoAxesColumn, Code, Database, Terminal } from "lucide-react";
import type { ComponentType } from "react";
import { FaJava } from "react-icons/fa6";
import {
  SiArcgis, SiFirebase, SiGit, SiJavascript, SiLinux, SiMysql, SiNextdotjs, SiNodedotjs, SiPhp,
  SiPostgresql, SiPython, SiReact, SiSharp, SiTailwindcss, SiTypescript, SiWordpress,
} from "react-icons/si";
import { skills } from "@config/portfolio-config";

// Энд байхгүй ур чадварт ерөнхий дүрс (Code) харагдана
const icons: Record<string, ComponentType<{ className?: string }>> = {
  JavaScript: SiJavascript, TypeScript: SiTypescript, React: SiReact, "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss, "Node.js": SiNodedotjs, Python: SiPython, Java: FaJava, "C#": SiSharp,
  PHP: SiPhp, Firebase: SiFirebase, "SQL Server": Database, PostgreSQL: SiPostgresql, MySQL: SiMysql,
  Tableau: ChartNoAxesColumn, ArcGIS: SiArcgis, Git: SiGit, Linux: SiLinux, PowerShell: Terminal,
  WordPress: SiWordpress,
};

const items = skills.flatMap((group) => group.items.map((skill) => ({ ...skill, category: group.category })));

function SkillCards({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 gap-6 pr-6">
      {items.map((skill) => {
        const Icon = icons[skill.name] ?? Code;
        return (
          <li
            key={skill.name}
            className="relative w-56 rounded-xl border border-white/10 bg-linear-to-br from-slate-900 via-purple-950 to-slate-900 p-5 pt-12 text-center"
          >
            <span className="absolute top-3 right-3 rounded-full border border-cyan-500/40 px-2.5 py-0.5 text-xs text-cyan-300">
              {skill.category}
            </span>
            <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-white/10" style={{ color: skill.color }}>
              <Icon className="size-8" />
            </span>
            <h3 className="mt-4 text-lg font-bold">{skill.name}</h3>
            {skill.level !== undefined && (
              <div className="mt-4 text-xs text-gray-300">
                <div className="flex justify-between"><span>Proficiency</span><span>{skill.level}%</span></div>
                <div className="mt-1 h-2 rounded-full bg-black/50">
                  <div className="h-2 rounded-full" style={{ width: `${skill.level}%`, background: skill.color }} />
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="grid-lines bg-linear-to-br from-slate-950 via-purple-950/50 to-slate-950 py-24">
      <h2 className="brand-text mx-auto w-fit px-5 text-center text-4xl font-black">Skills &amp; Technologies</h2>
      <div className="mx-auto mt-12 max-w-6xl overflow-hidden motion-reduce:overflow-x-auto">
        <div className="marquee flex w-max hover:[animation-play-state:paused]">
          <SkillCards />
          <SkillCards copy />
        </div>
      </div>
    </section>
  );
}
