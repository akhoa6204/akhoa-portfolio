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
        <div
          className={`grid gap-6 ${
            remainingImages.length > 0 ? "lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]" : ""
          }`}
        >
          <figure className="m-0 bg-wood p-5.5">
            <StallWindow
              src={mainImage.url}
              alt={mainImage.alt}
              featured
              sizes="(max-width: 1024px) 100vw, 700px"
              className="aspect-video"
            />
            <figcaption className="mt-3.5 text-sm text-[#e9dcc4]">{mainImage.alt}</figcaption>
          </figure>
          {remainingImages.length > 0 ? (
            <div className="flex flex-col gap-6">
              {remainingImages.map((image) => (
                <figure key={image.url} className="m-0 bg-wood p-4.5">
                  <StallWindow
                    src={image.url}
                    alt={image.alt}
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="aspect-16/9"
                  />
                  <figcaption className="mt-3 text-sm text-[#e9dcc4]">{image.alt}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
