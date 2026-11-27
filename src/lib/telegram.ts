import { getVenue } from "@/data/venues";
import { formatDateTime } from "@/lib/utils";
import type { Inquiry } from "@/types";

export async function notifyTelegram(inquiry: Inquiry) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;

  if (!token || !chatId) {
    return;
  }

  if (!/^[1-9]\d{0,19}$/.test(chatId)) {
    console.error("Telegram notification skipped: a personal administrator chat ID is required.");
    return;
  }

  const venue = getVenue(inquiry.service_type);
  const message = [
    "Yangi ELSHODBEK GROUP so‘rovi",
    "",
    `Xizmat: ${venue.name}`,
    `Mijoz: ${inquiry.customer_name}`,
    `Telefon: ${inquiry.phone}`,
    `Sana va vaqt: ${formatDateTime(inquiry.requested_at)}`,
    `Mehmonlar: ${inquiry.guest_count ?? "Ko‘rsatilmagan"}`,
    `Izoh: ${inquiry.note || "Yo‘q"}`,
  ].join("\n");

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        signal: AbortSignal.timeout(8000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: message }),
      },
    );

    if (!response.ok) {
      console.error("Telegram notification failed", await response.text());
    }
  } catch (error) {
    console.error("Telegram notification failed", error);
  }
}
