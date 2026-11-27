import { NextResponse } from "next/server";

import { getCurrentAdmin } from "@/lib/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { InquiryStatus } from "@/types";

const allowedStatuses = new Set<InquiryStatus>([
  "new",
  "contacted",
  "confirmed",
  "cancelled",
]);

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ message: "Ruxsat berilmagan." }, { status: 401 });
  }

  const { id } = await params;
  let body: { status?: InquiryStatus };

  try {
    body = (await request.json()) as { status?: InquiryStatus };
  } catch {
    return NextResponse.json({ message: "Noto‘g‘ri so‘rov formati." }, { status: 400 });
  }

  if (!body.status || !allowedStatuses.has(body.status)) {
    return NextResponse.json({ message: "Noto‘g‘ri status." }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase sozlanmagan." }, { status: 503 });
  }

  const { error } = await supabase
    .from("inquiries")
    .update({ status: body.status })
    .eq("id", id);

  if (error) {
    console.error("Inquiry status update failed", error);
    return NextResponse.json({ message: "Status yangilanmadi." }, { status: 500 });
  }

  return NextResponse.json({ message: "Status yangilandi." });
}
