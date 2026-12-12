import Image from "next/image";
import type { ReactNode } from "react";

/** Green and white striped awning, as on the stalls of Chợ Hàn. */
export function Awning({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`bg-awning w-full ${className}`} />;
}

/** Lamp-lit reflections on the Hàn river at night. */
export function RiverReflection({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative h-20 w-full sm:h-25 ${className}`}>
      <Image
        src="/illustrations/river-reflection.svg"
        alt=""
        fill
        unoptimized
        className="object-cover object-top"
      />
    </div>
  );
}

/**
 * Wooden shop sign above a stall. A brand logo, when given, hangs on the left
 * as a round enamel emblem that overlaps the board, like the medallions on the
 * shop fronts of Chợ Hàn; the name stays centred on the board.
 */
export function StallSign({
  children,
  logoUrl,
  tone = "gold",
  size = "md",
}: {
  children: ReactNode;
  logoUrl?: string;
  tone?: "gold" | "red" | "blue";
  size?: "md" | "lg";
}) {
  const tones = {
    gold: "bg-gold text-navy-800",
    red: "bg-lantern text-white",
    blue: "bg-river text-white",
  };
  const sizes = {
    md: "text-xl sm:text-[22px]",
    lg: "text-2xl sm:text-[26px]",
  };
  const emblem = {
    md: { box: "size-15", pad: "px-19", sizes: "60px" },
    lg: { box: "size-16 sm:size-18", pad: "px-21 sm:px-23", sizes: "72px" },
  }[size];

  return (
    <div
      className={`relative flex min-h-12 items-center justify-center py-2.5 text-center font-display font-black uppercase leading-none tracking-[0.03em] ${tones[tone]} ${sizes[size]} ${logoUrl ? emblem.pad : "px-4"}`}
    >
      {logoUrl ? (
        <span
          aria-hidden="true"
          className={`absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-wood p-[3px] shadow-[0_6px_14px_rgba(20,10,2,0.45)] ${emblem.box}`}
        >
          <span className="relative block size-full overflow-hidden rounded-full bg-cream ring-2 ring-inset ring-gold/70">
            <Image src={logoUrl} alt="" fill sizes={emblem.sizes} className="object-contain p-[15%]" />
          </span>
        </span>
      ) : null}
      <span className="min-w-0">{children}</span>
    </div>
  );
}

/** A stall window: tube light on top, then the screenshot. */
export function StallWindow({
  src,
  alt,
  featured = false,
  priority = false,
  fit = "cover",
  sizes,
  className = "aspect-16/10",
}: {
  src?: string;
  alt: string;
  featured?: boolean;
  priority?: boolean;
  fit?: "cover" | "contain";
  sizes: string;
  className?: string;
}) {
  return (
    <div className="flex flex-col">
      <div aria-hidden="true" className="tube-light mx-8 mb-4" />
      <div
        className={`relative overflow-hidden rounded bg-navy-800 ${
          featured ? "stall-glow" : "shadow-[0_0_0_3px_#1f4a72]"
        } ${className}`}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={fit === "contain" ? "object-contain" : "object-cover object-top"}
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center font-display text-2xl font-black uppercase text-navy-600">
            {alt}
          </div>
        )}
      </div>
    </div>
  );
}

/** Section title in the bold display face. */
export function DisplayHeading({
  as: Tag = "h2",
  id,
  children,
  className = "",
}: {
  as?: "h1" | "h2";
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Tag
      id={id}
      className={`m-0 font-display font-black uppercase leading-[0.84] ${className}`}
    >
      {children}
    </Tag>
  );
}
