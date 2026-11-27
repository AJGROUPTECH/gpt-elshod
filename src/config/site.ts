export const siteConfig = {
  name: "ELSHODBEK GROUP",
  shortName: "ELSHODBEK",
  description:
    "Tantanalar, choyxona va faol hordiq uchun ELSHODBEK GROUP maskanlari.",
  locale: "uz_UZ",
  configurationNotice:
    "Murojaatlaringiz ish vaqtida ko‘rib chiqiladi.",
  contact: {
    phone: {
      label: "Telefon",
      value: "+998 95 149 44 66",
      href: "tel:+998951494466",
    },
    telegram: {
      label: "Telegram",
      value: "@ajdeveloper",
      href: "https://t.me/ajdeveloper",
    },
    address: {
      label: "Manzil",
      value: "Jizzax viloyati, Zarbdor tumani markazi",
    },
    hours: {
      label: "Ish vaqti",
      value: "Har kuni, 09:00 — 19:00",
    },
  },
} as const;

export const primaryNavigation = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/biz-haqimizda", label: "Biz haqimizda" },
  { href: "/galereya", label: "Galereya" },
  { href: "/aloqa", label: "Aloqa" },
] as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
