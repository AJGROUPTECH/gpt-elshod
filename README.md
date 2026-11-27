# ELSHODBEK GROUP

ELSHODBEK GROUP uchun Next.js asosidagi Uzbek tilidagi hospitality platformasi. Sayt tantanalar saroyi, choyxonalar, futbol maydoni va billiard xonasi bo‘yicha inquiry (so‘rov) qabul qiladi.

## Texnologiyalar

- Next.js App Router, TypeScript strict va Tailwind CSS
- Supabase Auth + PostgreSQL + Row Level Security
- Telegram Bot API (faqat administratorning shaxsiy chatiga xabar)
- Lucide React ikonkalari

## Lokal ishga tushirish

```bash
npm install
npm run dev
```

Ilova odatda `http://localhost:3000` manzilida ochiladi.

## Environment sozlamalari

`.env.example` dan nusxa olib, `.env.local` yarating:

```bash
Copy-Item .env.example .env.local
```

So‘ng quyidagi qiymatlarni kiriting:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable-key>
SUPABASE_SECRET_KEY=<server-only-secret-key>
NEXT_PUBLIC_SITE_URL=https://<production-domain>
TELEGRAM_BOT_TOKEN=<bot-token>
TELEGRAM_ADMIN_CHAT_ID=<personal-admin-chat-id>
```

`SUPABASE_SECRET_KEY` faqat serverdagi inquiry insert uchun ishlatiladi. Uni hech qachon `NEXT_PUBLIC_` bilan nomlamang, browserga uzatmang yoki Git’ga qo‘shmang. Eski Supabase loyihasida `SUPABASE_SERVICE_ROLE_KEY` ham qo‘llab-quvvatlanadi.

`TELEGRAM_ADMIN_CHAT_ID` administratorning bot bilan shaxsiy chat ID si bo‘lishi shart. Ilova faqat musbat sonli user ID qabul qiladi; guruh hamda kanal ID lari yuborilmaydi.

## Supabase sozlash

1. Supabase Dashboard → **SQL Editor** sahifasida `supabase/migrations/202611260001_initial_schema.sql` faylining to‘liq mazmunini bir marta ishga tushiring.
2. Supabase Dashboard → **Authentication → Users** → **Add user** orqali administrator uchun email va kuchli parol bilan foydalanuvchi yarating. Demo hisob yaratmang.
3. SQL Editor’da foydalanuvchining UUID qiymatini tekshiring:

```sql
select id, email
from auth.users
where email = 'administrator-emailingiz@example.com';
```

4. Shu UUID bilan administrator ruxsatini bering:

```sql
update public.profiles
set is_admin = true
where id = '<auth-user-uuid>';
```

Shundan so‘ng administrator `/admin/login` orqali kirishi mumkin. Demo parol, email yoki production fallback yo‘q.

5. Ruxsat berilganini tekshiring:

```sql
select id, full_name, is_admin
from public.profiles
where id = '<auth-user-uuid>';
```

## Telegram administrator xabari

1. BotFather orqali yangi bot token yarating yoki mavjud tokenni yangilang.
2. Administratorning shaxsiy Telegram akkauntidan botga `/start` yuboring.
3. Local terminalda quyidagini bajaring va `result[].message.chat.id` qiymatini oling:

```powershell
Invoke-RestMethod "https://api.telegram.org/bot$env:TELEGRAM_BOT_TOKEN/getUpdates"
```

4. Shu musbat sonli qiymatni `TELEGRAM_ADMIN_CHAT_ID` sifatida `.env.local` ga yozing. Guruh yoki kanal ID ishlatmang.
5. Saytdan bitta test inquiry yuboring. Avval qator `inquiries` jadvaliga saqlanadi, keyin Telegram xabari yuboriladi. Telegram xatosi saqlashni bekor qilmaydi.

## Supabase xavfsizlik modeli

- Mijozlar RLS orqali faqat `inquiries` jadvaliga yangi so‘rov qo‘sha oladi.
- Inquiry o‘qish va statusni o‘zgartirish faqat `profiles.is_admin = true` bo‘lgan foydalanuvchilarga ruxsat etiladi.
- Admin tekshiruvi server tomonida amalga oshiriladi.
- Public inquiry API yaratilgan qatorni xavfsiz qaytarish va Telegram xabari yuborish uchun faqat serverda `SUPABASE_SECRET_KEY` dan foydalanadi.
- Telegram xabari muvaffaqiyatsiz bo‘lsa ham, Supabase’ga saqlangan inquiry bekor qilinmaydi.

## Muhim fayllar

- `src/config/site.ts` — aloqa va brend konfiguratsiyasi
- `src/data/venues.ts` — venue kontenti, tasdiqlangan sig‘im va narxlar
- `src/app/api/inquiries/route.ts` — public inquiry API
- `src/app/admin/(protected)` — server-protected admin sahifalari
- `supabase/migrations/202611260001_initial_schema.sql` — database schema va RLS

## Tasvirlar haqida

`public/images/venues/` ichidagi tasvirlar sayt uchun yaratilgan konseptual vizuallardir. Ular haqiqiy ELSHODBEK GROUP maskanlari fotosi sifatida taqdim etilmaydi.

## Tekshiruv

```bash
npm run lint
npm run build
```
