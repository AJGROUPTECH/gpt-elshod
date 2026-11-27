"use client";

import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { InquiryStatus } from "@/types";

const options: { value: InquiryStatus; label: string }[] = [
  { value: "new", label: "Yangi" },
  { value: "contacted", label: "Bog‘lanildi" },
  { value: "confirmed", label: "Tasdiqlandi" },
  { value: "cancelled", label: "Bekor qilindi" },
];

export function InquiryStatusControl({ id, status }: { id: string; status: InquiryStatus }) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  async function updateStatus(nextStatus: InquiryStatus) {
    setIsSaving(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!response.ok) throw new Error("Status yangilanmadi.");
      router.refresh();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Status yangilanmadi.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <div className="relative inline-flex items-center">
        <select aria-label="So‘rov statusi" value={status} disabled={isSaving} onChange={(event) => updateStatus(event.target.value as InquiryStatus)} className="appearance-none rounded-sm border border-forest/15 bg-white px-3 py-2 pr-9 text-xs font-bold text-forest outline-none focus:border-gold disabled:opacity-60">
          {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
        {isSaving && <LoaderCircle className="pointer-events-none absolute right-2 animate-spin text-forest/60" size={14} aria-hidden="true" />}
      </div>
      {error && <p className="mt-1 text-xs text-rose-700" role="status">{error}</p>}
    </div>
  );
}
