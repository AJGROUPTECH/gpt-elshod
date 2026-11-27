"use client";

import Link from "next/link";
import { BarChart3, ClipboardList, LayoutGrid, LogOut } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import { BrandMark } from "@/components/ui/BrandMark";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/inquiries", label: "So‘rovlar", icon: ClipboardList },
  { href: "/admin/venues", label: "Maskanlar", icon: LayoutGrid },
];

export function AdminNav({ email }: { email: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function signOut() {
    setIsSigningOut(true);
    await createSupabaseBrowserClient().auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex min-h-full flex-col bg-forest p-5 text-white lg:sticky lg:top-0 lg:h-screen lg:w-64">
      <Link href="/admin" className="flex items-center gap-3 rounded-sm">
        <BrandMark className="h-10 w-10 text-gold" />
        <span className="font-serif text-xl tracking-[0.08em]">ELSHODBEK</span>
      </Link>
      <p className="mt-8 text-[10px] font-bold tracking-[0.18em] text-gold uppercase">Boshqaruv paneli</p>
      <nav className="mt-3 flex gap-1 overflow-x-auto lg:flex-col" aria-label="Admin navigatsiyasi">
        {links.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(`${item.href}/`));
          return (
            <Link key={item.href} href={item.href} className={cn("inline-flex shrink-0 items-center gap-3 rounded-sm px-3 py-3 text-sm transition", isActive ? "bg-white/12 text-gold" : "text-cream/70 hover:bg-white/5 hover:text-white")}>
              <Icon size={18} aria-hidden="true" /> {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto border-t border-white/10 pt-5">
        <p className="truncate text-xs text-cream/60">{email}</p>
        <button type="button" onClick={signOut} disabled={isSigningOut} className="mt-4 inline-flex items-center gap-2 text-sm text-cream/80 transition hover:text-gold disabled:opacity-60">
          <LogOut size={16} aria-hidden="true" /> {isSigningOut ? "Chiqilmoqda…" : "Chiqish"}
        </button>
      </div>
    </aside>
  );
}
