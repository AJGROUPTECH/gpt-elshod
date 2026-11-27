import Link from "next/link";
import { ArrowUpRight, CircleCheck } from "lucide-react";

import { venues } from "@/data/venues";

export default function AdminVenuesPage() {
  return (
    <div className="mx-auto max-w-6xl"><p className="text-xs font-bold tracking-[0.18em] text-forest/55 uppercase">Maskanlar</p><h1 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">Xizmatlar katalogi</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-forest/65">Mijozlarga ko‘rsatiladigan maskanlar va tasdiqlangan asosiy ma’lumotlar. Kontent markaziy konfiguratsiyadan olinadi.</p><div className="mt-8 grid gap-4 md:grid-cols-2">{venues.map((venue) => <article key={venue.id} className="rounded-sm bg-white p-6 shadow-sm"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold tracking-[0.14em] text-forest/50 uppercase">{venue.category}</p><h2 className="mt-3 font-serif text-3xl text-forest">{venue.name}</h2></div><CircleCheck className="shrink-0 text-emerald-600" size={20} aria-label="Faol" /></div><p className="mt-4 text-sm leading-6 text-forest/65">{venue.description}</p><div className="mt-5 flex flex-wrap gap-2">{venue.capacity && <span className="rounded-full bg-cream px-3 py-1.5 text-xs font-bold text-forest">{venue.capacity} kishi</span>}{venue.priceLabel && <span className="rounded-full bg-gold/25 px-3 py-1.5 text-xs font-bold text-forest">{venue.priceLabel}</span>}</div><Link href={venue.href} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-gold">Mijoz sahifasini ochish <ArrowUpRight size={16} /></Link></article>)}</div><p className="mt-6 rounded-sm border border-gold/40 bg-gold/10 p-4 text-sm leading-6 text-forest/75">Maskan matnlari va tasdiqlangan narxlar <code className="font-mono text-xs">src/data/venues.ts</code> da markazlashtirilgan. Hali Supabase&apos;ga venue CMS jadvali qo‘shilmagan — u talab qilinsa shu katalogni alohida admin CRUD&apos;ga ko‘chirish mumkin.</p></div>
  );
}
