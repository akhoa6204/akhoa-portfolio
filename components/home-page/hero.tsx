import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { Profile } from "@/types/portfolio";

function splitName(name: string) {
  const words = name.trim().split(/\s+/);
  if (words.length < 3) return [name];
  return [words.slice(0, -2).join(" "), words.slice(-2).join(" ")];
}

export function Hero({ profile }: { profile: Profile }) {
  const nameLines = splitName(profile.name);

  return (
    <section
      id="top"
      className="relative flex flex-col overflow-hidden bg-navy-800 lg:h-[760px] lg:max-h-[calc(100vh-72px)] lg:min-h-[640px]"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-14 lg:px-14 lg:pt-6">
        <Reveal className="flex max-w-160 flex-col gap-4">
          <h1 className="m-0 font-display text-6xl font-black uppercase leading-[0.92] text-white sm:text-[76px]">
            {nameLines.map((line, index) => (
              <span key={line} className="block">
                {line}
                {index < nameLines.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          <p className="m-0 max-w-140 text-lg leading-relaxed text-ice">
            {profile.introduction}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded bg-gold px-5 py-3 text-[15px] font-semibold text-navy-950 transition-colors hover:bg-gold-pale"
            >
              See my work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded border border-[#3a6690] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:border-gold hover:text-gold"
            >
              Email me
            </a>
          </div>
        </Reveal>
      </div>

      <div
        aria-hidden="true"
        className="relative -mt-6 aspect-[1280/560] w-full lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto"
      >
        <Image
          src="/illustrations/dragon-bridge.svg"
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-[70%_100%] lg:object-bottom"
        />
      </div>

      <p className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-6 text-right text-sm text-mist lg:absolute lg:inset-x-0 lg:bottom-0 lg:px-14 lg:pb-8">
        Cầu Rồng phun lửa và phun nước lúc 21h thứ Bảy, Chủ nhật
      </p>
    </section>
  );
}
