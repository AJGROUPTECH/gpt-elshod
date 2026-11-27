import type { Metadata } from "next";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { VenueCard } from "@/components/venues/VenueCard";
import { getVenue } from "@/data/venues";

export const metadata: Metadata = {
  title: "ELSHODBEK maskanlari",
  description: "ELSHODBEK RESTORANI va ELSHODBEK CHOYXONASI haqida ma’lumot.",
};

export default function ElshodbekPage() {
  const elshodbekVenues = [getVenue("toy-hona"), getVenue("choyxona")];

  return (
    <>
      <section className="bg-forest px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="ELSHODBEK GROUP"
            title="Tantana va suhbat uchun bir manzil."
            description="ELSHODBEK RESTORANI va uning yerto‘lasidagi ELSHODBEK CHOYXONASI sizning rejangizga mos ikki xil muhitni taklif etadi."
            inverse
          />
        </div>
      </section>
      <section className="bg-cream px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          {elshodbekVenues.map((venue) => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </div>
      </section>
    </>
  );
}
