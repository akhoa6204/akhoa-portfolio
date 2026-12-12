import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import {
  Awning,
  DisplayHeading,
  RiverReflection,
  StallSign,
  StallWindow,
} from "@/components/ui/landmark";
import { withLocalMedia } from "@/lib/project-media";
import type { Project } from "@/types/portfolio";

const sideTones = ["red", "blue"] as const;

function sortProjects(projects: Project[]) {
  return projects
    .filter((project) => project.visible !== false)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map(withLocalMedia);
}

/** The front of Chợ Hàn: long concrete roof, hoa gió screens and the sign. */
function MarketFacade() {
  return (
    <div className="@container relative w-full">
      <div className="relative aspect-[1280/330] w-full">
        <Image
          src="/illustrations/cho-han-market.svg"
          alt="Illustration of the front of Chợ Hàn market in Đà Nẵng"
          fill
          unoptimized
          className="object-cover"
        />
      </div>
      <span
        aria-hidden="true"
        className="absolute left-[35.6%] top-[50.9%] flex h-[23%] w-[28.75%] items-center justify-center font-display text-[4.7cqw] font-black leading-none tracking-[0.16em] text-[#fff4d6]"
      >
        CHỢ HÀN
      </span>
    </div>
  );
}

function StallButton({
  href,
  children,
  variant,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant: "gold" | "navy" | "line";
  external?: boolean;
}) {
  const styles = {
    gold: "bg-gold text-navy-950 hover:bg-gold-pale",
    navy: "bg-navy-800 text-white hover:bg-navy-700",
    line: "border-2 border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white",
  };
  const className = `rounded px-4.5 py-2.5 text-[15px] font-bold transition-colors ${styles[variant]}`;

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function Stall({
  project,
  featured,
  tone,
  className,
}: {
  project: Project;
  featured: boolean;
  tone: "gold" | "red" | "blue";
  className: string;
}) {
  const detailHref = `/projects/${project.id}`;

  return (
    <article className={`flex flex-col bg-wood ${className}`}>
      <Awning />
      <Link href={detailHref} className="mx-3.5 mt-2.5 block transition-opacity hover:opacity-90">
        <StallSign logoUrl={project.logoUrl} tone={tone} size={featured ? "lg" : "md"}>
          <h3 className="m-0 font-[inherit] text-[length:inherit]">{project.title.split(" — ")[0]}</h3>
        </StallSign>
      </Link>
      <div className="px-4.5 pt-4.5">
        <StallWindow
          src={project.imageUrl}
          alt={`${project.title} preview`}
          featured={featured}
          sizes={featured ? "(max-width: 1024px) 100vw, 500px" : "(max-width: 1024px) 100vw, 340px"}
          className={featured ? "aspect-[2/1]" : "aspect-[4/3]"}
        />
      </div>
      <div className="mt-4.5 flex flex-1 flex-col gap-2.5 bg-cream px-5 pb-5.5 pt-4.5">
        {project.subtitle ? (
          <span className="text-[13px] font-bold text-terracotta">{project.subtitle}</span>
        ) : null}
        <p className={`m-0 leading-relaxed text-ink ${featured ? "text-base" : "text-sm"}`}>
          {project.description}
        </p>
        <span className="text-[12.5px] font-semibold leading-normal text-[#6b5a45]">
          {project.tags.join(" · ")}
        </span>
        <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
          {featured && project.demoUrl ? (
            <StallButton href={project.demoUrl} variant="gold" external>
              Live demo →
            </StallButton>
          ) : null}
          <StallButton href={detailHref} variant={featured ? "line" : "navy"}>
            {featured ? "Case study" : "Details →"}
          </StallButton>
          {!featured && project.githubUrl ? (
            <StallButton href={project.githubUrl} variant="line" external>
              GitHub
            </StallButton>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const [featured, ...others] = sortProjects(projects);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-navy-800">
      <Reveal className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 pb-10 pt-22 md:flex-row md:items-end lg:px-14">
        <DisplayHeading id="projects-title" className="text-7xl text-white sm:text-[110px]">
          Projects
        </DisplayHeading>
        <p className="m-0 max-w-95 text-base leading-relaxed text-ice md:text-right">
          Three stalls under one roof, like Chợ Hàn. Each built end to end:
          data model, API, and the interface people use.
        </p>
      </Reveal>

      <MarketFacade />

      <div className="bg-concrete px-4 pb-6 sm:px-6">
        <div className="mx-auto grid max-w-[1232px] gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.48fr)_minmax(0,1fr)]">
          {featured ? (
            <Stall project={featured} featured tone="gold" className="lg:order-2" />
          ) : null}
          {others.map((project, index) => (
            <Stall
              key={project.id}
              project={project}
              featured={false}
              tone={sideTones[index % sideTones.length]}
              className={index === 0 ? "lg:order-1" : "lg:order-3"}
            />
          ))}
        </div>
      </div>

      <RiverReflection />
    </section>
  );
}
