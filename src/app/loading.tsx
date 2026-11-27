export default function Loading() {
  return (
    <div className="grid min-h-[55vh] place-items-center bg-cream px-5">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-forest/20 border-t-gold" />
        <p className="mt-4 text-sm text-forest/65">Yuklanmoqda…</p>
      </div>
    </div>
  );
}
