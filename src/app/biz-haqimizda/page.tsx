import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { venues } from "@/data/venues";

export const metadata: Metadata = {
  title: "Biz haqimizda",
  description: "ELSHODBEK GROUP maskanlari va xizmat yo‘nalishlari haqida.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-forest px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <p className="font-serif text-7xl leading-none text-gold sm:text-9xl">EG</p>
          <SectionHeading eyebrow="ELSHODBEK GROUP" title="Mehmondo‘stlikning turli lahzalarini birlashtiramiz." description="Tantanalar saroyi, choyxonalar, futbol va billiard — bularning barchasi ELSHODBEK GROUP tarkibida." inverse />
        </div>
      </section>
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Yondashuv" title="Rejadan yorqin xotiragacha." description="Bizning maqsadimiz — mehmonlarni qabul qilish va hordiq uchun turli formatdagi joylarni yagona, tushunarli raqamli tajribada birlashtirish." />
          </div>
          <ul className="space-y-4">
            {["Tantanalar uchun 450 kishilik ELSHODBEK RESTORANI", "Saroy binosining yerto‘lasidagi ELSHODBEK CHOYXONASI", "Alohida joylashgan SHAMSHODBEK choyxonasi", "Sun’iy qoplamali futbol maydoni va billiard xonasi"].map((item) => (
              <li key={item} className="flex gap-4 rounded-sm bg-cream p-5 text-sm leading-6 text-forest">
                <Check className="mt-0.5 shrink-0 text-gold" size={19} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-cream px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Yo‘nalishlar" title="ELSHODBEK GROUP tarkibi." />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {venues.map((venue) => (
              <Link key={venue.id} href={venue.href} className="group rounded-sm border border-forest/10 bg-white p-6 transition hover:border-gold">
                <p className="text-xs font-bold tracking-[0.16em] text-forest/55 uppercase">{venue.category}</p>
                <h2 className="mt-4 font-serif text-3xl leading-none text-forest">{venue.name}</h2>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-forest group-hover:text-gold">Batafsil <ArrowUpRight size={16} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
