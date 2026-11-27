import type { Metadata } from "next";
import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";

import { BookingForm } from "@/components/venues/BookingForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Aloqa va so‘rov",
  description: "ELSHODBEK GROUP xizmatlari bo‘yicha so‘rov yuboring.",
};

const contactItems = [
  { icon: Phone, label: siteConfig.contact.phone.label, value: siteConfig.contact.phone.value, href: siteConfig.contact.phone.href },
  { icon: MessageCircle, label: siteConfig.contact.telegram.label, value: siteConfig.contact.telegram.value, href: siteConfig.contact.telegram.href, external: true },
  { icon: MapPin, label: siteConfig.contact.address.label, value: siteConfig.contact.address.value },
  { icon: Clock3, label: siteConfig.contact.hours.label, value: siteConfig.contact.hours.value },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-forest px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Aloqa" title="Rejangiz haqida gaplashamiz." description="Kerakli xizmat, sana va vaqtni yuboring. Bu mavjudlikni avtomatik tasdiqlamaydi — administrator siz bilan aloqaga chiqadi." inverse />
        </div>
      </section>
      <section id="booking" className="scroll-mt-24 bg-cream px-5 py-14 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Ma’lumot" title="Aloqa kanallari" description={siteConfig.configurationNotice} />
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex gap-4 rounded-sm bg-white p-4">
                    <span className="rounded-full bg-cream p-2.5 text-forest"><Icon size={18} aria-hidden="true" /></span>
                    <div>
                      <p className="text-xs font-bold tracking-[0.14em] text-forest/50 uppercase">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noreferrer" : undefined}
                          className="mt-1 block text-sm leading-5 text-forest/80 transition-colors hover:text-gold"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm leading-5 text-forest/80">{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
