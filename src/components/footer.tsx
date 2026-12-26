import { navigationConfig, personalInfo } from "@config/portfolio-config";
import SocialIcons from "./social-icons";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-12 text-sm text-gray-400">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="brand-text w-fit text-xl font-black">{navigationConfig.logo.text}{navigationConfig.logo.domain}</p>
          <p className="mt-3 max-w-md leading-relaxed">{personalInfo.bio}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-bold text-white">Quick Links</h2>
          <ul className="mt-3 space-y-2">
            {navigationConfig.menuItems.map((item) => (
              <li key={item.id}><a href={`#${item.id}`} className="hover:text-white">{item.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0">
          <h2 className="font-bold text-white">Contact Info</h2>
          <a href={`mailto:${personalInfo.email}`} className="mt-3 block break-words hover:text-white">{personalInfo.email}</a>
          <div className="mt-4 flex gap-3"><SocialIcons /></div>
        </div>
      </div>
    </footer>
  );
}
