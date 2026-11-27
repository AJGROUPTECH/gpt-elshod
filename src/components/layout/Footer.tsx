"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";

import { siteConfig } from "@/config/site";
import { venues } from "@/data/venues";
import { BrandMark } from "@/components/ui/BrandMark";

export function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-ink px-5 pb-7 pt-16 text-cream sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex w-fit items-center gap-3">
            <BrandMark className="h-11 w-11 text-gold" />
            <span className="font-serif text-2xl tracking-[0.08em] text-white">ELSHODBEK</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-cream/65">
            Tantanalar, suhbatlar va faol hordiq uchun ELSHODBEK GROUP maskanlari.
          </p>
          <p className="mt-5 text-xs leading-5 text-cream/45">
            {siteConfig.configurationNotice}
          </p>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">Maskanlar</p>
          <ul className="mt-5 space-y-3">
            {venues.map((venue) => (
              <li key={venue.id}>
                <Link href={venue.href} className="text-sm text-cream/70 transition-colors hover:text-gold">
                  {venue.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">Aloqa</p>
          <div className="mt-5 space-y-4 text-sm text-cream/70">
            <a href={siteConfig.contact.phone.href} className="block transition-colors hover:text-gold">{siteConfig.contact.phone.value}</a>
            <a href={siteConfig.contact.telegram.href} target="_blank" rel="noreferrer" className="block transition-colors hover:text-gold">{siteConfig.contact.telegram.value}</a>
            <p>{siteConfig.contact.address.value}</p>
          </div>
          <Link
            href="/aloqa#booking"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-gold transition-colors hover:text-white"
          >
            So‘rov yuborish <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} ELSHODBEK GROUP.</p>
        <p>Developer 🤍 <span className="font-semibold text-gold">AJGROUP</span></p>
      </div>
    </footer>
  );
}
