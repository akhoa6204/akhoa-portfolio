import type { Project } from "@/types/portfolio";

export function withLocalMedia(project: Project): Project {
  const gallery = Object.values(project.gallery ?? {}).filter((image) => isLocalImage(image?.url));

  return {
    ...project,
    imageUrl: isLocalImage(project.imageUrl) ? project.imageUrl : undefined,
    gallery,
  };
}

function isLocalImage(url?: string) {
  return url?.startsWith("/") && !url.startsWith("//") && !url.includes("\\");
}
