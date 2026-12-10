import type { Profile } from "@/types/portfolio";
import Link from "next/link";

const navItems = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export const resumeUrl = "/resume/Phan-Nguyen-Anh-Khoa-Resume.pdf";

export function Header({ profile }: { profile: Profile }) {
  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-white/5 bg-navy-800/90 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 lg:px-14"
      >
        <Link
          href="/#top"
          className="font-display text-[22px] font-extrabold uppercase text-gold transition-colors hover:text-gold-pale"
        >
          {profile.shortName}
        </Link>

        <div className="flex items-center gap-5 text-[15px] font-medium sm:gap-7">
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#e8eef4] transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded bg-gold px-4 py-2 font-semibold text-navy-950 transition-colors hover:bg-gold-pale"
          >
            CV
          </a>
        </div>
      </nav>
    </header>
  );
}
