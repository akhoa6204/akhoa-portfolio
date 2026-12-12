import type { Project, ProjectImage } from "@/types/portfolio";

/**
 * Screenshots kept in /public for projects whose record has no local
 * cover or gallery yet.
 * HireFlow images come from the docs/assets/screenshots folder of
 * github.com/akhoa6204/hireflow-frontend (fictional records).
 */
const localMedia: Record<string, { imageUrl: string; gallery: ProjectImage[] }> = {
  hireflow: {
    imageUrl: "/images/projects/hireflow/lead-dashboard.jpg",
    gallery: [
      { url: "/images/projects/hireflow/landing.jpg", alt: "HireFlow landing page" },
      { url: "/images/projects/hireflow/lead-dashboard.jpg", alt: "HR lead dashboard with candidate progress by stage" },
      { url: "/images/projects/hireflow/jobs.jpg", alt: "Open positions with status and deadlines" },
      { url: "/images/projects/hireflow/candidates.jpg", alt: "Candidate list filtered by recruitment stage" },
      { url: "/images/projects/hireflow/candidate-detail.jpg", alt: "Candidate profile with CV and stage history" },
      { url: "/images/projects/hireflow/interviews.jpg", alt: "Interview calendar synced with Google Calendar" },
      { url: "/images/projects/hireflow/interview-feedback.jpg", alt: "Interviewer feedback collected through single-use links" },
      { url: "/images/projects/hireflow/decision-review.jpg", alt: "Hiring decision approval for the recruitment lead" },
      { url: "/images/projects/hireflow/talent.jpg", alt: "Talent pool for future openings" },
      { url: "/images/projects/hireflow/reports.jpg", alt: "Hiring reports against team quotas" },
    ],
  },
};

export function withLocalMedia(project: Project): Project {
  const media = localMedia[project.id];
  const gallery = Object.values(project.gallery ?? {}).filter((image) => isLocalImage(image?.url));

  return {
    ...project,
    imageUrl: isLocalImage(project.imageUrl) ? project.imageUrl : media?.imageUrl,
    gallery: gallery?.length ? gallery : media?.gallery,
  };
}

function isLocalImage(url?: string) {
  return url?.startsWith("/") && !url.startsWith("//") && !url.includes("\\");
}
