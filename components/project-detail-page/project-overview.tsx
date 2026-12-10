import { DisplayHeading } from "@/components/ui/landmark";

type ProjectOverviewProps = {
  description: string;
  overview?: string[];
};

export function ProjectOverview({ description, overview }: ProjectOverviewProps) {
  const paragraphs = overview && overview.length > 0 ? overview : [description];

  return (
    <section aria-labelledby="overview-title" className="flex flex-col gap-5.5">
      <DisplayHeading id="overview-title" className="text-5xl sm:text-7xl">
        About the project
      </DisplayHeading>
      <div aria-hidden="true" className="h-1.5 w-30 bg-gold" />
      {paragraphs.map((paragraph, index) => (
        <p
          key={`${index}-${paragraph.slice(0, 30)}`}
          className={`m-0 max-w-160 leading-[1.7] ${
            index === 0 ? "text-xl font-medium text-navy-800" : "text-[17px] text-[#33475e]"
          }`}
        >
          {paragraph}
        </p>
      ))}
    </section>
  );
}
