import Link from "next/link";
import { Download, Search } from "lucide-react";

import { InquiryStatusControl } from "@/components/admin/InquiryStatusControl";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getVenue } from "@/data/venues";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatDateTime } from "@/lib/utils";
import type { Inquiry, InquiryStatus } from "@/types";

export const dynamic = "force-dynamic";

const statuses: { value: "" | InquiryStatus; label: string }[] = [
  { value: "", label: "Barcha statuslar" },
  { value: "new", label: "Yangi" },
  { value: "contacted", label: "Bog‘lanildi" },
  { value: "confirmed", label: "Tasdiqlandi" },
  { value: "cancelled", label: "Bekor qilindi" },
];

function isStatus(value: string): value is InquiryStatus {
  return ["new", "contacted", "confirmed", "cancelled"].includes(value);
}

export default async function InquiriesPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const params = await searchParams;
  const search = (params.q ?? "").trim().slice(0, 80);
  const status = isStatus(params.status ?? "") ? params.status : undefined;
  const safeSearch = search.replace(/[,%()]/g, "");
  const supabase = await createSupabaseServerClient();
  let request = supabase?.from("inquiries").select("*").order("created_at", { ascending: false });
  if (request && status) request = request.eq("status", status);
  if (request && safeSearch) request = request.or(`customer_name.ilike.%${safeSearch}%,phone.ilike.%${safeSearch}%`);
  const { data = [] } = request ? await request : { data: [] };
  const inquiries = data as Inquiry[];

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-bold tracking-[0.18em] text-forest/55 uppercase">So‘rovlar</p><h1 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">Mijoz murojaatlari</h1></div><Link href="/api/admin/inquiries/export" download className="inline-flex items-center justify-center gap-2 rounded-sm border border-forest/15 bg-white px-4 py-3 text-sm font-bold text-forest transition hover:border-gold"><Download size={17} aria-hidden="true" /> CSV eksport</Link></div>
      <form className="mt-8 grid gap-3 rounded-sm bg-white p-4 shadow-sm md:grid-cols-[1fr_14rem_auto]" method="get"><label className="relative"><span className="sr-only">Qidirish</span><Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-forest/45" size={17} aria-hidden="true" /><input name="q" defaultValue={search} placeholder="Ism yoki telefon orqali qidirish" className="w-full rounded-sm border border-forest/15 py-3 pl-10 pr-3 text-sm outline-none focus:border-gold" /></label><select name="status" defaultValue={status ?? ""} className="rounded-sm border border-forest/15 bg-white px-3 py-3 text-sm outline-none focus:border-gold">{statuses.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select><button className="rounded-sm bg-forest px-5 py-3 text-sm font-bold text-white">Filtrlash</button></form>
      <section className="mt-6 overflow-hidden rounded-sm bg-white shadow-sm"><div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left"><thead className="border-b border-forest/10 bg-cream/60 text-xs font-bold tracking-[0.12em] text-forest/60 uppercase"><tr><th className="px-5 py-4">Mijoz</th><th className="px-5 py-4">Xizmat</th><th className="px-5 py-4">Vaqt</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Boshqarish</th></tr></thead><tbody className="divide-y divide-forest/10">{inquiries.map((inquiry) => <tr key={inquiry.id}><td className="px-5 py-4"><Link href={`/admin/inquiries/${inquiry.id}`} className="font-semibold text-forest hover:text-gold">{inquiry.customer_name}</Link><p className="mt-1 text-xs text-forest/60">{inquiry.phone}</p></td><td className="px-5 py-4 text-sm text-forest/75">{getVenue(inquiry.service_type).navLabel}</td><td className="px-5 py-4 text-sm text-forest/75">{formatDateTime(inquiry.requested_at)}</td><td className="px-5 py-4"><StatusBadge status={inquiry.status} /></td><td className="px-5 py-4"><InquiryStatusControl id={inquiry.id} status={inquiry.status} /></td></tr>)}</tbody></table></div>{inquiries.length === 0 && <div className="p-10 text-center"><p className="font-serif text-3xl text-forest">So‘rovlar topilmadi.</p><p className="mt-2 text-sm text-forest/60">Qidiruv yoki filtrlarni o‘zgartirib ko‘ring.</p></div>}</section>
    </div>
  );
}
