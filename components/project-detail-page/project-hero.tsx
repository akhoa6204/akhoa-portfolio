import { Awning, RiverReflection, StallSign, StallWindow } from "@/components/ui/landmark";
import type { Project } from "@/types/portfolio";
import { ProjectBreadcrumb } from "./project-breadcrumb";

type ProjectHeroProps = {
  project: Project;
  stallNumber: number;
};

const lineButton =
  "rounded border border-[#3a6690] px-5.5 py-3 text-[15px] font-semibold text-white transition-colors hover:border-gold hover:text-gold";

export function ProjectHero({ project, stallNumber }: ProjectHeroProps) {
  const shortTitle = project.title.split(" — ")[0];

  return (
    <header className="bg-navy-800">
      <div className="mx-auto max-w-7xl px-5 pt-10 lg:px-14">
        <ProjectBreadcrumb title={shortTitle} />

        <div className="mt-7 grid items-start gap-14 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)]">
          <div className="flex flex-col gap-4.5">
            {project.subtitle ? (
              <p className="m-0 text-[15px] font-semibold text-gold">{project.subtitle}</p>
            ) : null}
            <h1 className="m-0 font-display text-6xl font-black uppercase leading-[0.84] text-white sm:text-[104px]">
              {shortTitle}
            </h1>
            <p className="m-0 text-lg leading-relaxed text-ice">{project.description}</p>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border-[1.5px] border-[#3a6690] px-3 py-1.5 text-sm font-medium text-[#dfe7ee]"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-wrap gap-3">
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded bg-gold px-5.5 py-3 text-[15px] font-bold text-navy-950 transition-colors hover:bg-gold-pale"
                >
                  Live demo →
                </a>
              ) : null}
              {project.videoUrl ? (
                <a href={project.videoUrl} target="_blank" rel="noopener noreferrer" className={lineButton}>
                  Watch demo
                </a>
              ) : null}
              {project.figmaUrl ? (
                <a href={project.figmaUrl} target="_blank" rel="noopener noreferrer" className={lineButton}>
                  Figma design
                </a>
              ) : null}
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={lineButton}>
                  View source
                </a>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col bg-wood pb-5.5">
            <Awning />
            <div className="mx-4.5 mt-2.5">
              <StallSign size="lg" logoUrl={project.logoUrl}>
                {shortTitle} · Gian số {String(stallNumber).padStart(2, "0")}
              </StallSign>
            </div>
            <div className="px-5.5 pt-4.5">
              <StallWindow
                src={project.imageUrl}
                alt={`${project.title} application interface`}
                featured
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="h-14" />
      <RiverReflection />
    </header>
  );
}
