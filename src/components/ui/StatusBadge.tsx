import type { InquiryStatus } from "@/types";

import { cn } from "@/lib/utils";

const labels: Record<InquiryStatus, string> = {
  new: "Yangi",
  contacted: "Bog‘lanildi",
  confirmed: "Tasdiqlandi",
  cancelled: "Bekor qilindi",
};

const colors: Record<InquiryStatus, string> = {
  new: "bg-gold/25 text-forest",
  contacted: "bg-sky-100 text-sky-900",
  confirmed: "bg-emerald-100 text-emerald-900",
  cancelled: "bg-rose-100 text-rose-900",
};

export function StatusBadge({ status }: { status: InquiryStatus }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-bold",
        colors[status],
      )}
    >
      {labels[status]}
    </span>
  );
}
