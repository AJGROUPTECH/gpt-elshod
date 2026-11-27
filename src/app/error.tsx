"use client";

import { useEffect } from "react";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Error is intentionally kept out of the UI to avoid exposing application details.
  }, []);

  return (
    <div className="grid min-h-[55vh] place-items-center bg-cream px-5 text-center">
      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-forest/60 uppercase">Xatolik</p>
        <h1 className="mt-4 font-serif text-5xl text-forest">Sahifani yuklab bo‘lmadi.</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-forest/70">Iltimos, qayta urinib ko‘ring.</p>
        <button type="button" onClick={reset} className="mt-7 rounded-sm bg-forest px-5 py-3 text-sm font-bold text-white">Qayta urinish</button>
      </div>
    </div>
  );
}
