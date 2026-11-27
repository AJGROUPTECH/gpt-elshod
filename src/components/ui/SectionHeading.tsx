import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  inverse?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  inverse = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-4 text-xs font-bold tracking-[0.22em] uppercase",
            inverse ? "text-gold" : "text-forest/65",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-serif text-4xl leading-[0.95] sm:text-5xl",
          inverse ? "text-white" : "text-forest",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-sm leading-7 sm:text-base",
            inverse ? "text-cream/75" : "text-forest/70",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
