"use client";

import { LoaderCircle, Send, ShieldCheck } from "lucide-react";
import { FormEvent, useState } from "react";

import { venues } from "@/data/venues";
import type { InquiryPayload, VenueId } from "@/types";
import { cn } from "@/lib/utils";

type BookingFormProps = {
  defaultVenue?: VenueId;
  compact?: boolean;
};

const inputClassName =
  "mt-2 w-full rounded-sm border border-forest/15 bg-white px-3.5 py-3 text-sm text-forest outline-none transition placeholder:text-forest/35 focus:border-gold focus:ring-2 focus:ring-gold/20";

export function BookingForm({ defaultVenue, compact = false }: BookingFormProps) {
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const requestedAt = String(formData.get("requestedAt"));
    const guestCount = String(formData.get("guestCount") || "");
    const payload: InquiryPayload = {
      customerName: String(formData.get("customerName") || ""),
      phone: String(formData.get("phone") || ""),
      serviceType: String(formData.get("serviceType") || "") as VenueId,
      requestedAt: new Date(requestedAt).toISOString(),
      guestCount: guestCount ? Number(guestCount) : undefined,
      note: String(formData.get("note") || ""),
      website: String(formData.get("website") || ""),
    };

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "So‘rov yuborilmadi.");
      }

      event.currentTarget.reset();
      setState("success");
      setMessage("So‘rovingiz qabul qilindi. Administrator siz bilan bog‘lanadi.");
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "So‘rov yuborishda xatolik yuz berdi.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("rounded-sm bg-cream p-5 text-forest shadow-[0_24px_80px_rgba(15,24,20,0.15)] sm:p-7", compact && "p-5")}
      noValidate
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 rounded-full bg-forest p-2 text-gold">
          <ShieldCheck size={17} aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-serif text-3xl leading-none">So‘rov qoldiring</h2>
          <p className="mt-2 text-xs leading-5 text-forest/65">
            Bu forma mavjudlikni avtomatik tasdiqlamaydi. Administrator siz bilan aloqaga chiqadi.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Ismingiz
          <input className={inputClassName} name="customerName" required minLength={2} autoComplete="name" placeholder="Ism familiya" />
        </label>
        <label className="text-sm font-semibold">
          Telefon raqamingiz
          <input className={inputClassName} name="phone" required inputMode="tel" autoComplete="tel" placeholder="+998 ..." />
        </label>
        <label className="text-sm font-semibold">
          Xizmat turi
          <select className={inputClassName} name="serviceType" defaultValue={defaultVenue} required>
            {!defaultVenue && <option value="">Maskanni tanlang</option>}
            {venues.map((venue) => (
              <option key={venue.id} value={venue.id}>
                {venue.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Sana va vaqt
          <input className={inputClassName} name="requestedAt" type="datetime-local" required />
        </label>
        <label className="text-sm font-semibold">
          Mehmonlar soni
          <input className={inputClassName} name="guestCount" type="number" min="1" max="10000" placeholder="Ixtiyoriy" />
        </label>
        <label className="text-sm font-semibold sm:col-span-2">
          Qo‘shimcha izoh
          <textarea className={inputClassName} name="note" rows={3} maxLength={1000} placeholder="Tadbir yoki so‘rovingiz haqida qisqacha yozing" />
        </label>
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      </div>

      {message && (
        <p
          className={cn(
            "mt-4 rounded-sm px-3 py-2 text-sm",
            state === "success" ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-900",
          )}
          role="status"
        >
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-70"
      >
        {state === "submitting" ? <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}
        {state === "submitting" ? "Yuborilmoqda…" : "So‘rov yuborish"}
      </button>
    </form>
  );
}
