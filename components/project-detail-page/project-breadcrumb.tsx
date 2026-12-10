import Link from "next/link";

type ProjectBreadcrumbProps = {
  title: string;
};

export function ProjectBreadcrumb({ title }: ProjectBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-mist">
      <ol className="m-0 flex list-none flex-wrap items-center gap-2.5 p-0">
        <li>
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href="/#projects" className="transition-colors hover:text-white">
            Projects
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="max-w-60 truncate font-semibold text-gold">
          {title}
        </li>
      </ol>
    </nav>
  );
}
