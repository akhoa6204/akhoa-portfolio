import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { DisplayHeading } from "@/components/ui/landmark";
import type { CareerData, CareerItem } from "@/types/portfolio";

type Milestone = CareerItem & { kind: "education" | "experience" | "certificate" };

function visible(items: CareerItem[] | undefined, kind: Milestone["kind"]): Milestone[] {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item) => item.visible !== false)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((item) => ({ ...item, kind }));
}

// Each stone tablet sits a little higher than the one before it,
// like the stairs up Ngũ Hành Sơn.
const climb = ["lg:mt-[300px]", "lg:mt-[170px]", "lg:mt-[40px]", "lg:mt-0"];

function Tablet({ item }: { item: Milestone }) {
  const highlighted = item.kind === "experience";
  const body = (
    <article
      className={`flex h-full flex-col gap-1.5 rounded-[10px_10px_4px_4px] border-t-8 bg-[#f4f1e6] px-5.5 pb-5 pt-4.5 text-navy-800 shadow-[0_18px_36px_rgba(3,15,28,0.45)] ${
        highlighted ? "border-gold" : "border-[#8fa39a]"
      }`}
    >
      <span className="text-[13px] font-bold text-terracotta">{item.period}</span>
      <h3 className="m-0 font-display text-[26px] font-black uppercase leading-[1.05]">
        {item.title}
      </h3>
      <span className="text-[15px] text-[#33475e]">{item.organization}</span>
      {item.details?.length ? (
        <span className="text-[13px] text-[#5d7186]">{item.details.join(" · ")}</span>
      ) : null}
    </article>
  );

  return item.href ? (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.title}, ${item.organization} (opens in a new tab)`}
      className="block h-full transition-transform hover:-translate-y-1"
    >
      {body}
    </a>
  ) : (
    body
  );
}

export function Career({ career }: { career: CareerData }) {
  const milestones = [
    ...visible(career.education, "education"),
    ...visible(career.experience, "experience"),
    ...visible(career.certificates, "certificate"),
  ];

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative overflow-hidden bg-teal-night lg:min-h-[820px]"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/illustrations/ngu-hanh-son.svg"
          alt=""
          fill
          unoptimized
          className="object-cover object-[70%_100%]"
        />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-5 pb-20 pt-21 lg:px-14">
        <Reveal className="flex max-w-130 flex-col gap-3.5">
          <DisplayHeading id="experience-title" className="text-7xl text-white sm:text-[110px]">
            Experience
          </DisplayHeading>
          <p className="m-0 text-[17px] leading-relaxed text-[#cfe0ee]">
            Study, work and credentials, one step at a time, like the stone
            stairs up Ngũ Hành Sơn.
          </p>
        </Reveal>

        <ol className="m-0 grid list-none items-start gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {milestones.map((item, index) => (
            <li key={`${item.kind}-${item.id}`} className={climb[Math.min(index, climb.length - 1)]}>
              <Reveal delay={index * 0.08}>
                <Tablet item={item} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
