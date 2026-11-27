import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-[55vh] place-items-center bg-cream px-5 text-center">
      <div>
        <p className="font-serif text-7xl text-gold">404</p>
        <h1 className="mt-3 font-serif text-4xl text-forest">Sahifa topilmadi.</h1>
        <Link href="/" className="mt-7 inline-flex rounded-sm bg-forest px-5 py-3 text-sm font-bold text-white">Bosh sahifaga qaytish</Link>
      </div>
    </div>
  );
}
