"use client";

import Link from "next/link";
import { LoaderCircle, LockKeyhole } from "lucide-react";
import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { BrandMark } from "@/components/ui/BrandMark";
import { hasSupabaseEnv } from "@/lib/supabase/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasSupabaseEnv) {
      setMessage("Supabase sozlanmagan. .env.local ma’lumotlarini kiriting.");
      return;
    }

    setIsLoading(true);
    setMessage("");
    const data = new FormData(event.currentTarget);
    const { error } = await createSupabaseBrowserClient().auth.signInWithPassword({
      email: String(data.get("email") || ""),
      password: String(data.get("password") || ""),
    });

    if (error) {
      setMessage("Kirish amalga oshmadi. Email, parol va administrator ruxsatini tekshiring.");
      setIsLoading(false);
      return;
    }

    const next = searchParams.get("next");
    router.replace(next?.startsWith("/admin") ? next : "/admin");
    router.refresh();
  }

  return (
    <div className="grid min-h-screen place-items-center bg-cream px-5 py-10">
      <div className="w-full max-w-md rounded-sm bg-white p-7 shadow-[0_25px_80px_rgba(23,37,31,0.13)] sm:p-9">
        <Link href="/" className="flex w-fit items-center gap-3 text-forest"><BrandMark className="h-11 w-11 text-gold" /><span className="font-serif text-2xl tracking-[0.08em]">ELSHODBEK</span></Link>
        <div className="mt-10"><span className="inline-flex rounded-full bg-cream p-3 text-forest"><LockKeyhole size={21} aria-hidden="true" /></span><h1 className="mt-5 font-serif text-4xl text-forest">Admin kirishi</h1><p className="mt-3 text-sm leading-6 text-forest/65">Faqat Supabase Auth orqali tasdiqlangan administratorlar uchun.</p></div>
        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <label className="block text-sm font-bold text-forest">Email<input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-sm border border-forest/15 px-3.5 py-3 outline-none focus:border-gold" /></label>
          <label className="block text-sm font-bold text-forest">Parol<input name="password" type="password" required autoComplete="current-password" className="mt-2 w-full rounded-sm border border-forest/15 px-3.5 py-3 outline-none focus:border-gold" /></label>
          {message && <p className="rounded-sm bg-rose-50 px-3 py-2 text-sm leading-5 text-rose-800" role="alert">{message}</p>}
          <button type="submit" disabled={isLoading} className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-5 py-3.5 text-sm font-bold text-white transition hover:bg-ink disabled:opacity-60">{isLoading && <LoaderCircle className="animate-spin" size={17} aria-hidden="true" />}{isLoading ? "Tekshirilmoqda…" : "Kirish"}</button>
        </form>
        <p className="mt-6 text-xs leading-5 text-forest/50">Demo parol yoki production fallback mavjud emas. Administrator ruxsati Supabase&apos;dagi profil orqali beriladi.</p>
      </div>
    </div>
  );
}
