import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarCheck,
  HandHeart,
  MapPin,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { VenueCard } from "@/components/venues/VenueCard";
import { siteConfig } from "@/config/site";
import { venues } from "@/data/venues";

export function HomeHero() {
  return (
    <section className="relative isolate min-h-[42rem] overflow-hidden bg-forest px-5 py-14 text-white sm:px-8 lg:min-h-[46rem] lg:px-12 lg:py-20">
      <Image
        src="/images/venues/elshodbek-restaurant.jpg"
        alt="ELSHODBEK RESTORANI tantanalar zalining interyeri"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,24,20,0.94)_0%,rgba(23,37,31,0.76)_45%,rgba(23,37,31,0.15)_100%)]" />
      <div className="mx-auto flex min-h-[34rem] max-w-7xl flex-col justify-between gap-14">
        <div className="max-w-3xl pt-8 sm:pt-14">
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-gold uppercase">
            <Sparkles size={15} aria-hidden="true" /> ELSHODBEK GROUP
          </p>
          <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[0.88] sm:text-6xl lg:text-8xl">
            Uchrashuvlar uchun yaratilgan muhit.
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-cream/85 sm:text-lg">
            Tantanalar, choyxona, sport va hordiqni yagona premium tajribada birlashtiruvchi maskanlar.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/#maskanlar" className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3.5 text-sm font-bold text-forest transition-colors hover:bg-white">
              Maskanlarni ko‘rish <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/aloqa#booking" className="inline-flex items-center gap-2 rounded-sm border border-cream/45 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:border-gold hover:text-gold">
              So‘rov yuborish <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="flex items-end justify-between border-t border-cream/25 pt-5">
          <p className="max-w-xs text-xs leading-5 text-cream/60">ELSHODBEK RESTORANI — tantanali lahzalar uchun keng makon.</p>
          <span className="hidden font-serif text-2xl tracking-[0.12em] text-gold sm:block">EG</span>
        </div>
      </div>
    </section>
  );
}

export function AboutIntro() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <p className="font-serif text-5xl leading-none text-gold sm:text-7xl">EG</p>
        <div>
          <SectionHeading
            eyebrow="Biz haqimizda"
            title="Bir brend. Turli lahzalar."
            description="ELSHODBEK GROUP tarkibida marosimlar uchun restoran, choyxonalar va faol hordiq uchun maskanlar jamlangan. Har bir xizmatda e’tiborli muhit va qulay aloqa markazda turadi."
          />
          <Link href="/biz-haqimizda" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-forest transition-colors hover:text-gold">
            Guruh haqida <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function VenuesSection() {
  return (
    <section id="maskanlar" className="scroll-mt-24 bg-cream px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Maskanlar"
          title="Sizning rejangizga mos xizmat."
          description="Katta tantanadan sokin suhbat va faol hordiqgacha — kerakli maskanni tanlang va so‘rov qoldiring."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {venues.map((venue) => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </div>
      </div>
    </section>
  );
}

const galleryItems = [
  {
    src: "/images/venues/elshodbek-restaurant.jpg",
    alt: "ELSHODBEK RESTORANI tantanalar zalining interyeri",
    label: "Tantanalar muhiti",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/venues/elshodbek-choyxona.jpg",
    alt: "ELSHODBEK CHOYXONASI interyeri",
    label: "Choyxona kayfiyati",
    className: "",
  },
  {
    src: "/images/venues/billiard-room.jpg",
    alt: "BILLIARD xonasi interyeri",
    label: "Billiard",
    className: "",
  },
  {
    src: "/images/venues/conceptual-teahouse.png",
    alt: "SHAMSHODBEK choyxonasi uchun konseptual interyer tasviri",
    label: "SHAMSHODBEK",
    className: "md:col-span-2",
    isConceptual: true,
  },
];

export function GalleryPreview() {
  return (
    <section className="bg-forest px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Galereya" title="Har bir makonning kayfiyati." description="Maskanlar muhiti va ELSHODBEK GROUP estetikasi aks etgan tanlangan suratlar." inverse />
          <Link href="/galereya" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-gold transition-colors hover:text-white">
            Galereyani ochish <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid auto-rows-[13rem] gap-4 md:grid-cols-4">
          {galleryItems.map((item) => (
            <figure key={item.label} className={`group relative overflow-hidden rounded-sm ${item.className}`}>
              <Image src={item.src} alt={item.alt} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 768px) 50vw, 100vw" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-5 pb-4 pt-10">
                <p className="font-serif text-2xl">{item.label}</p>
                {item.isConceptual && (
                  <p className="mt-1 text-[10px] font-bold tracking-[0.16em] text-cream/70 uppercase">Konseptual tasvir</p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const advantages = [
  { icon: CalendarCheck, title: "Aniq so‘rov jarayoni", text: "Forma so‘rovni qabul qiladi; mavjudlik administrator tomonidan tasdiqlanadi." },
  { icon: UsersRound, title: "Turli formatlar", text: "Tantanalar, choyxona, futbol va billiard bir guruh ostida." },
  { icon: HandHeart, title: "E’tiborli yondashuv", text: "Har bir so‘rovga tadbir yoki hordiq rejangiz nuqtayi nazaridan yondashiladi." },
  { icon: ShieldCheck, title: "Qulay aloqa", text: "Murojaatlaringizni boshqarish uchun markazlashgan tizim tayyorlangan." },
];

export function AdvantagesSection() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Nega ELSHODBEK GROUP" title="Tajribani mayda detallargacha o‘ylash." />
        <div className="mt-10 grid gap-px overflow-hidden rounded-sm bg-forest/10 md:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="bg-white p-6">
                <span className="inline-flex rounded-full bg-gold/25 p-3 text-forest"><Icon size={20} aria-hidden="true" /></span>
                <h3 className="mt-6 font-serif text-2xl text-forest">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-forest/65">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactAndLocationSection() {
  return (
    <section className="bg-cream px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-sm bg-forest p-8 text-white sm:p-12">
          <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">So‘rov va aloqa</p>
          <h2 className="mt-5 max-w-lg font-serif text-5xl leading-[0.9]">Rejangizni biz bilan boshlang.</h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-cream/75">Sana, vaqt va kerakli xizmatni ko‘rsating. Jamoa mavjudlik hamda keyingi qadamlar bo‘yicha siz bilan bog‘lanadi.</p>
          <Link href="/aloqa#booking" className="mt-8 inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3.5 text-sm font-bold text-forest transition-colors hover:bg-white">
            So‘rov qoldirish <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="rounded-sm border border-forest/10 bg-white p-8 sm:p-12">
          <span className="inline-flex rounded-full bg-cream p-3 text-forest"><MapPin size={23} aria-hidden="true" /></span>
          <h2 className="mt-6 font-serif text-4xl leading-none text-forest">Manzillar va ish vaqti</h2>
          <div className="mt-7 space-y-5 text-sm leading-6 text-forest/70">
            <p><strong className="block text-forest">{siteConfig.contact.address.label}</strong>{siteConfig.contact.address.value}</p>
            <p><strong className="block text-forest">{siteConfig.contact.hours.label}</strong>{siteConfig.contact.hours.value}</p>
          </div>
          <p className="mt-7 border-t border-forest/10 pt-5 text-xs leading-5 text-forest/50">Murojaatlar ish vaqtida qabul qilinadi.</p>
        </div>
      </div>
    </section>
  );
}
