import type { Venue, VenueId } from "@/types";

export const venues: Venue[] = [
  {
    id: "toy-hona",
    name: "ELSHODBEK RESTORANI",
    navLabel: "To‘y xona",
    category: "Tantanalar saroyi",
    href: "/elshodbek/toy-hona",
    eyebrow: "ELSHODBEK GROUP MASKANI",
    description: "Katta marosimlar va yodda qolarli uchrashuvlar uchun keng tantanalar saroyi.",
    longDescription:
      "ELSHODBEK RESTORANI tantanali kunlarni bir makonda jamlash uchun mo‘ljallangan. Tadbir rejangiz bo‘yicha so‘rov yuboring — jamoa siz bilan tafsilotlarni aniqlashtiradi.",
    features: ["450 kishigacha sig‘im", "Tantanaviy tadbirlar uchun makon", "So‘rov asosida individual kelishuv"],
    capacity: 450,
    image: "/images/venues/conceptual-celebration-hall.png",
    imageAlt: "Tantanalar saroyi uchun konseptual interyer tasviri",
  },
  {
    id: "choyxona",
    name: "ELSHODBEK CHOYXONASI",
    navLabel: "Choyxona",
    category: "Yerto‘la choyxonasi",
    href: "/elshodbek/choyxona",
    eyebrow: "ELSHODBEK GROUP MASKANI",
    description: "Tantanalar saroyi binosining yerto‘lasida joylashgan shinam choyxona.",
    longDescription:
      "ELSHODBEK CHOYXONASI sokin suhbatlar va birga hordiq chiqarish uchun mo‘ljallangan. Stol yoki tadbir bo‘yicha so‘rov qoldiring.",
    features: ["Yerto‘la qavatida joylashgan", "Shinam choyxona muhiti", "Stol bo‘yicha so‘rov qabul qilinadi"],
    image: "/images/venues/conceptual-teahouse.png",
    imageAlt: "Choyxona uchun konseptual interyer tasviri",
  },
  {
    id: "shamshodbek",
    name: "SHAMSHODBEK",
    navLabel: "Shamshodbek",
    category: "Alohida choyxona",
    href: "/shamshodbek",
    eyebrow: "ELSHODBEK GROUP MASKANI",
    description: "Alohida joylashgan choyxona — suhbat va taom atrofida uchrashuvlar uchun.",
    longDescription:
      "SHAMSHODBEK alohida joylashgan choyxona sifatida ELSHODBEK GROUP tarkibiga kiradi. Taomlar va stol bo‘yicha ma’lumot uchun so‘rov yuborishingiz mumkin.",
    features: ["Alohida joylashgan choyxona", "Taomlar bo‘yicha ma’lumot", "Stol uchun so‘rov qabul qilinadi"],
    image: "/images/venues/conceptual-teahouse.png",
    imageAlt: "Choyxona uchun konseptual interyer tasviri",
  },
  {
    id: "futbol",
    name: "FUTBOL MAYDONI",
    navLabel: "Futbol",
    category: "Sun’iy qoplamali maydon",
    href: "/futbol",
    eyebrow: "ELSHODBEK GROUP HORDIQ MASKANI",
    description: "Sun’iy qoplamali futbol maydoni — jamoaviy o‘yin va faol hordiq uchun.",
    longDescription:
      "FUTBOL MAYDONI sun’iy qoplamali maydonda o‘yin tashkil etish uchun mo‘ljallangan. Kerakli vaqtni ko‘rsating, administrator so‘rovingizni tasdiqlash uchun aloqaga chiqadi.",
    features: ["Sun’iy qoplamali maydon", "Jamoaviy o‘yinlar uchun", "Soatbay bron so‘rovi"],
    price: 70000,
    priceLabel: "70 000 so‘m / soat",
    image: "/images/venues/conceptual-football-field.png",
    imageAlt: "Sun’iy qoplamali futbol maydoni uchun konseptual tasvir",
  },
  {
    id: "billiard",
    name: "BILLIARD",
    navLabel: "Billiard",
    category: "Billiard xonasi",
    href: "/billiard",
    eyebrow: "ELSHODBEK GROUP HORDIQ MASKANI",
    description: "Billiard o‘yini uchun ajratilgan xona va soatbay booking so‘rovi.",
    longDescription:
      "BILLIARD xonasi faol dam olish uchun ELSHODBEK GROUP xizmatlaridan biri. Vaqtni tanlang — mavjudlik administrator tomonidan alohida tasdiqlanadi.",
    features: ["Billiard xonasi", "Soatbay bron so‘rovi", "Administrator tasdig‘i bilan"],
    price: 60000,
    priceLabel: "60 000 so‘m / soat",
    image: "/images/venues/conceptual-teahouse.png",
    imageAlt: "Billiard xonasi uchun konseptual atmosfera tasviri",
  },
];

export const venueById = Object.fromEntries(
  venues.map((venue) => [venue.id, venue]),
) as Record<VenueId, Venue>;

export function getVenue(id: VenueId) {
  return venueById[id];
}
