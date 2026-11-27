export type VenueId =
  | "toy-hona"
  | "choyxona"
  | "shamshodbek"
  | "futbol"
  | "billiard";

export type InquiryStatus = "new" | "contacted" | "confirmed" | "cancelled";

export type Venue = {
  id: VenueId;
  name: string;
  navLabel: string;
  category: string;
  href: string;
  eyebrow: string;
  description: string;
  longDescription: string;
  features: string[];
  image: string;
  imageAlt: string;
  isConceptual?: boolean;
  capacity?: number;
  price?: number;
  priceLabel?: string;
};

export type Inquiry = {
  id: string;
  customer_name: string;
  phone: string;
  service_type: VenueId;
  requested_at: string;
  guest_count: number | null;
  note: string | null;
  status: InquiryStatus;
  created_at: string;
};

export type InquiryPayload = {
  customerName: string;
  phone: string;
  serviceType: VenueId;
  requestedAt: string;
  guestCount?: number;
  note?: string;
  website?: string;
};
