import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, UsersRound } from "lucide-react";

import type { Venue } from "@/types";

export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <article className="group overflow-hidden rounded-sm bg-white shadow-[0_12px_40px_rgba(23,37,31,0.08)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-forest">
        <Image
          src={venue.image}
          alt={venue.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" />
        {venue.isConceptual && (
          <p className="absolute bottom-4 left-4 text-[10px] font-bold tracking-[0.17em] text-white/80 uppercase">
            Konseptual tasvir
          </p>
        )}
      </div>
      <div className="p-6">
        <p className="text-xs font-bold tracking-[0.16em] text-forest/55 uppercase">{venue.category}</p>
        <h3 className="mt-3 font-serif text-3xl leading-none text-forest">{venue.name}</h3>
        <p className="mt-4 text-sm leading-6 text-forest/70">{venue.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {venue.capacity && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-xs font-bold text-forest">
              <UsersRound size={14} aria-hidden="true" /> {venue.capacity} kishi
            </span>
          )}
          {venue.priceLabel && (
            <span className="rounded-full bg-gold/25 px-3 py-1.5 text-xs font-bold text-forest">{venue.priceLabel}</span>
          )}
        </div>
        <Link href={venue.href} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-forest transition-colors hover:text-gold">
          Batafsil ko‘rish <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
