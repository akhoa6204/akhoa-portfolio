import Image from "next/image";
import Link from "next/link";
import type { Profile } from "@/types/portfolio";

const footerLinks = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="bg-navy-950 text-sm text-mist">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 pb-8 pt-14 lg:px-14">
        <div aria-hidden="true" className="relative aspect-[1168/130] w-full">
          <Image
            src="/illustrations/han-river-bridge.svg"
            alt=""
            fill
            unoptimized
            className="object-contain"
          />
        </div>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-1.5">
            <strong className="font-display text-[34px] font-black uppercase leading-none text-white">
              {profile.name}
            </strong>
            <span className="text-[15px] text-ice">
              {profile.role} · Đà Nẵng, Vietnam
            </span>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-[15px] font-medium">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-[#e8eef4] hover:text-gold">
                {link.label}
              </Link>
            ))}
            <Link href="/#top" className="text-gold hover:text-gold-pale">
              Back to top ↑
            </Link>
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-[#16395c] pt-4.5 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Built with Next.js, Firebase and Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
