import { DisplayHeading, StallWindow } from "@/components/ui/landmark";
import type { ProjectImage } from "@/types/portfolio";

type ProjectGalleryProps = {
  title: string;
  imageUrl?: string;
  gallery?: ProjectImage[];
};

export function ProjectGallery({ title, imageUrl, gallery }: ProjectGalleryProps) {
  const images =
    gallery && gallery.length > 0
      ? gallery
      : imageUrl
        ? [{ url: imageUrl, alt: `${title} application interface` }]
        : [];

  if (images.length === 0) {
    return null;
  }

  const [mainImage, ...remainingImages] = images;

  return (
    <section aria-labelledby="project-gallery-title" className="bg-cream text-navy-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-22 lg:px-14">
        <DisplayHeading id="project-gallery-title" className="text-6xl sm:text-[88px]">
          Gallery
        </DisplayHeading>
        <figure className="m-0 bg-wood p-4 sm:p-5.5">
          <StallWindow
            src={mainImage.url}
            alt={mainImage.alt}
            featured
            sizes="(max-width: 1280px) 100vw, 1170px"
            className="aspect-[16/10]"
          />
          <figcaption className="mt-3.5 text-sm text-[#e9dcc4]">{mainImage.alt}</figcaption>
        </figure>
        {remainingImages.length > 0 ? (
          <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {remainingImages.map((image) => (
              <li key={image.url}>
                <figure className="m-0 h-full bg-wood p-4">
                  <StallWindow
                    src={image.url}
                    alt={image.alt}
                    fit={image.contain ? "contain" : "cover"}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="aspect-[16/10]"
                  />
                  <figcaption className="mt-3 text-sm leading-snug text-[#e9dcc4]">{image.alt}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
