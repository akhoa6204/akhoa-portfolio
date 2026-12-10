import Link from "next/link";
import { Awning } from "@/components/ui/landmark";
import type { Project } from "@/types/portfolio";

export function ProjectNext({ next }: { next?: Project }) {
  return (
    <nav aria-label="More projects" className="bg-concrete">
      <Awning />
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 pb-13 pt-9 sm:flex-row sm:items-center lg:px-14">
        <Link href="/#projects" className="group flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-[#6b5a45]">← All projects</span>
          <strong className="font-display text-3xl font-black uppercase text-navy-800 group-hover:text-terracotta">
            Back to Chợ Hàn
          </strong>
        </Link>
        {next ? (
          <Link href={`/projects/${next.id}`} className="group flex flex-col gap-1.5 sm:items-end">
            <span className="text-sm font-semibold text-[#6b5a45]">Next stall →</span>
            <strong className="font-display text-4xl font-black uppercase leading-[0.9] text-terracotta group-hover:text-navy-800 sm:text-[44px]">
              {next.title.split(" — ")[0]}
            </strong>
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
