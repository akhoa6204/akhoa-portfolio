import Image from "next/image";
import { resumeUrl } from "@/components/home-page/header";
import { DisplayHeading } from "@/components/ui/landmark";
import type { Profile } from "@/types/portfolio";

export function Contact({ profile }: { profile: Profile }) {
  const links = [
    { label: "GitHub", href: profile.socials.github },
    { label: "LinkedIn", href: profile.socials.linkedin },
    { label: "CV", href: resumeUrl },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-navy-900">
      <div aria-hidden="true" className="relative aspect-[1280/260] w-full">
        <Image
          src="/illustrations/my-khe-waves.svg"
          alt=""
          fill
          unoptimized
          className="object-cover object-bottom"
        />
      </div>
      <div className="bg-sand text-navy-800">
        <div className="mx-auto grid max-w-7xl items-end gap-12 px-5 pb-18 pt-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:px-14">
          <div className="flex flex-col gap-4">
            <DisplayHeading id="contact-title" className="text-5xl leading-[0.95] sm:text-[64px]">
              Have a role or project in mind?
            </DisplayHeading>
            <p className="m-0 text-lg leading-normal text-[#33475e]">
              Let&apos;s build something useful together.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="flex justify-between gap-4 break-all rounded-md bg-navy-800 px-5.5 py-4 text-[17px] font-semibold text-white transition-colors hover:bg-navy-700"
            >
              {profile.email} <span className="shrink-0 text-gold">Email</span>
            </a>
            <div className="flex gap-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-md border-[1.5px] border-navy-800 p-3.5 text-center font-semibold text-navy-800 transition-colors hover:bg-navy-800 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
