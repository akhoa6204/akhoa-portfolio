import { DisplayHeading } from "@/components/ui/landmark";
import type { ProjectChallenge } from "@/types/portfolio";

type ProjectChallengesProps = {
  challenges?: ProjectChallenge[];
};

/** A short lamp-lit bridge deck that carries each problem to its solution. */
function BridgeConnector() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 150 24"
      className="mx-auto h-6 w-24 rotate-90 md:w-full md:rotate-0"
    >
      <rect x="0" y="12" width="140" height="3" fill="#ffc23a" />
      {[14, 40, 66, 92, 118].map((x) => (
        <circle key={x} cx={x} cy="9" r="2.6" fill="#fff0b0" />
      ))}
      <polygon points="138,6 150,13.5 138,21" fill="#ffc23a" />
    </svg>
  );
}

export function ProjectChallenges({ challenges }: ProjectChallengesProps) {
  if (!challenges || challenges.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="challenges-title" className="bg-navy-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-24 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <DisplayHeading id="challenges-title" className="text-6xl text-white sm:text-[88px]">
            Challenges
            <br />
            &amp; solutions
          </DisplayHeading>
          <p className="m-0 max-w-90 text-base leading-relaxed text-mist md:text-right">
            Each problem crosses to its solution the way traffic crosses the
            river: on a bridge.
          </p>
        </div>
        <ol className="m-0 flex list-none flex-col p-0">
          {challenges.map((challenge, index) => (
            <li key={challenge.title} className="flex flex-col gap-3.5 border-t border-navy-600 py-7.5">
              <h3 className="m-0 flex items-baseline gap-4.5 font-display text-[28px] font-black uppercase leading-none text-white sm:text-[32px]">
                <span className="text-[22px] text-gold">{String(index + 1).padStart(2, "0")}</span>
                {challenge.title}
              </h3>
              <div className="grid items-center gap-4.5 md:grid-cols-[minmax(0,1fr)_150px_minmax(0,1fr)]">
                <div className="flex flex-col gap-1.5 rounded-md bg-navy-700 px-5 py-4.5">
                  <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#e8472b]">Problem</span>
                  <p className="m-0 text-[15.5px] leading-relaxed text-ice">{challenge.problem}</p>
                </div>
                <BridgeConnector />
                <div className="flex flex-col gap-1.5 rounded-md bg-gold px-5 py-4.5">
                  <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#8c3b22]">Solution</span>
                  <p className="m-0 text-[15.5px] font-medium leading-relaxed text-navy-800">{challenge.solution}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
