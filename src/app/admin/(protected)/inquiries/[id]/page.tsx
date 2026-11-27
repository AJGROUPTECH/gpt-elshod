import Link from "next/link";
import {
  ArrowLeft,
  CalendarClock,
  MessageSquareText,
  Phone,
  UsersRound,
} from "lucide-react";
import { notFound } from "next/navigation";

import { InquiryStatusControl } from "@/components/admin/InquiryStatusControl";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getVenue } from "@/data/venues";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatDateTime } from "@/lib/utils";
import type { Inquiry } from "@/types";

export const dynamic = "force-dynamic";

export default async function InquiryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const { data, error } = supabase
    ? await supabase.from("inquiries").select("*").eq("id", id).maybeSingle()
    : { data: null, error: new Error("Supabase unavailable") };

  if (error || !data) {
    notFound();
  }

  const inquiry = data as Inquiry;
  const venue = getVenue(inquiry.service_type);
  const details = [
    { icon: Phone, label: "Telefon", value: inquiry.phone },
    {
      icon: CalendarClock,
      label: "So‘ralgan vaqt",
      value: formatDateTime(inquiry.requested_at),
    },
    {
      icon: UsersRound,
      label: "Mehmonlar soni",
      value: inquiry.guest_count?.toString() ?? "Ko‘rsatilmagan",
    },
    {
      icon: MessageSquareText,
      label: "Izoh",
      value: inquiry.note || "Izoh qoldirilmagan",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/admin/inquiries"
        className="inline-flex items-center gap-2 text-sm font-bold text-forest/70 hover:text-gold"
      >
        <ArrowLeft size={17} aria-hidden="true" /> So‘rovlarga qaytish
      </Link>

      <div className="mt-7 rounded-sm bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-forest/55 uppercase">
              Mijoz so‘rovi
            </p>
            <h1 className="mt-3 font-serif text-4xl text-forest">
              {inquiry.customer_name}
            </h1>
            <p className="mt-2 text-sm text-forest/60">
              Yuborilgan: {formatDateTime(inquiry.created_at)}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={inquiry.status} />
            <InquiryStatusControl id={inquiry.id} status={inquiry.status} />
          </div>
        </div>

        <div className="mt-8 rounded-sm bg-cream p-5">
          <p className="text-xs font-bold tracking-[0.16em] text-forest/55 uppercase">
            Xizmat
          </p>
          <Link
            href={venue.href}
            className="mt-2 inline-block font-serif text-3xl text-forest hover:text-gold"
          >
            {venue.name}
          </Link>
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {details.map((detail) => {
            const Icon = detail.icon;

            return (
              <div key={detail.label} className="rounded-sm border border-forest/10 p-5">
                <dt className="flex items-center gap-2 text-xs font-bold tracking-[0.13em] text-forest/50 uppercase">
                  <Icon size={15} aria-hidden="true" /> {detail.label}
                </dt>
                <dd className="mt-3 text-sm leading-6 text-forest">{detail.value}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
