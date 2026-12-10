import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { DisplayHeading } from "@/components/ui/landmark";
import type { Skill } from "@/types/portfolio";

// Cable car cabins at Bà Nà come in many colours.
const cabins = [
  { body: "bg-gold text-navy-800", chip: "border-navy-800" },
  { body: "bg-[#e8472b] text-white", chip: "border-[#ffd0c4]" },
  { body: "bg-[#1f6fb8] text-white", chip: "border-[#bfe3f2]" },
  { body: "bg-white text-navy-800", chip: "border-navy-800" },
];

function splitDetail(detail: string) {
  return detail
    .split(/,\s*|\s+and\s+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function Skills({ skills }: { skills: Skill[] }) {
  const sorted = [...skills].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-hidden bg-bana-sky"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-18 lg:px-14">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <DisplayHeading id="skills-title" className="text-7xl text-navy-800 sm:text-[110px]">
            Skills
          </DisplayHeading>
          <p className="m-0 max-w-95 text-base leading-relaxed text-[#33475e] md:text-right">
            Readable code, predictable data flow, practical delivery. Four
            cabins up the same mountain.
          </p>
        </Reveal>

        <div className="relative mt-14">
          {/* the cable */}
          <div aria-hidden="true" className="absolute -left-[50vw] -right-[50vw] top-0 hidden h-[3px] bg-[#243a4a] lg:block" />
          <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {sorted.map((skill, index) => {
              const cabin = cabins[index % cabins.length];
              return (
                <li key={skill.id} className="flex flex-col items-center">
                  <span aria-hidden="true" className="hidden h-3 w-13 rounded-md bg-[#243a4a] lg:block lg:-mt-1.5" />
                  <span aria-hidden="true" className="hidden h-10 w-1.5 bg-[#243a4a] lg:block" />
                  <Reveal delay={index * 0.06} className="w-full">
                    <div
                      className={`overflow-hidden rounded-[22px_22px_16px_16px] shadow-[0_16px_30px_rgba(7,29,51,0.28)] ${cabin.body}`}
                    >
                      <div aria-hidden="true" className="flex gap-2 border-b-[3px] border-navy-900/20 px-4.5 pb-2.5 pt-3.5">
                        {[0, 1, 2].map((pane) => (
                          <span key={pane} className="h-7.5 flex-1 rounded-md bg-[#bfe3f2]/85" />
                        ))}
                      </div>
                      <div className="flex flex-col gap-2.5 px-4.5 pb-4.5 pt-3">
                        <h3 className="m-0 font-display text-2xl font-black uppercase leading-none">
                          {skill.title}
                        </h3>
                        <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                          {splitDetail(skill.detail).map((item) => (
                            <li
                              key={item}
                              className={`rounded-md border-[1.5px] px-2.5 py-1 text-sm font-medium ${cabin.chip}`}
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div aria-hidden="true" className="relative -mt-6 aspect-[1280/600] w-full sm:-mt-24 lg:-mt-40">
        <Image
          src="/illustrations/ba-na-golden-bridge.svg"
          alt=""
          fill
          unoptimized
          className="object-cover object-top"
        />
      </div>
    </section>
  );
}
