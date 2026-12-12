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

/** Wooden shop sign above a stall. */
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
  const logoSizes = {
    md: "size-10 sm:size-11",
    lg: "size-11 sm:size-13",
  };

  return (
    <div
      className={`flex items-center justify-center gap-3 px-4 py-2.5 text-center font-display font-black uppercase leading-none tracking-[0.03em] ${tones[tone]} ${sizes[size]}`}
    >
      {logoUrl ? (
        <span
          className={`relative shrink-0 overflow-hidden rounded-md bg-white shadow-[0_0_0_2px_rgba(11,37,64,0.18)] ${logoSizes[size]}`}
        >
          <Image src={logoUrl} alt="" fill sizes="52px" className="object-contain p-1" />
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
