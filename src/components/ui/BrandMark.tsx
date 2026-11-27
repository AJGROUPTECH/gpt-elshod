import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type BrandMarkProps = ComponentPropsWithoutRef<"span">;

export function BrandMark({ className, ...props }: BrandMarkProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border border-current font-serif text-lg font-semibold tracking-[-0.12em]",
        className,
      )}
      aria-hidden="true"
      {...props}
    >
      EG
    </span>
  );
}
