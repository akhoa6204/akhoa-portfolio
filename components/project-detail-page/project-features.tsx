import { DisplayHeading } from "@/components/ui/landmark";
import type { ProjectFeature } from "@/types/portfolio";

type ProjectFeaturesProps = {
  features?: ProjectFeature[];
};

export function ProjectFeatures({ features }: ProjectFeaturesProps) {
  if (!features || features.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="features-title" className="bg-concrete">
      <div aria-hidden="true" className="bg-hoa-gio h-19.5 border-b-4 border-[#9d968a]" />
      <div className="mx-auto flex max-w-7xl flex-col gap-9 px-5 pb-22 pt-16 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <DisplayHeading id="features-title" className="text-6xl text-navy-800 sm:text-[88px]">
            Key features
          </DisplayHeading>
          <p className="m-0 max-w-90 text-base leading-relaxed text-[#33475e] md:text-right">
            What a person can do in the product, one stall shelf at a time.
          </p>
        </div>
        <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <li
              key={feature.title}
              className={`flex flex-col gap-2.5 rounded bg-cream px-6 pb-6.5 pt-6 ${
                index % 3 === 0 ? "border-t-6 border-gold" : "border-t-6 border-awning"
              }`}
            >
              <span aria-hidden="true" className="outline-numeral font-display text-[40px] font-black leading-[0.9] text-terracotta">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="m-0 font-display text-[23px] font-extrabold uppercase leading-[1.05] text-navy-800">
                {feature.title}
              </h3>
              <p className="m-0 text-[15px] leading-relaxed text-[#33475e]">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
