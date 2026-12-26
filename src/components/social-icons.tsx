import { FaFacebookF, FaGithub, FaInstagram } from "react-icons/fa6";
import { socialLinks } from "@config/portfolio-config";

const links = [
  { label: "GitHub", href: socialLinks.github, Icon: FaGithub },
  { label: "Facebook", href: socialLinks.facebook, Icon: FaFacebookF },
  { label: "Instagram", href: socialLinks.instagram, Icon: FaInstagram },
].filter((link) => link.href);

export default function SocialIcons() {
  return links.map(({ label, href, Icon }) => (
    <a
      key={label}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-gray-300 transition hover:border-(--primary) hover:text-white"
    >
      <Icon className="size-4" aria-hidden />
    </a>
  ));
}
