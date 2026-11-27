import type { Metadata } from "next";

import {
  AboutIntro,
  AdvantagesSection,
  ContactAndLocationSection,
  GalleryPreview,
  HomeHero,
  VenuesSection,
} from "@/components/sections/HomeSections";

export const metadata: Metadata = {
  title: "Tantanalar, choyxona va hordiq maskanlari",
};

export default function Home() {
  return (
    <>
      <HomeHero />
      <AboutIntro />
      <VenuesSection />
      <GalleryPreview />
      <AdvantagesSection />
      <ContactAndLocationSection />
    </>
  );
}
