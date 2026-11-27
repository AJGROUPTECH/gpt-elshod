import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type BrandMarkProps = ComponentPropsWithoutRef<"svg">;

export function BrandMark({ className, ...props }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn(
        "shrink-0",
        className,
      )}
      aria-hidden="true"
      {...props}
    >
      <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.85" />
      <path d="M18 18h25M18 18v28h25M18 32h19" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M45 31v15H33c-7 0-12-5-12-14s5-14 13-14c4 0 8 1 11 4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
