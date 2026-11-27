import type { Metadata } from "next";

import { VenuePage } from "@/components/venues/VenuePage";
import { getVenue } from "@/data/venues";

const venue = getVenue("billiard");

export const metadata: Metadata = {
  title: venue.name,
  description: venue.description,
};

export default function BilliardPage() {
  return <VenuePage venue={venue} />;
}
