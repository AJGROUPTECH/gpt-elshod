import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, UsersRound } from "lucide-react";

import { BookingForm } from "@/components/venues/BookingForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Venue } from "@/types";

export function VenuePage({ venue }: { venue: Venue }) {
  return (
    <>
      <section className="relative isolate min-h-[36rem] overflow-hidden bg-forest px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-24">
        <Image src={venue.image} alt="" fill priority className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,24,20,0.93)_0%,rgba(23,37,31,0.78)_45%,rgba(23,37,31,0.25)_100%)]" />
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-14">
          <Link href="/#maskanlar" className="inline-flex w-fit items-center gap-2 text-sm text-cream/75 transition-colors hover:text-gold">
            <ArrowLeft size={17} aria-hidden="true" /> Barcha maskanlar
          </Link>
          <div className="max-w-3xl py-8">
            <p className="text-xs font-bold tracking-[0.22em] text-gold uppercase">{venue.eyebrow}</p>
            <h1 className="mt-5 font-serif text-5xl leading-[0.9] sm:text-6xl lg:text-8xl">{venue.name}</h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-cream/85">{venue.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {venue.capacity && (
                <span className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 text-sm font-bold text-white">
                  <UsersRound size={17} aria-hidden="true" /> {venue.capacity} kishigacha
                </span>
              )}
              {venue.priceLabel && <span className="rounded-full bg-gold px-4 py-2 text-sm font-bold text-forest">{venue.priceLabel}</span>}
            </div>
          </div>
          {venue.isConceptual && (
            <p className="text-xs font-bold tracking-[0.16em] text-cream/60 uppercase">Konseptual tasvir</p>
          )}
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Maskan haqida" title="Har bir lahza uchun o‘ylangan makon." description={venue.longDescription} />
            <ul className="mt-9 grid gap-4 sm:grid-cols-2">
              {venue.features.map((feature) => (
                <li key={feature} className="flex gap-3 rounded-sm bg-cream p-4 text-sm font-semibold text-forest">
                  <Check className="mt-0.5 shrink-0 text-gold" size={18} aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            {venue.priceLabel && (
              <div className="mt-7 rounded-sm border border-gold/50 bg-gold/10 p-5">
                <p className="text-xs font-bold tracking-[0.16em] text-forest/60 uppercase">Tasdiqlangan narx</p>
                <p className="mt-2 font-serif text-3xl text-forest">{venue.priceLabel}</p>
              </div>
            )}
          </div>
          <BookingForm defaultVenue={venue.id} />
        </div>
      </section>

      <section className="bg-cream px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Galereya"
            title="Muhitdan lavhalar."
            description={
              venue.isConceptual
                ? "Ko‘rsatilgan vizual brend kayfiyatini ifodalovchi konseptual tasvirdir."
                : "Maskanning tanlangan interyer lavhasi."
            }
          />
          <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-sm bg-forest">
            <Image src={venue.image} alt={venue.imageAlt} fill className="object-cover" sizes="100vw" />
            <div className="absolute inset-0 bg-forest/15" />
            {venue.isConceptual && (
              <span className="absolute bottom-4 left-4 rounded-full bg-forest/75 px-3 py-1.5 text-xs font-bold text-cream">
                Konseptual tasvir
              </span>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
