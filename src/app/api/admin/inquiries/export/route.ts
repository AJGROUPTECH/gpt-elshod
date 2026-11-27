import { NextResponse } from "next/server";

import { getVenue } from "@/data/venues";
import { getCurrentAdmin } from "@/lib/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatDateTime } from "@/lib/utils";
import type { Inquiry } from "@/types";

function escapeCsv(value: string | number | null) {
  const stringValue = String(value ?? "");
  return `"${stringValue.replaceAll('"', '""')}"`;
}

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ message: "Ruxsat berilmagan." }, { status: 401 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase sozlanmagan." }, { status: 503 });
  }

  const { data, error } = await supabase
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ message: "Eksport tayyorlanmadi." }, { status: 500 });
  }

  const rows = (data as Inquiry[]).map((inquiry) => [
    inquiry.id,
    inquiry.customer_name,
    inquiry.phone,
    getVenue(inquiry.service_type).name,
    formatDateTime(inquiry.requested_at),
    inquiry.guest_count,
    inquiry.note,
    inquiry.status,
    formatDateTime(inquiry.created_at),
  ]);
  const csv = [
    ["ID", "Mijoz", "Telefon", "Xizmat", "So‘ralgan vaqt", "Mehmonlar", "Izoh", "Status", "Yaratilgan vaqt"],
    ...rows,
  ]
    .map((row) => row.map(escapeCsv).join(","))
    .join("\n");

  return new NextResponse(`\uFEFF${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="elshodbek-group-inquiries.csv"',
    },
  });
}
