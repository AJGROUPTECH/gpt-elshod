export const siteConfig = {
  name: "ELSHODBEK GROUP",
  shortName: "ELSHODBEK",
  description:
    "Tantanalar, choyxona va faol hordiq uchun ELSHODBEK GROUP maskanlari.",
  locale: "uz_UZ",
  configurationNotice:
    "Aloqa ma’lumotlari tasdiqlangach shu sahifada yangilanadi.",
  contact: {
    phone: {
      label: "Telefon",
      value: "Telefon raqami sozlanmoqda",
      href: null,
    },
    telegram: {
      label: "Telegram",
      value: "Telegram manzili sozlanmoqda",
      href: null,
    },
    address: {
      label: "Manzil",
      value: "Aniq manzil sozlanmoqda",
    },
    hours: {
      label: "Ish vaqti",
      value: "Ish vaqti tasdiqlanishi kutilmoqda",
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
