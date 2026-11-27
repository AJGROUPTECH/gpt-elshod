"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { primaryNavigation, siteConfig } from "@/config/site";
import { venues } from "@/data/venues";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/ui/BrandMark";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-forest/95 text-white backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-sm focus-visible:outline-gold"
          aria-label={`${siteConfig.name} bosh sahifasi`}
          onClick={closeMenu}
        >
          <BrandMark className="h-10 w-10 text-gold" />
          <span className="font-serif text-xl tracking-[0.08em] sm:text-2xl">
            ELSHODBEK
          </span>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Asosiy navigatsiya">
          {primaryNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm transition-colors hover:text-gold",
                pathname === item.href ? "text-gold" : "text-cream/75",
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#maskanlar"
            className="text-sm text-cream/75 transition-colors hover:text-gold"
          >
            Maskanlar
          </Link>
        </nav>

        <div className="hidden xl:block">
          <Link
            href="/aloqa#booking"
            className="inline-flex rounded-sm border border-gold bg-gold px-4 py-2.5 text-sm font-bold text-forest transition-colors hover:bg-transparent hover:text-gold"
          >
            So‘rov yuborish
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-cream/25 text-cream transition-colors hover:border-gold hover:text-gold xl:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Menyuni yopish" : "Menyuni ochish"}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          {isMenuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-cream/15 bg-forest px-5 py-5 xl:hidden"
          aria-label="Mobil navigatsiya"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {primaryNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-sm px-3 py-3 text-sm text-cream/85 transition-colors hover:bg-white/5 hover:text-gold"
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <p className="mt-4 px-3 text-xs font-bold tracking-[0.18em] text-gold uppercase">
              Maskanlar
            </p>
            {venues.map((venue) => (
              <Link
                key={venue.id}
                href={venue.href}
                className="rounded-sm px-3 py-2.5 text-sm text-cream/75 transition-colors hover:bg-white/5 hover:text-gold"
                onClick={closeMenu}
              >
                {venue.navLabel}
              </Link>
            ))}
            <Link
              href="/aloqa#booking"
              className="mt-4 rounded-sm bg-gold px-4 py-3 text-center text-sm font-bold text-forest"
              onClick={closeMenu}
            >
              So‘rov yuborish
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
