import { NextResponse } from "next/server";

import { venues } from "@/data/venues";
import { createSupabaseServiceClient } from "@/lib/supabase/service";
import { notifyTelegram } from "@/lib/telegram";
import type { Inquiry, InquiryPayload, VenueId } from "@/types";

export const runtime = "nodejs";

const venueIds = new Set(venues.map((venue) => venue.id));

function validatePayload(payload: Partial<InquiryPayload>) {
  const customerName = payload.customerName?.trim() ?? "";
  const phone = payload.phone?.trim() ?? "";
  const note = payload.note?.trim() ?? "";
  const guestCount = payload.guestCount;
  const requestedAt = payload.requestedAt ? new Date(payload.requestedAt) : null;

  if (payload.website) return "So‘rov qabul qilinmadi.";
  if (customerName.length < 2 || customerName.length > 100) return "Ismni to‘g‘ri kiriting.";
  if (!/^[+\d()\s-]{7,30}$/.test(phone)) return "Telefon raqamini to‘g‘ri kiriting.";
  if (!payload.serviceType || !venueIds.has(payload.serviceType)) return "Xizmat turini tanlang.";
  if (!requestedAt || Number.isNaN(requestedAt.getTime())) return "Sana va vaqtni tanlang.";
  if (guestCount !== undefined && (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 10000)) return "Mehmonlar sonini to‘g‘ri kiriting.";
  if (note.length > 1000) return "Izoh 1000 belgidan oshmasligi kerak.";

  return null;
}

export async function POST(request: Request) {
  let payload: InquiryPayload;

  try {
    payload = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json({ message: "Noto‘g‘ri so‘rov formati." }, { status: 400 });
  }

  const validationMessage = validatePayload(payload);
  if (validationMessage) {
    return NextResponse.json({ message: validationMessage }, { status: 400 });
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      { message: "So‘rov tizimi hali sozlanmagan. Iltimos, keyinroq urinib ko‘ring." },
      { status: 503 },
    );
  }

  const { data, error } = await supabase
    .from("inquiries")
    .insert({
      customer_name: payload.customerName.trim(),
      phone: payload.phone.trim(),
      service_type: payload.serviceType as VenueId,
      requested_at: new Date(payload.requestedAt).toISOString(),
      guest_count: payload.guestCount || null,
      note: payload.note?.trim() || null,
      status: "new",
    })
    .select()
    .single();

  if (error || !data) {
    console.error("Inquiry insert failed", error);
    return NextResponse.json(
      { message: "So‘rovni saqlab bo‘lmadi. Iltimos, qayta urinib ko‘ring." },
      { status: 500 },
    );
  }

  await notifyTelegram(data as Inquiry);

  return NextResponse.json({ message: "So‘rov qabul qilindi." }, { status: 201 });
}
