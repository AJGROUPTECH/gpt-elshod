import type { Metadata } from "next";

import { VenuePage } from "@/components/venues/VenuePage";
import { getVenue } from "@/data/venues";

const venue = getVenue("toy-hona");

export const metadata: Metadata = {
  title: venue.name,
  description: venue.description,
};

export default function ToyHonaPage() {
  return <VenuePage venue={venue} />;
}
