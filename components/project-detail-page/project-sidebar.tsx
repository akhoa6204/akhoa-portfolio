import { Awning } from "@/components/ui/landmark";
import type { Project } from "@/types/portfolio";

type ProjectSidebarProps = {
  project: Project;
};

const label = "text-xs font-semibold uppercase tracking-[0.06em] text-mist";
const row = "flex flex-col gap-1.5 border-t border-navy-600 py-3.5";

export function ProjectSidebar({ project }: ProjectSidebarProps) {
  const links = [
    project.demoUrl && { label: "Live website", href: project.demoUrl, primary: true },
    project.prototypeUrl && { label: "UI prototype", href: project.prototypeUrl, primary: !project.demoUrl },
    project.figmaUrl && { label: "Figma design", href: project.figmaUrl, primary: !project.demoUrl && !project.prototypeUrl },
    project.videoUrl && { label: "Demo video", href: project.videoUrl, primary: false },
    project.githubUrl && { label: "Source code", href: project.githubUrl, primary: false },
  ].filter(Boolean) as { label: string; href: string; primary: boolean }[];

  return (
    <aside className="h-fit overflow-hidden rounded-md bg-navy-800 text-white shadow-[0_24px_48px_rgba(11,37,64,0.25)] lg:sticky lg:top-24">
      <Awning />
      <div className="flex flex-col px-6 pb-6 pt-4">
        <h2 className="m-0 pb-2.5 font-display text-[26px] font-black uppercase text-gold">
          Project information
        </h2>
        <dl className="m-0">
          {project.role ? (
            <div className={row}>
              <dt className={label}>Role</dt>
              <dd className="m-0 text-base font-semibold">{project.role}</dd>
            </div>
          ) : null}
          {project.duration ? (
            <div className={row}>
              <dt className={label}>Duration</dt>
              <dd className="m-0 text-base font-semibold">{project.duration}</dd>
            </div>
          ) : null}
          {project.status ? (
            <div className={row}>
              <dt className={label}>Status</dt>
              <dd className="m-0">
                <span className="inline-block rounded-full bg-gold px-3 py-1 text-sm font-bold text-navy-800">
                  {project.status}
                </span>
              </dd>
            </div>
          ) : null}
          {project.tags.length > 0 ? (
            <div className={row}>
              <dt className={label}>Technologies</dt>
              <dd className="m-0 mt-1 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border-[1.5px] border-[#3a6690] px-2.5 py-1 text-sm font-medium text-[#dfe7ee]"
                  >
                    {tag}
                  </span>
                ))}
              </dd>
            </div>
          ) : null}
        </dl>
        {links.length > 0 ? (
          <div className="flex flex-col gap-2.5 border-t border-navy-600 pt-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex justify-between rounded px-4 py-3 text-[15px] transition-colors ${
                  link.primary
                    ? "bg-gold font-bold text-navy-950 hover:bg-gold-pale"
                    : "border border-[#3a6690] font-semibold text-white hover:border-gold hover:text-gold"
                }`}
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </aside>
  );
}
