import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Galereya",
  description: "ELSHODBEK GROUP estetikasi uchun yaratilgan konseptual galereya.",
};

const items = [
  { src: "/images/venues/conceptual-celebration-hall.png", alt: "Tantanalar muhiti uchun konseptual tasvir", title: "Tantanalar muhiti", className: "md:col-span-2 md:row-span-2" },
  { src: "/images/venues/conceptual-teahouse.png", alt: "Choyxona muhiti uchun konseptual tasvir", title: "Choyxona kayfiyati", className: "" },
  { src: "/images/venues/conceptual-football-field.png", alt: "Sport muhiti uchun konseptual tasvir", title: "Faol hordiq", className: "" },
  { src: "/images/venues/conceptual-teahouse.png", alt: "Mehmondo‘stlik detali uchun konseptual tasvir", title: "Suhbat tafsilotlari", className: "md:col-span-2" },
];

export default function GalleryPage() {
  return (
    <>
      <section className="bg-forest px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="ELSHODBEK GROUP" title="Galereya" description="Maskanlar kayfiyati va xizmat yo‘nalishlarini ifodalovchi konseptual vizuallar." inverse />
        </div>
      </section>
      <section className="bg-cream px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 rounded-sm border border-gold/40 bg-gold/10 px-4 py-3 text-sm leading-6 text-forest/75">Shaffoflik uchun eslatma: quyidagi rasmlar haqiqiy ELSHODBEK GROUP maskanlarining fotosi emas. Ular sayt uchun yaratilgan konseptual tasvirlardir.</p>
          <div className="grid auto-rows-[15rem] gap-4 md:grid-cols-4">
            {items.map((item) => (
              <figure key={item.title} className={`group relative overflow-hidden rounded-sm bg-forest ${item.className}`}>
                <Image src={item.src} alt={item.alt} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 768px) 50vw, 100vw" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-5 pb-4 pt-10 text-white">
                  <p className="font-serif text-2xl">{item.title}</p>
                  <p className="mt-1 text-[10px] font-bold tracking-[0.16em] text-cream/70 uppercase">Konseptual tasvir</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/aloqa#booking" className="inline-flex items-center gap-2 rounded-sm bg-forest px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-ink">
              So‘rov yuborish <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
