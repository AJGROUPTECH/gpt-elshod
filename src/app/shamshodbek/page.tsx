import type { Metadata } from "next";

import { VenuePage } from "@/components/venues/VenuePage";
import { getVenue } from "@/data/venues";

const venue = getVenue("shamshodbek");

export const metadata: Metadata = {
  title: venue.name,
  description: venue.description,
};

export default function ShamshodbekPage() {
  return <VenuePage venue={venue} />;
}
