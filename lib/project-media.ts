import type { Project } from "@/types/portfolio";

/**
 * Project media comes only from Firebase (/portfolio/projects). The files live
 * in /public, so Firebase stores site-relative paths; anything else is dropped
 * so next/image never receives an unknown remote host.
 */
export function withLocalMedia(project: Project): Project {
  const gallery = Object.values(project.gallery ?? {}).filter((image) => isLocalImage(image?.url));

  return {
    ...project,
    imageUrl: isLocalImage(project.imageUrl) ? project.imageUrl : undefined,
    logoUrl: isLocalImage(project.logoUrl) ? project.logoUrl : undefined,
    gallery,
  };
}

function isLocalImage(url?: string) {
  return Boolean(url?.startsWith("/") && !url.startsWith("//") && !url.includes("\\"));
}
