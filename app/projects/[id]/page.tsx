import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getBranchData, getBranchItem } from "@/lib/portfolio-data";
import { withLocalMedia } from "@/lib/project-media";
import type { Project } from "@/types/portfolio";

import { ProjectChallenges } from "../../../components/project-detail-page/project-challenges";
import { ProjectFeatures } from "../../../components/project-detail-page/project-features";
import { ProjectGallery } from "../../../components/project-detail-page/project-gallery";
import { ProjectHero } from "../../../components/project-detail-page/project-hero";
import { ProjectJsonLd } from "../../../components/project-detail-page/project-json-ld";
import { ProjectNext } from "../../../components/project-detail-page/project-next";
import { ProjectOverview } from "../../../components/project-detail-page/project-overview";
import { ProjectSidebar } from "../../../components/project-detail-page/project-sidebar";

type ProjectDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

async function getProject(id: string): Promise<Project | null> {
  const project = await getBranchItem("projects", "id", id);

  return project ? withLocalMedia(project as Project) : null;
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return {
      title: "Project not found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const projectUrl = `${siteUrl}/projects/${project.id}`;

  const keywords = [
    project.title,
    project.subtitle,
    ...project.tags,
    "Full-stack Developer",
    "Web Development Project",
    "Phan Nguyễn Anh Khoa",
  ].filter((keyword): keyword is string => Boolean(keyword));

  return {
    title: project.title,
    description: project.description,
    keywords,

    alternates: {
      canonical: projectUrl,
    },

    openGraph: {
      type: "article",
      title: project.title,
      description: project.description,
      url: projectUrl,
      siteName: "AKhoaIsMe",
      images: project.imageUrl
        ? [
            {
              url: project.imageUrl,
              width: 1200,
              height: 630,
              alt: `${project.title} project preview`,
            },
          ]
        : [],
    },

    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: project.imageUrl ? [project.imageUrl] : [],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project || project.visible === false) {
    notFound();
  }

  const allProjects = (await getBranchData<Project[]>("projects"))
    .filter((item) => item && item.visible !== false)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const position = allProjects.findIndex((item) => item.id === project.id);
  const nextProject =
    allProjects.length > 1
      ? allProjects[(position + 1) % allProjects.length]
      : undefined;

  return (
    <main className="min-h-screen bg-navy-800 text-white">
      <ProjectJsonLd project={project} siteUrl={siteUrl} />

      <article>
        <ProjectHero project={project} stallNumber={position + 1} />

        <div className="bg-cream text-navy-800">
          <div className="mx-auto grid max-w-7xl items-start gap-18 px-5 py-22 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-14">
            <ProjectOverview
              description={project.description}
              overview={project.overview}
            />
            <ProjectSidebar project={project} />
          </div>
        </div>

        <ProjectFeatures features={project.features} />

        <ProjectChallenges challenges={project.challenges} />

        <ProjectGallery
          title={project.title}
          imageUrl={project.imageUrl}
          gallery={project.gallery}
        />

        <ProjectNext next={nextProject} />
      </article>
    </main>
  );
}
