import Link from "next/link";
import { ArrowUpRight, CalendarDays, CheckCircle2, ClipboardList, MessageSquareMore } from "lucide-react";

import { StatusBadge } from "@/components/ui/StatusBadge";
import { getVenue } from "@/data/venues";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatDateTime } from "@/lib/utils";
import type { Inquiry } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const supabase = await createSupabaseServerClient();
  const { data = [] } = supabase ? await supabase.from("inquiries").select("*").order("created_at", { ascending: false }) : { data: [] };
  const inquiries = data as Inquiry[];
  const stats = [
    { label: "Jami so‘rov", value: inquiries.length, icon: ClipboardList },
    { label: "Yangi", value: inquiries.filter((item) => item.status === "new").length, icon: MessageSquareMore },
    { label: "Tasdiqlangan", value: inquiries.filter((item) => item.status === "confirmed").length, icon: CheckCircle2 },
    { label: "Bugungi so‘rov", value: inquiries.filter((item) => new Date(item.created_at).toDateString() === new Date().toDateString()).length, icon: CalendarDays },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-bold tracking-[0.18em] text-forest/55 uppercase">Dashboard</p><h1 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">Xush kelibsiz</h1><p className="mt-3 text-sm text-forest/65">So‘rovlar holati va tezkor ko‘rsatkichlar.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map((stat) => { const Icon = stat.icon; return <div key={stat.label} className="rounded-sm bg-white p-5 shadow-sm"><Icon size={20} className="text-gold" aria-hidden="true" /><p className="mt-5 text-3xl font-semibold text-forest">{stat.value}</p><p className="mt-1 text-sm text-forest/60">{stat.label}</p></div>; })}</div>
      <section className="mt-10 rounded-sm bg-white p-5 shadow-sm sm:p-7"><div className="flex items-center justify-between gap-4"><div><h2 className="font-serif text-3xl text-forest">So‘nggi so‘rovlar</h2><p className="mt-1 text-sm text-forest/60">Eng yangi 5 ta murojaat.</p></div><Link href="/admin/inquiries" className="inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-gold">Barchasi <ArrowUpRight size={16} /></Link></div>{inquiries.length === 0 ? <p className="mt-8 rounded-sm bg-cream p-5 text-sm text-forest/65">Hali so‘rovlar yo‘q.</p> : <div className="mt-6 divide-y divide-forest/10">{inquiries.slice(0, 5).map((inquiry) => <Link href={`/admin/inquiries/${inquiry.id}`} key={inquiry.id} className="flex flex-wrap items-center justify-between gap-3 py-4 transition hover:bg-cream/50"><div><p className="font-semibold text-forest">{inquiry.customer_name}</p><p className="mt-1 text-xs text-forest/60">{getVenue(inquiry.service_type).navLabel} · {formatDateTime(inquiry.created_at)}</p></div><StatusBadge status={inquiry.status} /></Link>)}</div>}</section>
    </div>
  );
}
